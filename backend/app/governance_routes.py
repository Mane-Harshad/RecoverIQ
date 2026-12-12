"""Compliance hub, legal-ready NPA dossier, bureau queue, maker-checker config, and model governance (M12-M14)."""
import json
from datetime import datetime, timedelta, timezone
from typing import Annotated
from uuid import uuid4
from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel, ConfigDict, Field, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import (
    AuditHead,
    BorrowerNote,
    BureauUpdateItem,
    CaseEvent,
    CommunicationLog,
    DisputeRecord,
    FieldVisit,
    IracSnapshot,
    ModelVersionRecord,
    PaymentIntent,
    PromiseToPay,
    RetentionPolicy,
    RuleConfigVersion,
    Staff,
)
from app.db.session import get_db
from app.domain.irac_extended import NPA_CLASSES
from app.domain.risk import WEIGHTS
from app.services.audit import append_event, canonical, event_view, lock_portfolio
from app.services.auth import current_staff
from app.services.cases import get_case, latest_day_end, latest_snapshot, scoped_cases

router = APIRouter()


class ProposeRuleInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    quiet_hours_start: int = Field(default=8, strict=True, ge=6, le=10)
    quiet_hours_end: int = Field(default=19, strict=True, ge=17, le=21)
    daily_contact_cap: int = Field(default=5, strict=True, ge=1, le=10)
    default_after_missed_emis: int = Field(default=3, strict=True, ge=1, le=6)
    geofence_radius_km: float = Field(default=0.5, ge=0.1, le=5.0, allow_inf_nan=False)
    impact_summary: Annotated[str, StringConstraints(strip_whitespace=True, min_length=5, max_length=500)]


class ChallengerModelInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=80)]
    weights: dict[str, int]
    lift_top30_pct: float = Field(default=68.5, ge=0, le=100, allow_inf_nan=False)


class RetentionInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    data_type: Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=40)]
    retention_days: int = Field(strict=True, ge=30, le=3650)


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


