"""Payment collection, signed webhook confirmation, reconciliation, and cash handling (M9)."""
import json
from datetime import datetime, timezone
from typing import Annotated, Literal
from uuid import uuid4
from fastapi import APIRouter, Depends, Header, HTTPException, Request, Response
from pydantic import BaseModel, ConfigDict, Field, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import (
    Instalment,
    IracSnapshot,
    LoanAccount,
    PaymentAllocation,
    PaymentIntent,
    Portfolio,
    PromiseToPay,
    RecoveryCase,
    Staff,
)
from app.db.session import get_db
from app.domain.irac_extended import RULE_VERSION
from app.domain.payments import (
    allocate_oldest_due_first,
    recompute_snapshot_after_payment,
    sign_webhook_payload,
    verify_webhook_signature,
)
from app.services.audit import append_event, canonical, lock_portfolio
from app.services.auth import current_staff
from app.services.cases import get_case, latest_day_end, latest_snapshot, scoped_cases

router = APIRouter()

PayMode = Literal['upi_qr', 'payment_link', 'net_banking', 'card', 'cash']


class InitiatePaymentInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    amount_paise: int = Field(strict=True, ge=1, le=10**14)
    mode: PayMode = 'upi_qr'
    idempotency_key: Annotated[str, StringConstraints(min_length=4, max_length=64, pattern=r'^[A-Za-z0-9_.:-]+$')] | None = None


class SandboxConfirmInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    payment_id: str = Field(min_length=1, max_length=64)
    status: Literal['paid', 'failed', 'refunded'] = 'paid'
    gateway_payment_id: str | None = Field(default=None, min_length=3, max_length=64)
    settled_paise: int | None = Field(default=None, strict=True, ge=0, le=10**14)


class CashReconcileInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    receipt_ref: Annotated[str, StringConstraints(min_length=2, max_length=64)]


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _payment_view(p: PaymentIntent, account_no: str | None = None) -> dict:
    return {
        'id': p.id,
        'case_id': p.case_id,
        'account_no': account_no,
        'idempotency_key': p.idempotency_key,
        'gateway_payment_id': p.gateway_payment_id,
        'amount_paise': p.amount_paise,
        'mode': p.mode,
        'status': p.status,
        'receipt_no': p.receipt_no,
        'settlement_status': p.settlement_status,
        'settled_paise': p.settled_paise,
        'created_by': p.created_by,
        'created_at': p.created_at,
        'confirmed_at': p.confirmed_at,
    }


def _update_case_and_snapshot(db: Session, actor: Staff, c: RecoveryCase, a: LoanAccount, reason_tag: str):
    as_of = latest_day_end()
    portfolio = db.get(Portfolio, a.portfolio_id)
    prev = latest_snapshot(db, c.id)
    instalments = list(db.scalars(select(Instalment).where(Instalment.loan_account_id == a.id)))
    result, age = recompute_snapshot_after_payment(
        instalments=instalments,
        as_of=as_of,
        lender_type=portfolio.lender_type,
        nbfc_layer=portfolio.nbfc_layer,
        previous_class=prev.current_class if prev else 'Standard',
        npa_since=prev.npa_since if prev else None,
        age_basis=prev.age_basis or 'observed' if prev else 'observed',
    )
    existing_today = db.scalar(
        select(IracSnapshot)
        .where(IracSnapshot.case_id == c.id, IracSnapshot.as_of_date == as_of)
        .order_by(IracSnapshot.id.desc())
        .limit(1)
    )
    if existing_today:
        existing_today.overdue_days = result.overdue_days
        existing_today.current_class = age.current_class
        existing_today.arrears_paise = result.arrears_paise
        existing_today.default_flag = result.default_flag
        existing_today.npa_since = age.npa_since
        existing_today.doubtful_since = age.doubtful_since
        existing_today.age_basis = age.age_basis
    else:
        db.add(
            IracSnapshot(
                id=uuid4().hex,
                case_id=c.id,
                as_of_date=as_of,
                overdue_days=result.overdue_days,
                current_class=age.current_class,
                arrears_paise=result.arrears_paise,
                default_flag=result.default_flag,
                rule_version=RULE_VERSION,
                npa_since=age.npa_since,
                doubtful_since=age.doubtful_since,
                age_basis=age.age_basis,
                provision_estimate_paise=None,
                interest_suspense_estimate_paise=0,
                estimate_status=reason_tag,
            )
        )

    total_outstanding = sum(
        i.principal_due_paise - i.principal_paid_paise + i.interest_due_paise - i.interest_paid_paise
        for i in instalments
        if i.due_date <= as_of
    )
    if total_outstanding == 0:
        c.status = 'Closed'
    elif c.status in ('Closed', 'Payment Pending'):
        c.status = 'Open'

    return result.overdue_days, age.current_class, result.arrears_paise


