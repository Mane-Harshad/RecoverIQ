"""Demo & simulation toolkit: time machine, break-it compliance checks, and scale benchmark (M15)."""
import time
from datetime import date, timedelta
from uuid import uuid4
from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import Instalment, IracSnapshot, LoanAccount, Portfolio, RecoveryCase, Staff
from app.db.session import get_db
from app.domain.compliance import evaluate_outbound_contact
from app.domain.irac import InstalmentBalance, classify_day_end
from app.domain.irac_extended import RULE_VERSION, classify_extended
from app.services.audit import append_event, lock_portfolio, verify
from app.services.auth import current_staff
from app.services.cases import latest_day_end, latest_snapshot, scoped_cases, snapshot_view

router = APIRouter()


class TimeMachineInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    advance_days: int = Field(default=10, strict=True, ge=1, le=120)


class ScaleTestInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    case_count: int = Field(default=100000, strict=True, ge=1000, le=1000000)


@router.post('/simulation/time-machine')
def run_time_machine(
    body: TimeMachineInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    """Demo-only: advance simulated day-end forward N days and recompute IRAC ageing on scoped cases."""
    if staff.role != 'executive':
        raise HTTPException(403, 'Executive permission required')
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'

    base_day = latest_day_end()
    portfolio = db.get(Portfolio, staff.portfolio_id)
    rows = db.execute(scoped_cases(staff)).all()
    transitions = []

    for c, a, _ in rows:
        prev = latest_snapshot(db, c.id)
        start_day = prev.as_of_date if prev else base_day
        target_day = start_day + timedelta(days=body.advance_days)
        instalments = list(db.scalars(select(Instalment).where(Instalment.loan_account_id == a.id)))
        balances = [
            InstalmentBalance(i.due_date, i.principal_due_paise, i.interest_due_paise, i.principal_paid_paise, i.interest_paid_paise)
            for i in instalments
        ]
        result, age = classify_extended(
            balances,
            target_day,
            lender_type=portfolio.lender_type,
            layer=portfolio.nbfc_layer,
            previous_class=prev.current_class if prev else 'Standard',
            npa_since=prev.npa_since if prev else None,
            age_basis=prev.age_basis or 'observed' if prev else 'observed',
        )
        snap = IracSnapshot(
            id=uuid4().hex,
            case_id=c.id,
            as_of_date=target_day,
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
            estimate_status='simulation_time_machine',
        )
        db.add(snap)
        db.flush()
        append_event(db, staff, 'simulation.time_machine_snapshot', snapshot_view(snap), c.id)
        transitions.append({
            'case_id': c.id,
            'account_no': a.account_no,
            'from_class': prev.current_class if prev else None,
            'to_class': age.current_class,
            'as_of_date': target_day.isoformat(),
            'overdue_days': result.overdue_days,
        })

    db.commit()
    return {'demo_only': True, 'advance_days': body.advance_days, 'cases_updated': len(transitions), 'transitions': transitions}


@router.post('/simulation/break-it')
def run_break_it_checks(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    """Exercise and report core compliance refusals and audit verification (M15.5)."""
    if staff.role != 'executive':
        raise HTTPException(403, 'Executive permission required')
    response.headers['Cache-Control'] = 'no-store'
    from datetime import datetime
    from zoneinfo import ZoneInfo

    ist = ZoneInfo('Asia/Kolkata')
    quiet = evaluate_outbound_contact(
        channel='sms',
        attempt_time_ist=datetime(2026, 12, 12, 22, 0, tzinfo=ist),
        case_status='Open',
        current_class='SMA-1',
        template_stage='formal_reminder',
        active_consents={'sms'},
    )
    sixth = evaluate_outbound_contact(
        channel='whatsapp',
        attempt_time_ist=datetime(2026, 12, 12, 11, 0, tzinfo=ist),
        case_status='Open',
        current_class='SMA-1',
        template_stage='formal_reminder',
        active_consents={'whatsapp'},
        contacts_today=5,
    )
    dispute = evaluate_outbound_contact(
        channel='sms',
        attempt_time_ist=datetime(2026, 12, 12, 11, 0, tzinfo=ist),
        case_status='Disputed',
        current_class='SMA-1',
        template_stage='formal_reminder',
        active_consents={'sms'},
    )
    chain = verify(db, staff.portfolio_id)
    return {
        'checks': [
            {'name': 'T7: Off-hours nudge at 22:00 IST', 'refused': not quiet['allowed'], 'reason': quiet['reason']},
            {'name': 'T8: Sixth message in a day', 'refused': not sixth['allowed'], 'reason': sixth['reason']},
            {'name': 'T9: Nudge during open dispute', 'refused': not dispute['allowed'], 'reason': dispute['reason']},
            {'name': 'T12: Audit hash-chain integrity', 'refused': False, 'valid': chain['valid'], 'checked': chain['checked']},
        ]
    }


@router.post('/simulation/scale-test')
def run_scale_test(body: ScaleTestInput, response: Response, staff: Staff = Depends(current_staff)):
    """Benchmark deterministic day-end IRAC kernel at pilot-to-1M scale (M15.6)."""
    if staff.role != 'executive':
        raise HTTPException(403, 'Executive permission required')
    response.headers['Cache-Control'] = 'no-store'
    as_of = date(2026, 12, 12)
    sample_schedules = [
        [InstalmentBalance(as_of - timedelta(days=dpd - 1), 500000, 50000)]
        for dpd in (10, 35, 65, 95, 15, 45, 75, 110, 2, 55)
    ]
    t0 = time.perf_counter()
    counts = {'Standard': 0, 'SMA-0': 0, 'SMA-1': 0, 'SMA-2': 0, 'Sub-standard': 0}
    n = body.case_count
    for idx in range(n):
        res = classify_day_end(sample_schedules[idx % 10], as_of)
        counts[res.current_class.value] += 1
    elapsed_ms = round((time.perf_counter() - t0) * 1000, 2)
    rate = round(n / max(0.001, elapsed_ms / 1000))
    return {
        'demo_only': True,
        'cases_evaluated': n,
        'elapsed_ms': elapsed_ms,
        'cases_per_second': rate,
        'class_distribution': counts,
    }
