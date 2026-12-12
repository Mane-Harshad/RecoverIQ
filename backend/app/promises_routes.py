"""Promise-to-Pay tracking, broken-promise escalation, disputes with SLA timers, and hardship routing (M10)."""
import json
from datetime import date, datetime, timedelta, timezone
from typing import Annotated, Literal
from uuid import uuid4
from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel, ConfigDict, Field, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import DisputeRecord, PromiseToPay, RecoveryCase, RiskSignal, Staff
from app.db.session import get_db
from app.domain.risk import SyntheticSignals
from app.services.audit import append_event, canonical, lock_portfolio
from app.services.auth import current_staff
from app.services.cases import get_case, latest_day_end, scoped_cases

router = APIRouter()


class PromiseInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    amount_paise: int = Field(strict=True, ge=1, le=10**14)
    due_date: date
    channel: Literal['field', 'call', 'whatsapp', 'sms', 'borrower_portal'] = 'field'


class DisputeInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    dispute_type: Literal['not_my_loan', 'wrong_amount', 'already_paid', 'harassment', 'bureau_correction']
    description: Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=500)]
    attachment_ref: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)] | None = None


class ResolveDisputeInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    resolution_note: Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=500)]
    restore_status: Literal['Open', 'Closed'] = 'Open'


class HardshipInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    reason: Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=300)]


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _ptp_view(p: PromiseToPay, account_no: str | None = None) -> dict:
    return {
        'id': p.id,
        'case_id': p.case_id,
        'account_no': account_no,
        'amount_paise': p.amount_paise,
        'due_date': p.due_date.isoformat(),
        'channel': p.channel,
        'status': p.status,
        'escalated_task_id': p.escalated_task_id,
        'actor_id': p.actor_id,
        'created_at': p.created_at,
        'resolved_at': p.resolved_at,
    }


def _dispute_view(d: DisputeRecord, account_no: str | None = None) -> dict:
    return {
        'id': d.id,
        'case_id': d.case_id,
        'account_no': account_no,
        'dispute_type': d.dispute_type,
        'description': d.description,
        'attachment_ref': d.attachment_ref,
        'owner_role': d.owner_role,
        'sla_due_date': d.sla_due_date.isoformat(),
        'lender_sla_due_date': d.lender_sla_due_date.isoformat() if d.lender_sla_due_date else None,
        'status': d.status,
        'resolution_note': d.resolution_note,
        'created_by': d.created_by,
        'created_at': d.created_at,
        'resolved_at': d.resolved_at,
    }