def _apply_verified_gateway_event(
    db: Session,
    *,
    payment_id: str,
    gateway_payment_id: str,
    target_status: Literal['paid', 'failed', 'refunded'],
    settled_paise: int | None,
) -> dict:
    p = db.get(PaymentIntent, payment_id)
    if not p:
        raise HTTPException(404, 'Payment intent not found')
    c = db.get(RecoveryCase, p.case_id)
    a = db.get(LoanAccount, c.loan_account_id)
    actor = db.get(Staff, p.created_by)
    lock_portfolio(db, a.portfolio_id)

    # Idempotency check (T5): exact duplicate webhook replay has no second effect.
    if p.gateway_payment_id == gateway_payment_id and p.status == target_status:
        return {'id': p.id, 'status': p.status, 'idempotent_replay': True, 'posted': False, 'case_status': c.status}

    if target_status == 'paid':
        if p.status == 'paid':
            return {'id': p.id, 'status': p.status, 'idempotent_replay': True, 'posted': False, 'case_status': c.status}
        if p.status in ('failed', 'refunded'):
            raise HTTPException(409, f'Cannot mark {p.status} payment as paid')
        existing_gw = db.scalar(select(PaymentIntent).where(PaymentIntent.gateway_payment_id == gateway_payment_id))
        if existing_gw and existing_gw.id != p.id:
            return {'id': existing_gw.id, 'status': existing_gw.status, 'idempotent_replay': True, 'posted': False, 'case_status': c.status}

        instalments = list(db.scalars(select(Instalment).where(Instalment.loan_account_id == a.id)))
        allocs = allocate_oldest_due_first(instalments, p.amount_paise)
        for al in allocs:
            inst = al['instalment']
            inst.interest_paid_paise += al['interest_applied_paise']
            inst.principal_paid_paise += al['principal_applied_paise']
            db.add(
                PaymentAllocation(
                    id=uuid4().hex,
                    payment_id=p.id,
                    instalment_id=inst.id,
                    principal_applied_paise=al['principal_applied_paise'],
                    interest_applied_paise=al['interest_applied_paise'],
                )
            )
        p.gateway_payment_id = gateway_payment_id
        p.status = 'paid'
        p.confirmed_at = _now()
        p.receipt_no = f'RCPT-{p.id[:8].upper()}'
        p.settled_paise = settled_paise if settled_paise is not None else p.amount_paise
        p.settlement_status = 'reconciled' if p.settled_paise == p.amount_paise else 'mismatch'

        # Mark matching open promises as kept
        open_ptps = list(
            db.scalars(select(PromiseToPay).where(PromiseToPay.case_id == c.id, PromiseToPay.status == 'open'))
        )
        for ptp in open_ptps:
            if p.amount_paise >= ptp.amount_paise:
                ptp.status = 'kept'
                ptp.resolved_at = p.confirmed_at

        dpd, new_cls, arrears = _update_case_and_snapshot(db, actor, c, a, 'payment_confirmed')
        append_event(
            db,
            actor,
            'payment.confirmed',
            {'payment_id': p.id, 'gateway_payment_id': gateway_payment_id, 'amount_paise': p.amount_paise, 'new_class': new_cls, 'arrears_paise': arrears},
            c.id,
        )
        db.commit()
        return {
            'id': p.id,
            'status': p.status,
            'receipt_no': p.receipt_no,
            'idempotent_replay': False,
            'posted': True,
            'case_status': c.status,
            'overdue_days': dpd,
            'current_class': new_cls,
            'arrears_paise': arrears,
        }

    # Failed or refunded reversal
    if p.status == 'paid':
        allocs = list(db.scalars(select(PaymentAllocation).where(PaymentAllocation.payment_id == p.id)))
        for al in allocs:
            inst = db.get(Instalment, al.instalment_id)
            if inst:
                inst.principal_paid_paise = max(0, inst.principal_paid_paise - al.principal_applied_paise)
                inst.interest_paid_paise = max(0, inst.interest_paid_paise - al.interest_applied_paise)
        c.status = 'Open'
        dpd, new_cls, arrears = _update_case_and_snapshot(db, actor, c, a, f'payment_{target_status}')
    else:
        if c.status == 'Payment Pending':
            c.status = 'Open'
        dpd, new_cls, arrears = (0, None, None)

    p.gateway_payment_id = gateway_payment_id
    p.status = target_status
    p.confirmed_at = _now()
    p.settlement_status = 'reconciled' if target_status == 'failed' else 'mismatch'
    append_event(
        db,
        actor,
        f'payment.{target_status}',
        {'payment_id': p.id, 'gateway_payment_id': gateway_payment_id},
        c.id,
    )
    db.commit()
    return {
        'id': p.id,
        'status': p.status,
        'idempotent_replay': False,
        'posted': False,
        'case_status': c.status,
        'current_class': new_cls,
        'arrears_paise': arrears,
    }


