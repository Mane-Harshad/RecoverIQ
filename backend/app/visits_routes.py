"""Field visit check-in, geofencing, offline idempotent sync, and immutable borrower notes (M6, M7)."""
import hashlib
import json
from datetime import datetime, timezone
from typing import Annotated, Literal
from uuid import uuid4
from fastapi import APIRouter, Depends, HTTPException, Query, Response
from pydantic import BaseModel, ConfigDict, Field, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import BorrowerNote, BorrowerNoteVersion, CaseProfile, FieldVisit, RiskSignal, Staff
from app.db.session import get_db
from app.domain.allocation import haversine_km, pin_coords
from app.domain.risk import SyntheticSignals
from app.services.audit import append_event, canonical, lock_portfolio
from app.services.auth import current_staff
from app.services.cases import get_case, latest_day_end, scoped_cases

router = APIRouter()

GEOFENCE_RADIUS_KM = 0.5
VisitOutcome = Literal['completed', 'promise', 'hardship', 'refuses', 'borrower_not_available', 'address_wrong']
ReasonTag = Literal['job_loss', 'medical', 'dispute', 'will_pay_on_date', 'refuses', 'not_found', 'hardship']
Language = Literal['English', 'Hindi', 'Marathi', 'Kannada', 'Telugu']


class VisitCheckInInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    case_id: str = Field(min_length=1, max_length=64)
    client_event_id: Annotated[str, StringConstraints(min_length=4, max_length=64, pattern=r'^[A-Za-z0-9_.:-]+$')] | None = None
    device_time: str | None = Field(default=None, max_length=40)
    lat: float = Field(ge=-90, le=90, allow_inf_nan=False)
    lon: float = Field(ge=-180, le=180, allow_inf_nan=False)
    consent_selfie: bool = False
    selfie_ref: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)] | None = None
    recording_intimated: bool = False
    outcome: VisitOutcome = 'completed'
    third_party_guard_ack: bool = True
    mark_paid: bool = False
    note_text: str | None = Field(default=None, max_length=1000)
    note_language: Language = 'English'
    reason_tag: ReasonTag | None = None


class OfflineSyncInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    events: list[VisitCheckInInput] = Field(min_length=1, max_length=100)


class NoteInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    visit_id: str | None = Field(default=None, max_length=64)
    language: Language = 'English'
    original_text: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=1000)]
    audio_ref: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)] | None = None
    original_transcript: str | None = Field(default=None, max_length=1000)
    translated_text: str | None = Field(default=None, max_length=1000)
    recording_intimated: bool = False
    reason_tag: ReasonTag = 'will_pay_on_date'


class NoteEditInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    edited_text: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=1000)]
    edit_reason: Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=300)]


class VisitReviewInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    review_status: Literal['approved', 'rejected']
    review_note: Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=300)]


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _classify_sentiment(text: str, reason_tag: str) -> str:
    low = text.lower()
    if reason_tag in ('refuses', 'dispute') or any(w in low for w in ('hostile', 'threat', 'angry', 'refuse', 'harass', 'never pay')):
        return 'negative'
    if reason_tag == 'will_pay_on_date' or any(w in low for w in ('will pay', 'promised', 'cooperative', 'paid', 'agree')):
        return 'positive'
    return 'neutral'


def _visit_view(v: FieldVisit, account_no: str | None = None) -> dict:
    return {
        'id': v.id,
        'case_id': v.case_id,
        'account_no': account_no,
        'agent_id': v.agent_id,
        'client_event_id': v.client_event_id,
        'device_time': v.device_time,
        'server_time': v.server_time,
        'lat': v.lat,
        'lon': v.lon,
        'distance_km': v.distance_km,
        'geofence_verified': v.geofence_verified,
        'consent_selfie': v.consent_selfie,
        'selfie_ref': v.selfie_ref,
        'biometric_template_created': False,
        'recording_intimated': v.recording_intimated,
        'outcome': v.outcome,
        'third_party_guard_ack': v.third_party_guard_ack,
        'review_status': v.review_status,
        'review_note': v.review_note,
        'evidence_hash': v.evidence_hash,
        'created_at': v.created_at,
    }


def _note_view(db: Session, n: BorrowerNote) -> dict:
    versions = list(
        db.scalars(select(BorrowerNoteVersion).where(BorrowerNoteVersion.note_id == n.id).order_by(BorrowerNoteVersion.version))
    )
    return {
        'id': n.id,
        'case_id': n.case_id,
        'visit_id': n.visit_id,
        'author_id': n.author_id,
        'language': n.language,
        'original_text': n.original_text,
        'audio_ref': n.audio_ref,
        'original_transcript': n.original_transcript,
        'translated_text': n.translated_text,
        'reason_tag': n.reason_tag,
        'sentiment': n.sentiment,
        'created_at': n.created_at,
        'versions': [
            {
                'version': ver.version,
                'edited_text': ver.edited_text,
                'editor_id': ver.editor_id,
                'edit_reason': ver.edit_reason,
                'created_at': ver.created_at,
            }
            for ver in versions
        ],
    }


