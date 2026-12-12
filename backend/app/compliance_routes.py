"""Centralized Compliance Gate outbound messaging, delivery tracking, and public OTP Borrower Portal (M8, M12.1)."""
import hashlib
import json
import secrets
import time as pytime
from datetime import datetime, timedelta, timezone
from typing import Annotated, Literal
from uuid import uuid4
from fastapi import APIRouter, Depends, Header, HTTPException, Query, Response
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import (
    BorrowerAccessToken,
    BorrowerActionRequest,
    CaseProfile,
    CaseScope,
    CommunicationLog,
    ConsentRecord,
    ContactPreference,
    DisputeRecord,
    Instalment,
    LoanAccount,
    PaymentIntent,
    Portfolio,
    PromiseToPay,
    RecoveryCase,
    RiskSignal,
    Staff,
)
from app.db.session import get_db
from app.domain.compliance import (
    DAILY_CONTACT_CAP,
    IST,
    MONTHLY_CONTACT_CAP,
    evaluate_outbound_contact,
    render_nudge_template,
    stage_for_class,
)
from app.domain.risk import SyntheticSignals
from app.domain.risk_prognosis import compute_cure_ladder, compute_prognosis
from app.risk_routes import calculate, effective, require_manager
from app.services.audit import append_event, lock_portfolio
from app.services.auth import current_staff
from app.services.cases import get_case, latest_snapshot, scoped_cases

router = APIRouter()

Channel = Literal['sms', 'whatsapp', 'email']
Stage = Literal['pre_due', 'friendly_reminder', 'formal_reminder', 'final_notice']
Language = Literal['English', 'Hindi', 'Marathi', 'Kannada', 'Telugu']
TrackStatus = Literal['delivered', 'opened', 'clicked', 'paid']


class SendNudgeInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    channel: Channel
    template_stage: Stage | None = None
    language: Language | None = None
    simulated_ist_time: datetime | None = None


class TrackInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    status: TrackStatus


class VerifyOtpInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    otp: Annotated[str, StringConstraints(pattern=r'^[0-9]{6}$')]


class BorrowerActionInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    action_type: Literal['promise', 'callback', 'dispute', 'payment_intent']
    amount_paise: int | None = Field(default=None, strict=True, ge=1, le=10**14)
    target_date: Annotated[str, StringConstraints(pattern=r'^[0-9]{4}-[0-9]{2}-[0-9]{2}$')] | None = None
    reason_or_note: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=500)] | None = None


def _sha256(value: str) -> str:
    return hashlib.sha256(value.encode('utf-8')).hexdigest()


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _budget_counts(db: Session, case_id: str, attempt_dt_ist: datetime) -> tuple[int, int]:
    day_prefix = attempt_dt_ist.strftime('%Y-%m-%d')
    month_prefix = attempt_dt_ist.strftime('%Y-%m')
    logs = list(
        db.scalars(
            select(CommunicationLog).where(
                CommunicationLog.case_id == case_id,
                CommunicationLog.status != 'blocked',
            )
        )
    )
    today_count = sum(1 for log in logs if log.attempted_at_ist.startswith(day_prefix))
    month_count = sum(1 for log in logs if log.attempted_at_ist.startswith(month_prefix))
    return today_count, month_count


def _log_view(log: CommunicationLog) -> dict:
    return {
        'id': log.id,
        'case_id': log.case_id,
        'channel': log.channel,
        'template_stage': log.template_stage,
        'language': log.language,
        'status': log.status,
        'block_reason': log.block_reason,
        'message_preview': log.message_preview,
        'attempted_at_ist': log.attempted_at_ist,
        'actor_id': log.actor_id,
        'event_sequence': log.event_sequence,
    }