@router.post('/cases/{case_id}/promises', status_code=201)
def create_promise(
    case_id: str,
    body: PromiseInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('agent', 'l2', 'l1'):
        raise HTTPException(403, 'Operational role required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    c, _, _ = get_case(db, staff, case_id)
    pid = uuid4().hex
    p = PromiseToPay(
        id=pid,
        case_id=c.id,
        amount_paise=body.amount_paise,
        due_date=body.due_date,
        channel=body.channel,
        status='open',
        escalated_task_id=None,
        actor_id=staff.id,
        created_at=_now(),
        resolved_at=None,
    )
    db.add(p)
    append_event(
        db,
        staff,
        'promise.created',
        {'promise_id': pid, 'amount_paise': body.amount_paise, 'due_date': body.due_date.isoformat(), 'channel': body.channel},
        c.id,
    )
    db.commit()
    return _ptp_view(p)


@router.post('/promises/evaluate-day-end')
def evaluate_promises_day_end(
    response: Response,
    as_of_date: date | None = None,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('l2', 'l1', 'executive'):
        raise HTTPException(403, 'Manager or executive permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    check_date = as_of_date or latest_day_end()
    scoped_ids = [c.id for c, _, _ in db.execute(scoped_cases(staff)).all()]
    if not scoped_ids:
        return {'evaluated_as_of': check_date.isoformat(), 'marked_broken': 0, 'escalated': 0}

    open_ptps = list(
        db.scalars(
            select(PromiseToPay).where(
                PromiseToPay.case_id.in_(scoped_ids),
                PromiseToPay.status == 'open',
                PromiseToPay.due_date < check_date,
            )
        )
    )
    broken_count = 0
    escalated_count = 0
    for p in open_ptps:
        p.status = 'broken'
        p.resolved_at = _now()
        broken_count += 1
        prior_broken = len(
            list(
                db.scalars(
                    select(PromiseToPay.id).where(PromiseToPay.case_id == p.case_id, PromiseToPay.status == 'broken')
                )
            )
        )
        # Update risk signal broken_promises counter so risk score rises automatically (M10.3)
        sig = db.get(RiskSignal, p.case_id)
        if sig:
            parsed = json.loads(sig.inputs_json)
            parsed['broken_promises'] = prior_broken + 1
            parsed['observed_on'] = max(parsed['observed_on'], check_date.isoformat())
            sig.inputs_json = canonical(SyntheticSignals.model_validate(parsed).model_dump(mode='json'))
            sig.updated_at = _now()
        else:
            db.add(
                RiskSignal(
                    case_id=p.case_id,
                    inputs_json=canonical(
                        SyntheticSignals(observed_on=check_date, broken_promises=prior_broken + 1).model_dump(mode='json')
                    ),
                    actor_id=staff.id,
                    updated_at=_now(),
                )
            )
        if prior_broken >= 1:
            p.escalated_task_id = f'ESC-{p.id[:8].upper()}'
            escalated_count += 1
        append_event(
            db,
            staff,
            'promise.broken',
            {'promise_id': p.id, 'escalated_task_id': p.escalated_task_id},
            p.case_id,
        )
    db.commit()
    return {'evaluated_as_of': check_date.isoformat(), 'marked_broken': broken_count, 'escalated': escalated_count}


@router.get('/promises')
def list_promises(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    response.headers['Cache-Control'] = 'no-store'
    scoped = db.execute(scoped_cases(staff)).all()
    case_acct = {c.id: (a.account_no if staff.role == 'l2' else '****' + a.account_no[-4:]) for c, a, _ in scoped}
    if not case_acct:
        return {'items': []}
    rows = list(
        db.scalars(select(PromiseToPay).where(PromiseToPay.case_id.in_(list(case_acct.keys()))).order_by(PromiseToPay.due_date))
    )
    return {'items': [_ptp_view(r, case_acct.get(r.case_id)) for r in rows]}


@router.post('/cases/{case_id}/disputes', status_code=201)
def create_dispute(
    case_id: str,
    body: DisputeInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    c, _, _ = get_case(db, staff, case_id)
    today = latest_day_end() + timedelta(days=1)
    owner = 'l1' if body.dispute_type == 'harassment' else 'l2'
    sla_due = today + timedelta(days=30 if body.dispute_type == 'bureau_correction' else 7)
    lender_sla = today + timedelta(days=21) if body.dispute_type == 'bureau_correction' else None

    did = uuid4().hex
    d = DisputeRecord(
        id=did,
        case_id=c.id,
        dispute_type=body.dispute_type,
        description=body.description,
        attachment_ref=body.attachment_ref,
        owner_role=owner,
        sla_due_date=sla_due,
        lender_sla_due_date=lender_sla,
        status='open',
        resolution_note=None,
        created_by=staff.id,
        created_at=_now(),
        resolved_at=None,
    )
    db.add(d)
    c.status = 'Disputed'
    append_event(
        db,
        staff,
        'dispute.opened',
        {'dispute_id': did, 'dispute_type': body.dispute_type, 'owner_role': owner, 'sla_due_date': sla_due.isoformat()},
        c.id,
    )
    db.commit()
    return _dispute_view(d)


@router.post('/disputes/{dispute_id}/resolve')
def resolve_dispute(
    dispute_id: str,
    body: ResolveDisputeInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('l2', 'l1'):
        raise HTTPException(403, 'Manager permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    d = db.get(DisputeRecord, dispute_id)
    if not d:
        raise HTTPException(404, 'Dispute not found')
    c, _, _ = get_case(db, staff, d.case_id)
    d.status = 'resolved'
    d.resolution_note = body.resolution_note
    d.resolved_at = _now()
    other_open = db.scalar(
        select(DisputeRecord.id).where(DisputeRecord.case_id == c.id, DisputeRecord.status == 'open', DisputeRecord.id != d.id).limit(1)
    )
    if not other_open and c.status == 'Disputed':
        c.status = body.restore_status
    append_event(db, staff, 'dispute.resolved', {'dispute_id': d.id, 'case_status': c.status}, c.id)
    db.commit()
    return _dispute_view(d)


@router.get('/disputes')
def list_disputes(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    response.headers['Cache-Control'] = 'no-store'
    scoped = db.execute(scoped_cases(staff)).all()
    case_acct = {c.id: (a.account_no if staff.role == 'l2' else '****' + a.account_no[-4:]) for c, a, _ in scoped}
    if not case_acct:
        return {'items': []}
    rows = list(
        db.scalars(select(DisputeRecord).where(DisputeRecord.case_id.in_(list(case_acct.keys()))).order_by(DisputeRecord.created_at.desc()))
    )
    return {'items': [_dispute_view(r, case_acct.get(r.case_id)) for r in rows]}


@router.post('/cases/{case_id}/hardship')
def flag_hardship(
    case_id: str,
    body: HardshipInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('agent', 'l2', 'l1'):
        raise HTTPException(403, 'Operational permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    c, _, _ = get_case(db, staff, case_id)
    as_of = latest_day_end()
    sig = db.get(RiskSignal, c.id)
    if sig:
        parsed = json.loads(sig.inputs_json)
        parsed['borrower_statement'] = 'hardship'
        parsed['observed_on'] = max(parsed['observed_on'], as_of.isoformat())
        sig.inputs_json = canonical(SyntheticSignals.model_validate(parsed).model_dump(mode='json'))
        sig.updated_at = _now()
    else:
        db.add(
            RiskSignal(
                case_id=c.id,
                inputs_json=canonical(
                    SyntheticSignals(observed_on=as_of, borrower_statement='hardship').model_dump(mode='json')
                ),
                actor_id=staff.id,
                updated_at=_now(),
            )
        )
    append_event(db, staff, 'case.hardship_flagged', {'reason': body.reason}, c.id)
    db.commit()
    return {'case_id': c.id, 'hardship_flagged': True, 'reason': body.reason}