@router.post('/cases/{case_id}/payments/initiate')
def initiate_payment(
    case_id: str,
    body: InitiatePaymentInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('agent', 'l2', 'l1'):
        raise HTTPException(403, 'Operational role required to initiate payment')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    c, _, _ = get_case(db, staff, case_id)
    if c.status in ('Paid', 'Closed'):
        raise HTTPException(409, 'Case is already settled/closed')

    idem = body.idempotency_key or uuid4().hex
    existing = db.scalar(select(PaymentIntent).where(PaymentIntent.idempotency_key == idem))
    if existing:
        return _payment_view(existing)

    pid = uuid4().hex
    p = PaymentIntent(
        id=pid,
        case_id=c.id,
        idempotency_key=idem,
        gateway_payment_id=None,
        amount_paise=body.amount_paise,
        mode=body.mode,
        status='pending',
        receipt_no=None,
        settlement_status='unsettled',
        settled_paise=None,
        created_by=staff.id,
        created_at=_now(),
        confirmed_at=None,
    )
    db.add(p)
    if c.status == 'Open':
        c.status = 'Payment Pending'
    append_event(
        db,
        staff,
        'payment.initiated',
        {'payment_id': pid, 'amount_paise': body.amount_paise, 'mode': body.mode},
        c.id,
    )
    db.commit()
    return {**_payment_view(p), 'qr_payload': f'upi://pay?pa=recoveriq@sandbox&pn=RecoverIQ&tr={pid}&am={body.amount_paise / 100:.2f}&cu=INR'}


@router.post('/cases/{case_id}/payments/mark-paid-direct')
def refuse_direct_mark_paid(case_id: str, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    get_case(db, staff, case_id)
    raise HTTPException(403, 'Refused: a case cannot be marked Paid without a verified payment gateway webhook (T6)')


@router.post('/payments/webhook')
async def payment_webhook(
    request: Request,
    x_recoveriq_signature: str | None = Header(default=None),
    db: Session = Depends(get_db),
):
    raw = await request.body()
    if not verify_webhook_signature(raw, x_recoveriq_signature):
        raise HTTPException(401, 'Invalid payment gateway webhook signature')
    try:
        payload = json.loads(raw.decode('utf-8'))
        payment_id = str(payload['payment_id'])
        gateway_payment_id = str(payload['gateway_payment_id'])
        status = payload.get('status', 'paid')
        settled_paise = payload.get('settled_paise')
    except (ValueError, KeyError, TypeError):
        raise HTTPException(422, 'Invalid webhook payload') from None
    if status not in ('paid', 'failed', 'refunded'):
        raise HTTPException(422, 'Unsupported webhook status')
    return _apply_verified_gateway_event(
        db,
        payment_id=payment_id,
        gateway_payment_id=gateway_payment_id,
        target_status=status,
        settled_paise=settled_paise,
    )


@router.post('/payments/sandbox-confirm')
def sandbox_confirm(
    body: SandboxConfirmInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    """Sandbox helper: signs payload with server webhook secret and invokes verified webhook handler."""
    if staff.role not in ('agent', 'l2', 'l1'):
        raise HTTPException(403, 'Operational permission required')
    response.headers['Cache-Control'] = 'no-store'
    p = db.get(PaymentIntent, body.payment_id)
    if not p:
        raise HTTPException(404, 'Payment intent not found')
    get_case(db, staff, p.case_id)
    gw_id = body.gateway_payment_id or f'gw_{p.id[:12]}'
    payload = {
        'payment_id': p.id,
        'gateway_payment_id': gw_id,
        'status': body.status,
        'settled_paise': body.settled_paise,
    }
    raw = canonical(payload).encode('utf-8')
    sig = sign_webhook_payload(raw)
    if not verify_webhook_signature(raw, sig):
        raise HTTPException(500, 'Signature verification failure')
    return _apply_verified_gateway_event(
        db,
        payment_id=p.id,
        gateway_payment_id=gw_id,
        target_status=body.status,
        settled_paise=body.settled_paise,
    )


@router.post('/payments/{payment_id}/cash-reconcile')
def reconcile_cash(
    payment_id: str,
    body: CashReconcileInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    if staff.role not in ('l2', 'l1'):
        raise HTTPException(403, 'Manager permission required to reconcile cash deposits')
    response.headers['Cache-Control'] = 'no-store'
    p = db.get(PaymentIntent, payment_id)
    if not p or p.mode != 'cash':
        raise HTTPException(404, 'Pending cash payment not found')
    get_case(db, staff, p.case_id)
    return _apply_verified_gateway_event(
        db,
        payment_id=p.id,
        gateway_payment_id=f'cash_{body.receipt_ref}',
        target_status='paid',
        settled_paise=p.amount_paise,
    )


@router.get('/cases/{case_id}/payments')
def case_payments(case_id: str, response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    _, a, _ = get_case(db, staff, case_id)
    response.headers['Cache-Control'] = 'no-store'
    acct = a.account_no if staff.role == 'l2' else '****' + a.account_no[-4:]
    rows = list(db.scalars(select(PaymentIntent).where(PaymentIntent.case_id == case_id).order_by(PaymentIntent.created_at.desc())))
    return {'items': [_payment_view(r, acct) for r in rows]}


@router.get('/payments')
@router.get('/payments/reconciliation')
def list_payments(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    response.headers['Cache-Control'] = 'no-store'
    scoped = db.execute(scoped_cases(staff)).all()
    case_acct = {
        c.id: (a.account_no if staff.role == 'l2' else '****' + a.account_no[-4:])
        for c, a, _ in scoped
    }
    if not case_acct:
        return {'items': [], 'summary': {'total_confirmed_paise': 0, 'pending_count': 0, 'mismatch_count': 0}}
    rows = list(
        db.scalars(
            select(PaymentIntent)
            .where(PaymentIntent.case_id.in_(list(case_acct.keys())))
            .order_by(PaymentIntent.created_at.desc())
        )
    )
    confirmed_paise = sum(r.amount_paise for r in rows if r.status == 'paid')
    pending_count = sum(1 for r in rows if r.status == 'pending')
    mismatch_count = sum(1 for r in rows if r.settlement_status == 'mismatch')
    return {
        'items': [_payment_view(r, case_acct.get(r.case_id)) for r in rows],
        'summary': {
            'total_confirmed_paise': confirmed_paise,
            'pending_count': pending_count,
            'mismatch_count': mismatch_count,
        },
    }