@router.get('/compliance/overview')
def compliance_overview(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    if staff.role not in ('l1', 'executive'):
        raise HTTPException(403, 'L1 or executive permission required')
    response.headers['Cache-Control'] = 'no-store'
    scoped_ids = [c.id for c, _, _ in db.execute(scoped_cases(staff)).all()]
    comms = list(db.scalars(select(CommunicationLog).where(CommunicationLog.case_id.in_(scoped_ids)))) if scoped_ids else []
    visits = list(db.scalars(select(FieldVisit).where(FieldVisit.case_id.in_(scoped_ids)))) if scoped_ids else []
    disputes = list(db.scalars(select(DisputeRecord).where(DisputeRecord.case_id.in_(scoped_ids)))) if scoped_ids else []

    blocked_off_hours = sum(1 for cm in comms if cm.status == 'blocked' and 'outside_quiet_hours' in cm.message_preview)
    unverified_visits = sum(1 for v in visits if v.geofence_verified == 'unverified')
    intimated = sum(1 for v in visits if v.recording_intimated)
    intimation_rate = round((intimated / len(visits)) * 100, 1) if visits else 100.0
    complaint_rate = round((len(disputes) / len(scoped_ids)) * 100, 1) if scoped_ids else 0.0

    bureau_items = (
        list(db.scalars(select(BureauUpdateItem).where(BureauUpdateItem.case_id.in_(scoped_ids)).order_by(BureauUpdateItem.created_at.desc())))
        if scoped_ids
        else []
    )
    policies = list(db.scalars(select(RetentionPolicy).where(RetentionPolicy.portfolio_id == staff.portfolio_id)))
    head = db.get(AuditHead, staff.portfolio_id)

    return {
        'conduct_metrics': {
            'blocked_off_hours_attempts': blocked_off_hours,
            'total_blocked_attempts': sum(1 for cm in comms if cm.status == 'blocked'),
            'complaint_rate_pct': complaint_rate,
            'unverified_visits': unverified_visits,
            'recording_intimation_rate_pct': intimation_rate,
        },
        'audit_root': {'sequence': head.sequence if head else 0, 'hash': head.hash if head else None},
        'bureau_queue': [
            {
                'id': b.id,
                'case_id': b.case_id,
                'cutoff_date': b.cutoff_date.isoformat(),
                'current_class': b.current_class,
                'arrears_paise': b.arrears_paise,
                'has_open_bureau_dispute': b.has_open_bureau_dispute,
                'status': b.status,
            }
            for b in bureau_items
        ],
        'retention_policies': [
            {
                'id': p.id,
                'data_type': p.data_type,
                'retention_days': p.retention_days,
                'last_run_at': p.last_run_at,
                'purged_count': p.purged_count,
            }
            for p in policies
        ],
    }


@router.get('/cases/{case_id}/legal-pack')
def legal_ready_pack(case_id: str, response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    if staff.role not in ('l2', 'l1', 'executive'):
        raise HTTPException(403, 'Manager or executive permission required')
    response.headers['Cache-Control'] = 'no-store'
    c, a, s = get_case(db, staff, case_id)
    snaps = list(db.scalars(select(IracSnapshot).where(IracSnapshot.case_id == c.id).order_by(IracSnapshot.as_of_date)))
    comms = list(db.scalars(select(CommunicationLog).where(CommunicationLog.case_id == c.id).order_by(CommunicationLog.event_sequence)))
    visits = list(db.scalars(select(FieldVisit).where(FieldVisit.case_id == c.id).order_by(FieldVisit.created_at)))
    notes = list(db.scalars(select(BorrowerNote).where(BorrowerNote.case_id == c.id).order_by(BorrowerNote.created_at)))
    payments = list(db.scalars(select(PaymentIntent).where(PaymentIntent.case_id == c.id).order_by(PaymentIntent.created_at)))
    events = list(db.scalars(select(CaseEvent).where(CaseEvent.case_id == c.id).order_by(CaseEvent.sequence)))
    latest = snaps[-1] if snaps else None
    return {
        'case_id': c.id,
        'account_no': a.account_no if staff.role == 'l2' else '****' + a.account_no[-4:],
        'product_type': a.product_type,
        'is_secured': a.is_secured,
        'npa_eligible_for_legal': bool(latest and latest.current_class in NPA_CLASSES),
        'current_class': latest.current_class if latest else None,
        'arrears_paise': latest.arrears_paise if latest else 0,
        'generated_at': _now(),
        'notices_and_communications': [{'channel': cm.channel, 'stage': cm.template_stage, 'status': cm.status, 'at': cm.attempted_at_ist} for cm in comms],
        'visit_evidence_packs': [{'id': v.id, 'geofence': v.geofence_verified, 'distance_km': v.distance_km, 'evidence_hash': v.evidence_hash, 'outcome': v.outcome} for v in visits],
        'borrower_statements': [{'language': n.language, 'text': n.original_text, 'tag': n.reason_tag, 'at': n.created_at} for n in notes],
        'payment_history': [{'id': p.id, 'amount_paise': p.amount_paise, 'status': p.status, 'receipt_no': p.receipt_no} for p in payments],
        'audit_events': [event_view(e) for e in events],
    }


@router.post('/compliance/bureau-queue/generate')
def generate_bureau_queue(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    if staff.role not in ('l2', 'l1', 'executive'):
        raise HTTPException(403, 'Manager or executive permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    as_of = latest_day_end()
    # Fortnightly cutoff: 15th or last day of previous month
    cutoff = as_of.replace(day=15) if as_of.day >= 15 else (as_of.replace(day=1) - timedelta(days=1))
    created = 0
    for c, _, _ in db.execute(scoped_cases(staff)).all():
        snap = latest_snapshot(db, c.id)
        if not snap:
            continue
        has_disp = bool(
            db.scalar(
                select(DisputeRecord.id).where(
                    DisputeRecord.case_id == c.id,
                    DisputeRecord.dispute_type == 'bureau_correction',
                    DisputeRecord.status == 'open',
                ).limit(1)
            )
        )
        exists = db.scalar(
            select(BureauUpdateItem.id).where(BureauUpdateItem.case_id == c.id, BureauUpdateItem.cutoff_date == cutoff).limit(1)
        )
        if not exists:
            db.add(
                BureauUpdateItem(
                    id=uuid4().hex,
                    case_id=c.id,
                    cutoff_date=cutoff,
                    current_class=snap.current_class,
                    arrears_paise=snap.arrears_paise,
                    has_open_bureau_dispute=has_disp,
                    status='flagged_dispute' if has_disp else 'queued',
                    created_at=_now(),
                )
            )
            created += 1
    append_event(db, staff, 'compliance.bureau_queue_generated', {'cutoff_date': cutoff.isoformat(), 'created': created})
    db.commit()
    return {'cutoff_date': cutoff.isoformat(), 'created': created}


@router.post('/compliance/retention')
def set_retention_policy(
    body: RetentionInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role != 'executive':
        raise HTTPException(403, 'Executive permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    pol = db.scalar(
        select(RetentionPolicy).where(RetentionPolicy.portfolio_id == staff.portfolio_id, RetentionPolicy.data_type == body.data_type)
    )
    if pol:
        pol.retention_days = body.retention_days
    else:
        pol = RetentionPolicy(
            id=uuid4().hex,
            portfolio_id=staff.portfolio_id,
            data_type=body.data_type,
            retention_days=body.retention_days,
            last_run_at=None,
            purged_count=0,
        )
        db.add(pol)
    append_event(db, staff, 'compliance.retention_updated', {'data_type': body.data_type, 'retention_days': body.retention_days})
    db.commit()
    return {'id': pol.id, 'data_type': pol.data_type, 'retention_days': pol.retention_days}


@router.post('/compliance/retention/run')
def run_retention_check(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    if staff.role != 'executive':
        raise HTTPException(403, 'Executive permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    policies = list(db.scalars(select(RetentionPolicy).where(RetentionPolicy.portfolio_id == staff.portfolio_id)))
    now_iso = _now()
    for p in policies:
        p.last_run_at = now_iso
    append_event(db, staff, 'compliance.retention_run', {'policies_checked': len(policies)})
    db.commit()
    return {'policies_checked': len(policies), 'executed_at': now_iso}


@router.get('/config/rules')
def list_rule_configs(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    if staff.role not in ('l1', 'executive'):
        raise HTTPException(403, 'L1 or executive permission required')
    response.headers['Cache-Control'] = 'no-store'
    versions = list(
        db.scalars(
            select(RuleConfigVersion)
            .where(RuleConfigVersion.portfolio_id == staff.portfolio_id)
            .order_by(RuleConfigVersion.version.desc())
        )
    )
    active = next((v for v in versions if v.status == 'approved'), None)
    default_cfg = {
        'quiet_hours_start': 8,
        'quiet_hours_end': 19,
        'daily_contact_cap': 5,
        'default_after_missed_emis': 3,
        'geofence_radius_km': 0.5,
    }
    return {
        'active_config': json.loads(active.config_json) if active else default_cfg,
        'active_version': active.version if active else 0,
        'versions': [
            {
                'id': v.id,
                'version': v.version,
                'status': v.status,
                'config': json.loads(v.config_json),
                'impact_summary': v.impact_summary,
                'proposed_by': v.proposed_by,
                'approved_by': v.approved_by,
                'created_at': v.created_at,
                'approved_at': v.approved_at,
            }
            for v in versions
        ],
    }


@router.post('/config/rules/propose', status_code=201)
def propose_rule_config(
    body: ProposeRuleInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role != 'l1':
        raise HTTPException(403, 'Level-1 manager proposes rule changes (Maker)')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    existing = list(db.scalars(select(RuleConfigVersion.version).where(RuleConfigVersion.portfolio_id == staff.portfolio_id)))
    next_ver = (max(existing) if existing else 0) + 1
    cfg = {
        'quiet_hours_start': body.quiet_hours_start,
        'quiet_hours_end': body.quiet_hours_end,
        'daily_contact_cap': body.daily_contact_cap,
        'default_after_missed_emis': body.default_after_missed_emis,
        'geofence_radius_km': body.geofence_radius_km,
    }
    rid = uuid4().hex
    rec = RuleConfigVersion(
        id=rid,
        portfolio_id=staff.portfolio_id,
        version=next_ver,
        status='proposed',
        config_json=canonical(cfg),
        impact_summary=body.impact_summary,
        proposed_by=staff.id,
        approved_by=None,
        created_at=_now(),
        approved_at=None,
    )
    db.add(rec)
    append_event(db, staff, 'config.proposed', {'rule_id': rid, 'version': next_ver})
    db.commit()
    return {'id': rid, 'version': next_ver, 'status': 'proposed', 'config': cfg}


@router.post('/config/rules/{rule_id}/approve')
def approve_rule_config(
    rule_id: str,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role != 'executive':
        raise HTTPException(403, 'Executive approval required (Checker)')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    rec = db.get(RuleConfigVersion, rule_id)
    if not rec or rec.portfolio_id != staff.portfolio_id:
        raise HTTPException(404, 'Rule proposal not found')
    if rec.proposed_by == staff.id:
        raise HTTPException(403, 'Maker-checker requires a different approver')
    if rec.status != 'proposed':
        raise HTTPException(409, 'Only proposed versions can be approved')

    for old in db.scalars(select(RuleConfigVersion).where(RuleConfigVersion.portfolio_id == staff.portfolio_id, RuleConfigVersion.status == 'approved')):
        old.status = 'superseded'
    rec.status = 'approved'
    rec.approved_by = staff.id
    rec.approved_at = _now()
    append_event(db, staff, 'config.approved', {'rule_id': rec.id, 'version': rec.version})
    db.commit()
    return {'id': rec.id, 'version': rec.version, 'status': rec.status}


@router.post('/config/rules/{rule_id}/rollback')
def rollback_rule_config(
    rule_id: str,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role != 'executive':
        raise HTTPException(403, 'Executive permission required for rollback')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    target = db.get(RuleConfigVersion, rule_id)
    if not target or target.portfolio_id != staff.portfolio_id:
        raise HTTPException(404, 'Target version not found')
    for old in db.scalars(select(RuleConfigVersion).where(RuleConfigVersion.portfolio_id == staff.portfolio_id, RuleConfigVersion.status == 'approved')):
        old.status = 'rolled_back'
    target.status = 'approved'
    target.approved_by = staff.id
    target.approved_at = _now()
    append_event(db, staff, 'config.rolled_back', {'rule_id': target.id, 'version': target.version})
    db.commit()
    return {'id': target.id, 'version': target.version, 'status': 'approved'}


@router.get('/models/overview')
def models_overview(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    if staff.role not in ('l1', 'executive'):
        raise HTTPException(403, 'L1 or executive permission required')
    response.headers['Cache-Control'] = 'no-store'
    records = list(
        db.scalars(
            select(ModelVersionRecord)
            .where(ModelVersionRecord.portfolio_id == staff.portfolio_id)
            .order_by(ModelVersionRecord.created_at.desc())
        )
    )
    champion = next((m for m in records if m.role == 'champion' and m.status == 'active'), None)
    return {
        'champion': {
            'id': champion.id if champion else 'builtin-v1',
            'name': champion.name if champion else 'synthetic-risk-v1',
            'weights': json.loads(champion.weights_json) if champion else WEIGHTS,
            'lift_top30_pct': champion.lift_top30_pct if champion else 62.4,
            'drift_status': champion.drift_status if champion else 'stable',
        },
        'models': [
            {
                'id': m.id,
                'name': m.name,
                'role': m.role,
                'weights': json.loads(m.weights_json),
                'lift_top30_pct': m.lift_top30_pct,
                'drift_status': m.drift_status,
                'status': m.status,
                'proposed_by': m.proposed_by,
                'approved_by': m.approved_by,
                'created_at': m.created_at,
            }
            for m in records
        ],
    }


@router.post('/models/challenger', status_code=201)
def create_challenger_model(
    body: ChallengerModelInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('l1', 'executive'):
        raise HTTPException(403, 'L1 or executive permission required')
    if set(body.weights.keys()) != set(WEIGHTS.keys()) or sum(body.weights.values()) != 100 or any(v < 0 for v in body.weights.values()):
        raise HTTPException(422, 'Weights must cover all 11 factors with non-negative integers summing to 100')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    mid = uuid4().hex
    rec = ModelVersionRecord(
        id=mid,
        portfolio_id=staff.portfolio_id,
        name=body.name,
        role='challenger',
        weights_json=canonical(body.weights),
        lift_top30_pct=body.lift_top30_pct,
        drift_status='stable',
        status='evaluating',
        proposed_by=staff.id,
        approved_by=None,
        created_at=_now(),
    )
    db.add(rec)
    append_event(db, staff, 'model.challenger_created', {'model_id': mid, 'name': body.name, 'lift_top30_pct': body.lift_top30_pct})
    db.commit()
    return {'id': mid, 'name': body.name, 'role': 'challenger', 'status': 'evaluating'}


@router.post('/models/{model_id}/promote')
def promote_challenger(
    model_id: str,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role != 'executive':
        raise HTTPException(403, 'Executive approval required to promote model')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    m = db.get(ModelVersionRecord, model_id)
    if not m or m.portfolio_id != staff.portfolio_id:
        raise HTTPException(404, 'Model record not found')
    for old in db.scalars(select(ModelVersionRecord).where(ModelVersionRecord.portfolio_id == staff.portfolio_id, ModelVersionRecord.role == 'champion')):
        old.role = 'retired'
        old.status = 'retired'
    m.role = 'champion'
    m.status = 'active'
    m.approved_by = staff.id
    append_event(db, staff, 'model.promoted', {'model_id': m.id, 'name': m.name})
    db.commit()
    return {'id': m.id, 'name': m.name, 'role': 'champion', 'status': 'active'}