def _record_visit_internal(db: Session, staff: Staff, body: VisitCheckInInput) -> tuple[FieldVisit, bool]:
    # M6.7: Never allow marking Paid offline
    if body.mark_paid:
        raise HTTPException(422, 'Offline or visit actions cannot mark a payment as Paid; gateway confirmation is required')

    c, _, _ = get_case(db, staff, body.case_id)
    cid_event = body.client_event_id or uuid4().hex
    existing = db.scalar(select(FieldVisit).where(FieldVisit.client_event_id == cid_event))
    if existing:
        return existing, True

    # T10: Completed/contacted visit requires selfie consent + photo ref (no face matching!)
    if body.outcome not in ('borrower_not_available', 'address_wrong'):
        if not body.consent_selfie or not body.selfie_ref:
            raise HTTPException(422, 'Visit completion requires borrower selfie consent and photo evidence (T10)')

    prof = db.get(CaseProfile, c.id)
    target_coords = pin_coords(prof.pin_code if prof else None) or (19.0760, 72.8777)
    dist = haversine_km(body.lat, body.lon, target_coords[0], target_coords[1])
    geofence = 'verified' if dist <= GEOFENCE_RADIUS_KM else 'unverified'
    review_status = 'approved' if geofence == 'verified' else 'pending'

    now_iso = _now()
    dev_time = body.device_time or now_iso
    vid = uuid4().hex
    evidence_payload = canonical({
        'visit_id': vid,
        'case_id': c.id,
        'agent_id': staff.id,
        'lat': body.lat,
        'lon': body.lon,
        'distance_km': dist,
        'geofence_verified': geofence,
        'selfie_ref': body.selfie_ref,
        'recording_intimated': body.recording_intimated,
        'outcome': body.outcome,
        'server_time': now_iso,
    })
    ev_hash = hashlib.sha256(evidence_payload.encode()).hexdigest()

    v = FieldVisit(
        id=vid,
        case_id=c.id,
        agent_id=staff.id,
        client_event_id=cid_event,
        device_time=dev_time,
        server_time=now_iso,
        lat=body.lat,
        lon=body.lon,
        distance_km=dist,
        geofence_verified=geofence,
        consent_selfie=body.consent_selfie,
        selfie_ref=body.selfie_ref,
        recording_intimated=body.recording_intimated,
        outcome=body.outcome,
        third_party_guard_ack=body.third_party_guard_ack,
        review_status=review_status,
        review_note=None,
        evidence_hash=ev_hash,
        created_at=now_iso,
    )
    db.add(v)
    append_event(
        db,
        staff,
        'visit.checked_in',
        {'visit_id': vid, 'geofence': geofence, 'distance_km': dist, 'outcome': body.outcome, 'evidence_hash': ev_hash},
        c.id,
    )

    if body.note_text:
        tag = body.reason_tag or ('hardship' if body.outcome == 'hardship' else 'will_pay_on_date')
        sentiment = _classify_sentiment(body.note_text, tag)
        db.add(
            BorrowerNote(
                id=uuid4().hex,
                case_id=c.id,
                visit_id=vid,
                author_id=staff.id,
                language=body.note_language,
                original_text=body.note_text,
                audio_ref=None,
                original_transcript=None,
                translated_text=body.note_text if body.note_language == 'English' else None,
                reason_tag=tag,
                sentiment=sentiment,
                created_at=now_iso,
            )
        )
    if body.outcome == 'hardship' or body.reason_tag == 'hardship':
        _tag_hardship(db, staff, c.id, now_iso)
    return v, False


def _tag_hardship(db: Session, staff: Staff, case_id: str, now_iso: str):
    as_of = latest_day_end()
    sig = db.get(RiskSignal, case_id)
    if sig:
        parsed = json.loads(sig.inputs_json)
        parsed['borrower_statement'] = 'hardship'
        parsed['observed_on'] = max(parsed['observed_on'], as_of.isoformat())
        sig.inputs_json = canonical(SyntheticSignals.model_validate(parsed).model_dump(mode='json'))
        sig.updated_at = now_iso
    else:
        db.add(
            RiskSignal(
                case_id=case_id,
                inputs_json=canonical(SyntheticSignals(observed_on=as_of, borrower_statement='hardship').model_dump(mode='json')),
                actor_id=staff.id,
                updated_at=now_iso,
            )
        )