@router.post('/cases/{case_id}/nudges/send')
def send_nudge(
    case_id: str,
    body: SendNudgeInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    require_manager(staff)
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    row = get_case(db, staff, case_id)
    c, a, _ = row
    snap = latest_snapshot(db, c.id)
    if not snap:
        raise HTTPException(409, 'No IRAC snapshot available; run day-end first')

    attempt_dt = (body.simulated_ist_time or datetime.now(IST)).astimezone(IST)
    pref = db.get(ContactPreference, c.id)
    profile = db.get(CaseProfile, c.id)
    language = body.language or (pref.language if pref else (profile.language if profile else 'English'))
    blocked_channels = set(json.loads(pref.blocked_channels_json)) if pref else set()
    pref_window = (pref.window_start, pref.window_end) if pref and pref.window_start and pref.window_end else None

    consent_rows = list(
        db.scalars(
            select(ConsentRecord)
            .where(ConsentRecord.case_id == c.id)
            .order_by(ConsentRecord.event_sequence.desc())
        )
    )
    seen = set()
    active_consents = set()
    now_utc = datetime.now(timezone.utc)
    for cr in consent_rows:
        if cr.purpose not in seen:
            seen.add(cr.purpose)
            if cr.granted and cr.expires_at and datetime.fromisoformat(cr.expires_at) > now_utc:
                active_consents.add(cr.purpose)

    signal_row = db.get(RiskSignal, c.id)
    signals = SyntheticSignals.model_validate_json(signal_row.inputs_json) if signal_row else None
    hardship = bool(signals and signals.borrower_statement == 'hardship')

    stage = stage_for_class(snap.current_class, body.template_stage)
    pre_due_eligible = False
    if snap.current_class == 'Standard' and stage == 'pre_due':
        try:
            r = calculate(db, row)
            eff = effective(db, row, r, staff)
            prog = compute_prognosis(
                current_class=snap.current_class,
                overdue_days=snap.overdue_days,
                effective_score=eff['effective_score'],
                effective_tier=eff['effective_tier'],
                signals=signals,
            )
            pre_due_eligible = prog['roll_risk_percent'] >= 20 or eff['effective_score'] >= 40
        except HTTPException:
            pre_due_eligible = False

    used_today, used_month = _budget_counts(db, c.id, attempt_dt)
    decision = evaluate_outbound_contact(
        channel=body.channel,
        attempt_time_ist=attempt_dt,
        case_status=c.status,
        current_class=snap.current_class,
        template_stage=stage,
        pre_due_eligible=pre_due_eligible,
        hardship_flagged=hardship,
        blocked_channels=blocked_channels,
        preferred_window=pref_window,
        active_consents=active_consents,
        contacts_today=used_today,
        contacts_month=used_month,
    )

    masked_acct = '****' + a.account_no[-4:]
    log_id = uuid4().hex

    if not decision['allowed']:
        ev = append_event(
            db,
            staff,
            'communication.blocked',
            {'log_id': log_id, 'channel': body.channel, 'code': decision['code'], 'reason': decision['reason']},
            c.id,
        )
        log = CommunicationLog(
            id=log_id,
            case_id=c.id,
            channel=body.channel,
            template_stage=stage,
            language=language,
            status='blocked',
            block_reason=decision['reason'],
            message_preview=f"[{decision['code']}] {decision['reason']}",
            borrower_token_id=None,
            attempted_at_ist=attempt_dt.isoformat(),
            actor_id=staff.id,
            event_sequence=ev.sequence,
        )
        db.add(log)
        db.commit()
        return JSONResponse(
            status_code=422,
            headers={'Cache-Control': 'no-store'},
            content={
                'allowed': False,
                'status': 'blocked',
                'code': decision['code'],
                'detail': decision['reason'],
                'log': _log_view(log),
            },
        )

    raw_token = secrets.token_urlsafe(24)
    token_id = uuid4().hex
    db.add(
        BorrowerAccessToken(
            id=token_id,
            case_id=c.id,
            issued_by_staff_id=staff.id,
            token_hash=_sha256(raw_token),
            expires_at=int(pytime.time()) + 7 * 86400,
            created_at=_now_iso(),
        )
    )

    instalments = list(db.scalars(select(Instalment).where(Instalment.loan_account_id == a.id)))
    ladder = compute_cure_ladder(instalments=instalments, as_of=snap.as_of_date, current_class=snap.current_class)
    cure_amt = (
        ladder['avoid_next_class']['amount_paise']
        if ladder.get('avoid_next_class')
        else ladder['to_standard_paise']
    ) or snap.arrears_paise
    cure_by = ladder['avoid_next_class']['cure_by_date'] if ladder.get('avoid_next_class') else snap.as_of_date.isoformat()

    portfolio = db.get(Portfolio, a.portfolio_id)
    link_path = f'/borrower?token={raw_token}'
    preview = render_nudge_template(
        stage=stage,
        language=language,
        lender_name=portfolio.lender_name if portfolio else 'RecoverIQ Lender',
        masked_account=masked_acct,
        amount_paise=cure_amt,
        cure_by_date=cure_by,
        link_path='/borrower?token=****',
    )

    ev = append_event(
        db,
        staff,
        'communication.sent',
        {'log_id': log_id, 'channel': body.channel, 'stage': stage, 'language': language},
        c.id,
    )
    log = CommunicationLog(
        id=log_id,
        case_id=c.id,
        channel=body.channel,
        template_stage=stage,
        language=language,
        status='sent',
        block_reason=None,
        message_preview=preview[:1000],
        borrower_token_id=token_id,
        attempted_at_ist=attempt_dt.isoformat(),
        actor_id=staff.id,
        event_sequence=ev.sequence,
    )
    db.add(log)
    db.commit()
    return {
        'allowed': True,
        'status': 'sent',
        'log': _log_view(log),
        'borrower_link_path': link_path,
        'budget': {
            'used_today': used_today + 1,
            'daily_cap': DAILY_CONTACT_CAP,
            'used_month': used_month + 1,
            'monthly_cap': MONTHLY_CONTACT_CAP,
        },
    }


@router.post('/communications/{log_id}/track')
def track_communication(
    log_id: str,
    body: TrackInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    require_manager(staff)
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    log = db.get(CommunicationLog, log_id)
    if not log:
        raise HTTPException(404, 'Communication log not found')
    get_case(db, staff, log.case_id)
    if log.status == 'blocked':
        raise HTTPException(409, 'Blocked messages cannot be tracked as delivered')
    log.status = body.status
    append_event(db, staff, f'communication.{body.status}', {'log_id': log.id, 'channel': log.channel}, log.case_id)
    db.commit()
    return _log_view(log)


@router.get('/cases/{case_id}/communications')
def case_communications(
    case_id: str,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    get_case(db, staff, case_id)
    response.headers['Cache-Control'] = 'no-store'
    logs = list(
        db.scalars(
            select(CommunicationLog)
            .where(CommunicationLog.case_id == case_id)
            .order_by(CommunicationLog.event_sequence.desc())
        )
    )
    now_ist = datetime.now(IST)
    used_today, used_month = _budget_counts(db, case_id, now_ist)
    return {
        'items': [_log_view(item) for item in logs],
        'budget': {
            'used_today': used_today,
            'daily_cap': DAILY_CONTACT_CAP,
            'used_month': used_month,
            'monthly_cap': MONTHLY_CONTACT_CAP,
        },
    }


@router.get('/communications')
def list_communications(
    response: Response,
    limit: int = Query(100, ge=1, le=200),
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    require_manager(staff)
    response.headers['Cache-Control'] = 'no-store'
    scoped_ids = scoped_cases(staff).with_only_columns(RecoveryCase.id)
    logs = list(
        db.scalars(
            select(CommunicationLog)
            .where(CommunicationLog.case_id.in_(scoped_ids))
            .order_by(CommunicationLog.event_sequence.desc())
            .limit(limit)
        )
    )
    counts: dict[str, int] = {'sent': 0, 'delivered': 0, 'opened': 0, 'clicked': 0, 'paid': 0, 'blocked': 0}
    for log in logs:
        counts[log.status] = counts.get(log.status, 0) + 1
    return {'items': [_log_view(item) for item in logs], 'counts': counts}


def _resolve_borrower_token(db: Session, raw_token: str) -> BorrowerAccessToken:
    if not raw_token or len(raw_token) < 16 or len(raw_token) > 128:
        raise HTTPException(404, 'Invalid or expired borrower link')
    rec = db.scalar(select(BorrowerAccessToken).where(BorrowerAccessToken.token_hash == _sha256(raw_token)))
    if not rec or rec.expires_at < int(pytime.time()):
        raise HTTPException(404, 'Invalid or expired borrower link')
    return rec


def _is_borrower_verified(rec: BorrowerAccessToken, session_header: str | None) -> bool:
    if not rec.verified_session_hash or not session_header:
        return False
    return secrets.compare_digest(rec.verified_session_hash, _sha256(session_header))


@router.get('/borrower/session/{token}')
def get_borrower_session(
    token: str,
    response: Response,
    x_borrower_session: str | None = Header(default=None),
    db: Session = Depends(get_db),
):
    response.headers['Cache-Control'] = 'no-store'
    rec = _resolve_borrower_token(db, token)
    c = db.get(RecoveryCase, rec.case_id)
    a = db.get(LoanAccount, c.loan_account_id)
    p = db.get(Portfolio, a.portfolio_id)
    pref = db.get(ContactPreference, c.id)
    prof = db.get(CaseProfile, c.id)
    language = pref.language if pref else (prof.language if prof else 'English')
    masked_acct = '****' + a.account_no[-4:]

    # Before OTP verification, reveal nothing sensitive (M8.6).
    if not _is_borrower_verified(rec, x_borrower_session):
        return {
            'valid': True,
            'otp_verified': False,
            'lender_name': p.lender_name if p else 'RecoverIQ Lender',
            'masked_account': masked_acct,
            'language': language,
        }

    snap = latest_snapshot(db, c.id)
    instalments = list(db.scalars(select(Instalment).where(Instalment.loan_account_id == a.id)))
    unpaid = [
        i for i in instalments
        if (i.principal_due_paise - i.principal_paid_paise + i.interest_due_paise - i.interest_paid_paise) > 0
    ]
    principal_due = sum(i.principal_due_paise - i.principal_paid_paise for i in unpaid)
    interest_due = sum(i.interest_due_paise - i.interest_paid_paise for i in unpaid)
    ladder = (
        compute_cure_ladder(instalments=instalments, as_of=snap.as_of_date, current_class=snap.current_class)
        if snap
        else None
    )
    actions = list(
        db.scalars(
            select(BorrowerActionRequest)
            .where(BorrowerActionRequest.case_id == c.id)
            .order_by(BorrowerActionRequest.created_at.desc())
        )
    )
    return {
        'valid': True,
        'otp_verified': True,
        'lender_name': p.lender_name if p else 'RecoverIQ Lender',
        'masked_account': masked_acct,
        'product_type': a.product_type,
        'language': language,
        'status': c.status,
        'current_class': snap.current_class if snap else None,
        'overdue_days': snap.overdue_days if snap else 0,
        'amount_split': {
            'principal_paise': principal_due,
            'interest_paise': interest_due,
            'penal_paise': 0,
            'total_paise': principal_due + interest_due,
        },
        'cure_ladder': ladder,
        'actions': [
            {
                'id': act.id,
                'action_type': act.action_type,
                'amount_paise': act.amount_paise,
                'target_date': act.target_date,
                'reason_or_note': act.reason_or_note,
                'status': act.status,
                'created_at': act.created_at,
            }
            for act in actions
        ],
    }


@router.post('/borrower/session/{token}/request-otp')
def request_borrower_otp(token: str, response: Response, db: Session = Depends(get_db)):
    response.headers['Cache-Control'] = 'no-store'
    rec = _resolve_borrower_token(db, token)
    c = db.get(RecoveryCase, rec.case_id)
    a = db.get(LoanAccount, c.loan_account_id)
    issuer = db.get(Staff, rec.issued_by_staff_id)
    lock_portfolio(db, a.portfolio_id)

    otp = f'{secrets.randbelow(1000000):06d}'
    rec.otp_hash = _sha256(otp)
    rec.otp_expires_at = int(pytime.time()) + 600
    rec.otp_attempts = 0
    append_event(db, issuer, 'borrower.otp_requested', {'actor_kind': 'borrower_otp'}, c.id)
    db.commit()
    return {'sent': True, 'expires_in_seconds': 600, 'demo_otp': otp}


@router.post('/borrower/session/{token}/verify-otp')
def verify_borrower_otp(
    token: str,
    body: VerifyOtpInput,
    response: Response,
    db: Session = Depends(get_db),
):
    response.headers['Cache-Control'] = 'no-store'
    rec = _resolve_borrower_token(db, token)
    if not rec.otp_hash or not rec.otp_expires_at or rec.otp_expires_at < int(pytime.time()):
        raise HTTPException(401, 'OTP expired; request a new OTP')
    if rec.otp_attempts >= 5:
        raise HTTPException(429, 'Too many invalid OTP attempts; request a new OTP')
    if not secrets.compare_digest(rec.otp_hash, _sha256(body.otp)):
        rec.otp_attempts += 1
        db.commit()
        raise HTTPException(401, 'Invalid OTP')

    raw_session = secrets.token_urlsafe(24)
    rec.verified_session_hash = _sha256(raw_session)
    rec.otp_hash = None
    c = db.get(RecoveryCase, rec.case_id)
    issuer = db.get(Staff, rec.issued_by_staff_id)
    append_event(db, issuer, 'borrower.otp_verified', {'actor_kind': 'borrower_otp'}, c.id)
    db.commit()
    return {'verified': True, 'borrower_session': raw_session}


@router.post('/borrower/session/{token}/action')
def submit_borrower_action(
    token: str,
    body: BorrowerActionInput,
    response: Response,
    x_borrower_session: str | None = Header(default=None),
    db: Session = Depends(get_db),
):
    response.headers['Cache-Control'] = 'no-store'
    rec = _resolve_borrower_token(db, token)
    if not _is_borrower_verified(rec, x_borrower_session):
        raise HTTPException(401, 'Borrower OTP verification required')

    c = db.get(RecoveryCase, rec.case_id)
    a = db.get(LoanAccount, c.loan_account_id)
    issuer = db.get(Staff, rec.issued_by_staff_id)
    lock_portfolio(db, a.portfolio_id)

    if body.action_type == 'promise' and (body.amount_paise is None or body.target_date is None):
        raise HTTPException(422, 'Promise requires amount and target date')
    if body.action_type == 'dispute' and not body.reason_or_note:
        raise HTTPException(422, 'Dispute requires a reason')
    if body.action_type == 'payment_intent' and body.amount_paise is None:
        raise HTTPException(422, 'Payment intent requires an amount')

    act_id = uuid4().hex
    status = 'pending' if body.action_type == 'payment_intent' else 'open'
    action = BorrowerActionRequest(
        id=act_id,
        case_id=c.id,
        action_type=body.action_type,
        amount_paise=body.amount_paise,
        target_date=body.target_date,
        reason_or_note=body.reason_or_note,
        status=status,
        created_at=_now_iso(),
    )
    db.add(action)

    # Mirror into unified operational ledgers (M9/M10) while keeping payment Pending until webhook.
    if body.action_type == 'payment_intent':
        db.add(
            PaymentIntent(
                id=uuid4().hex,
                case_id=c.id,
                idempotency_key=f'borr_{act_id}',
                gateway_payment_id=None,
                amount_paise=body.amount_paise,
                mode='payment_link',
                status='pending',
                receipt_no=None,
                settlement_status='unsettled',
                settled_paise=None,
                created_by=issuer.id,
                created_at=_now_iso(),
                confirmed_at=None,
            )
        )
    elif body.action_type == 'promise':
        db.add(
            PromiseToPay(
                id=uuid4().hex,
                case_id=c.id,
                amount_paise=body.amount_paise,
                due_date=datetime.strptime(body.target_date, '%Y-%m-%d').date(),
                channel='borrower_portal',
                status='open',
                escalated_task_id=None,
                actor_id=issuer.id,
                created_at=_now_iso(),
                resolved_at=None,
            )
        )
    elif body.action_type == 'dispute':
        # Raising a dispute immediately pauses outbound Compliance Gate nudges (T9).
        c.status = 'Disputed'
        today = datetime.now(IST).date()
        db.add(
            DisputeRecord(
                id=uuid4().hex,
                case_id=c.id,
                dispute_type='wrong_amount',
                description=body.reason_or_note,
                attachment_ref=None,
                owner_role='l2',
                sla_due_date=today + timedelta(days=7),
                lender_sla_due_date=None,
                status='open',
                resolution_note=None,
                created_by=issuer.id,
                created_at=_now_iso(),
                resolved_at=None,
            )
        )

    append_event(
        db,
        issuer,
        f'borrower.{body.action_type}_submitted',
        {'actor_kind': 'borrower_otp', 'action_id': act_id, 'status': status},
        c.id,
    )
    db.commit()
    return {'id': act_id, 'action_type': body.action_type, 'status': status, 'case_status': c.status}