@router.post('/visits/check-in', status_code=201)
def check_in_visit(
    body: VisitCheckInInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('agent', 'l2', 'l1'):
        raise HTTPException(403, 'Operational permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    v, duplicate = _record_visit_internal(db, staff, body)
    db.commit()
    return {**_visit_view(v), 'duplicate_ignored': duplicate}


@router.post('/visits/sync')
def sync_offline_visits(
    body: OfflineSyncInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('agent', 'l2', 'l1'):
        raise HTTPException(403, 'Operational permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    ordered = sorted(body.events, key=lambda e: e.device_time or '')
    synced = 0
    duplicates = 0
    results = []
    for ev in ordered:
        v, dup = _record_visit_internal(db, staff, ev)
        if dup:
            duplicates += 1
        else:
            synced += 1
        results.append({**_visit_view(v), 'duplicate_ignored': dup})
    db.commit()
    return {'synced': synced, 'duplicates_ignored': duplicates, 'items': results}


@router.post('/visits/{visit_id}/review')
def review_visit(
    visit_id: str,
    body: VisitReviewInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('l2', 'l1'):
        raise HTTPException(403, 'Manager permission required to review visits')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    v = db.get(FieldVisit, visit_id)
    if not v:
        raise HTTPException(404, 'Visit not found')
    get_case(db, staff, v.case_id)
    v.review_status = body.review_status
    v.review_note = body.review_note
    append_event(db, staff, 'visit.reviewed', {'visit_id': v.id, 'review_status': body.review_status}, v.case_id)
    db.commit()
    return _visit_view(v)


@router.post('/cases/{case_id}/notes', status_code=201)
def create_note(
    case_id: str,
    body: NoteInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('agent', 'l2', 'l1'):
        raise HTTPException(403, 'Operational permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    c, _, _ = get_case(db, staff, case_id)
    if body.audio_ref and not body.recording_intimated:
        raise HTTPException(422, 'Prior recording intimation must be confirmed before saving voice notes')

    now_iso = _now()
    nid = uuid4().hex
    sentiment = _classify_sentiment(body.translated_text or body.original_text, body.reason_tag)
    n = BorrowerNote(
        id=nid,
        case_id=c.id,
        visit_id=body.visit_id,
        author_id=staff.id,
        language=body.language,
        original_text=body.original_text,
        audio_ref=body.audio_ref,
        original_transcript=body.original_transcript,
        translated_text=body.translated_text,
        reason_tag=body.reason_tag,
        sentiment=sentiment,
        created_at=now_iso,
    )
    db.add(n)
    if body.reason_tag == 'hardship':
        _tag_hardship(db, staff, c.id, now_iso)
    append_event(
        db,
        staff,
        'note.created',
        {'note_id': nid, 'language': body.language, 'reason_tag': body.reason_tag, 'has_audio': bool(body.audio_ref), 'sentiment': sentiment},
        c.id,
    )
    db.commit()
    return _note_view(db, n)


@router.post('/notes/{note_id}/edit')
def edit_note_version(
    note_id: str,
    body: NoteEditInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    """Append a new edited transcript version without altering original audio or original transcript (M7.8)."""
    if staff.role not in ('agent', 'l2', 'l1'):
        raise HTTPException(403, 'Operational permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    n = db.get(BorrowerNote, note_id)
    if not n:
        raise HTTPException(404, 'Note not found')
    get_case(db, staff, n.case_id)
    prior_count = len(list(db.scalars(select(BorrowerNoteVersion.id).where(BorrowerNoteVersion.note_id == n.id))))
    ver = BorrowerNoteVersion(
        id=uuid4().hex,
        note_id=n.id,
        version=prior_count + 1,
        edited_text=body.edited_text,
        editor_id=staff.id,
        edit_reason=body.edit_reason,
        created_at=_now(),
    )
    db.add(ver)
    append_event(db, staff, 'note.version_added', {'note_id': n.id, 'version': ver.version}, n.case_id)
    db.commit()
    return _note_view(db, n)


@router.get('/visits')
def list_visits(
    response: Response,
    unverified_only: bool = Query(False),
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    response.headers['Cache-Control'] = 'no-store'
    scoped = db.execute(scoped_cases(staff)).all()
    case_acct = {c.id: (a.account_no if staff.role == 'l2' else '****' + a.account_no[-4:]) for c, a, _ in scoped}
    if not case_acct:
        return {'items': [], 'notes': []}
    q = select(FieldVisit).where(FieldVisit.case_id.in_(list(case_acct.keys())))
    if unverified_only:
        q = q.where(FieldVisit.geofence_verified == 'unverified')
    visits = list(db.scalars(q.order_by(FieldVisit.created_at.desc())))
    notes = list(
        db.scalars(select(BorrowerNote).where(BorrowerNote.case_id.in_(list(case_acct.keys()))).order_by(BorrowerNote.created_at.desc()))
    )
    return {
        'items': [_visit_view(v, case_acct.get(v.case_id)) for v in visits],
        'notes': [_note_view(db, n) for n in notes],
    }


@router.get('/cases/{case_id}/visits')
def case_visits(case_id: str, response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    _, a, _ = get_case(db, staff, case_id)
    response.headers['Cache-Control'] = 'no-store'
    acct = a.account_no if staff.role == 'l2' else '****' + a.account_no[-4:]
    visits = list(db.scalars(select(FieldVisit).where(FieldVisit.case_id == case_id).order_by(FieldVisit.created_at.desc())))
    notes = list(db.scalars(select(BorrowerNote).where(BorrowerNote.case_id == case_id).order_by(BorrowerNote.created_at.desc())))
    return {
        'visits': [_visit_view(v, acct) for v in visits],
        'notes': [_note_view(db, n) for n in notes],
    }
