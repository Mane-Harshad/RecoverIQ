"""Live analytics, regional sentiment, conduct-aware leaderboard, and SSE stream (M11)."""
import json
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, Query, Response
from fastapi.responses import StreamingResponse
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import (
    AuditHead,
    BorrowerNote,
    CaseProfile,
    CaseScope,
    CommunicationLog,
    DisputeRecord,
    FieldVisit,
    IracSnapshot,
    PaymentIntent,
    PromiseToPay,
    RecoveryCase,
    Staff,
)
from app.db.session import get_db
from app.domain.irac_extended import NPA_CLASSES
from app.domain.risk_prognosis import compute_prognosis
from app.risk_routes import calculate, effective
from app.services.auth import current_staff
from app.services.cases import latest_snapshot, scoped_cases

router = APIRouter()


@router.get('/analytics/dashboard')
def dashboard_analytics(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    response.headers['Cache-Control'] = 'no-store'
    rows = db.execute(scoped_cases(staff)).all()
    case_ids = [c.id for c, _, _ in rows]

    total_arrears_paise = 0
    ageing_by_class: dict[str, dict] = {}
    slippage_30d_cases = 0
    slippage_30d_exposure_paise = 0
    prevented_slippage_cases = 0
    prevented_provision_paise = 0

    for row in rows:
        c, _, _ = row
        snap = latest_snapshot(db, c.id)
        cls_name = snap.current_class if snap else 'Unclassified'
        arrears = snap.arrears_paise if snap else 0
        total_arrears_paise += arrears
        bucket = ageing_by_class.setdefault(cls_name, {'count': 0, 'arrears_paise': 0})
        bucket['count'] += 1
        bucket['arrears_paise'] += arrears

        if snap and snap.current_class == 'SMA-2' and c.status not in ('Paid', 'Closed'):
            try:
                r = calculate(db, row)
                eff = effective(db, row, r, staff)
                prog = compute_prognosis(
                    current_class=snap.current_class,
                    overdue_days=snap.overdue_days,
                    effective_score=eff['effective_score'],
                    effective_tier=eff['effective_tier'],
                )
                if prog.get('roll_risk_percent', 0) >= 50:
                    slippage_30d_cases += 1
                    slippage_30d_exposure_paise += arrears
            except Exception:
                pass
        if c.status == 'Closed' and snap and snap.current_class == 'Standard':
            prevented_slippage_cases += 1
            prevented_provision_paise += 50000

    payments = list(
        db.scalars(select(PaymentIntent).where(PaymentIntent.case_id.in_(case_ids), PaymentIntent.status == 'paid'))
    ) if case_ids else []
    collected_paise = sum(p.amount_paise for p in payments)
    visits = list(db.scalars(select(FieldVisit).where(FieldVisit.case_id.in_(case_ids)))) if case_ids else []
    comms = list(db.scalars(select(CommunicationLog).where(CommunicationLog.case_id.in_(case_ids), CommunicationLog.status != 'blocked'))) if case_ids else []

    # Indicative operational cost: INR 250/visit + INR 2/nudge (in paise)
    op_cost_paise = len(visits) * 25000 + len(comms) * 200
    cost_per_rupee = round(op_cost_paise / collected_paise, 4) if collected_paise > 0 else None
    denom = collected_paise + total_arrears_paise
    collection_rate_pct = round((collected_paise / denom) * 100, 2) if denom > 0 else 0.0

    head = db.get(AuditHead, staff.portfolio_id)
    return {
        'total_cases': len(rows),
        'total_arrears_paise': total_arrears_paise,
        'collected_paise': collected_paise,
        'collection_rate_pct': collection_rate_pct,
        'operational_cost_paise': op_cost_paise,
        'cost_per_rupee_recovered': cost_per_rupee,
        'ageing_by_class': ageing_by_class,
        'slippage_forecast_30d': {
            'at_risk_cases': slippage_30d_cases,
            'projected_npa_arrears_paise': slippage_30d_exposure_paise,
            'estimated_provision_impact_paise': round(slippage_30d_exposure_paise * 0.15),
        },
        'prevented_slippage': {
            'cured_cases': prevented_slippage_cases,
            'provision_avoided_paise': prevented_provision_paise,
        },
        'verified_visits': sum(1 for v in visits if v.geofence_verified == 'verified'),
        'total_visits': len(visits),
        'daily_audit_root': head.hash if head else None,
        'audit_sequence': head.sequence if head else 0,
    }


@router.get('/analytics/sentiment')
def regional_sentiment(
    response: Response,
    min_notes: int = Query(3, ge=1, le=50),
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    response.headers['Cache-Control'] = 'no-store'
    scoped = db.execute(scoped_cases(staff)).all()
    case_city: dict[str, tuple[str, str]] = {}
    for c, _, s in scoped:
        prof = db.get(CaseProfile, c.id)
        city = prof.city if prof else s.branch
        state = prof.state if prof else s.region
        case_city[c.id] = (city, state)

    notes = list(db.scalars(select(BorrowerNote).where(BorrowerNote.case_id.in_(list(case_city.keys()))))) if case_city else []
    regions: dict[tuple[str, str], dict] = {}
    for n in notes:
        key = case_city.get(n.case_id, ('Unknown', 'Unknown'))
        b = regions.setdefault(key, {'city': key[0], 'state': key[1], 'note_count': 0, 'positive': 0, 'neutral': 0, 'negative': 0})
        b['note_count'] += 1
        b[n.sentiment] = b.get(n.sentiment, 0) + 1

    items = []
    for _, b in sorted(regions.items(), key=lambda kv: (-kv[1]['note_count'], kv[0])):
        cnt = b['note_count']
        if cnt < min_notes:
            label = 'not enough data'
            caution = False
        elif b['negative'] / cnt >= 0.5:
            label = 'hostile'
            caution = True
        elif b['positive'] / cnt >= 0.5:
            label = 'cooperative'
            caution = False
        else:
            label = 'neutral'
            caution = False
        items.append({**b, 'label': label, 'caution_banner': caution, 'min_notes_required': min_notes})

    return {'min_notes': min_notes, 'items': items}


@router.get('/leaderboard')
def conduct_leaderboard(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    """Event-backed conduct-aware leaderboard (T18: no row without underlying events; never volume-only)."""
    response.headers['Cache-Control'] = 'no-store'
    q = select(Staff).where(Staff.portfolio_id == staff.portfolio_id, Staff.role == 'agent')
    if staff.role in ('l1', 'l2', 'agent'):
        q = q.where(Staff.region == staff.region)
    if staff.role in ('l2', 'agent'):
        q = q.where(Staff.branch == staff.branch)
    agents = list(db.scalars(q.order_by(Staff.username)))

    rows = []
    for ag in agents:
        visits = list(db.scalars(select(FieldVisit).where(FieldVisit.agent_id == ag.id)))
        ptps = list(db.scalars(select(PromiseToPay).where(PromiseToPay.actor_id == ag.id)))
        payments = list(db.scalars(select(PaymentIntent).where(PaymentIntent.created_by == ag.id, PaymentIntent.status == 'paid')))
        assigned_cases = list(db.scalars(select(CaseScope.case_id).where(CaseScope.assigned_agent_id == ag.id)))
        harassment_complaints = (
            len(list(db.scalars(select(DisputeRecord.id).where(DisputeRecord.case_id.in_(assigned_cases), DisputeRecord.dispute_type == 'harassment'))))
            if assigned_cases
            else 0
        )

        # T18: Do not fabricate rows without underlying events
        if not visits and not ptps and not payments:
            continue

        verified_visits = sum(1 for v in visits if v.geofence_verified == 'verified')
        kept_ptps = sum(1 for p in ptps if p.status == 'kept')
        intimation_ok = sum(1 for v in visits if v.recording_intimated or v.consent_selfie)
        visit_quality = (verified_visits / len(visits)) * 35 if visits else 15.0
        ptp_quality = (kept_ptps / len(ptps)) * 25 if ptps else 10.0
        conduct_score = (intimation_ok / len(visits)) * 25 if visits else 20.0
        recovery_points = min(15.0, len(payments) * 5.0)
        penalty = harassment_complaints * 20.0
        total_score = round(max(0.0, min(100.0, visit_quality + ptp_quality + conduct_score + recovery_points - penalty)), 1)

        rows.append({
            'agent_id': ag.id,
            'username': ag.username,
            'branch': ag.branch,
            'verified_visits': verified_visits,
            'total_visits': len(visits),
            'kept_promises': kept_ptps,
            'total_promises': len(ptps),
            'confirmed_payments': len(payments),
            'confirmed_amount_paise': sum(p.amount_paise for p in payments),
            'complaints': harassment_complaints,
            'conduct_score': total_score,
        })

    rows.sort(key=lambda r: (-r['conduct_score'], -r['verified_visits'], r['username']))
    return {'items': rows, 'basis': 'conduct_and_resolution_quality_event_backed'}


@router.get('/events/latest-sequence')
def latest_sequence(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    response.headers['Cache-Control'] = 'no-store'
    head = db.get(AuditHead, staff.portfolio_id)
    return {'sequence': head.sequence if head else 0, 'hash': head.hash if head else None, 'timestamp': datetime.now(timezone.utc).isoformat()}


@router.get('/events/stream')
def stream_events(staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    head = db.get(AuditHead, staff.portfolio_id)
    payload = json.dumps({'sequence': head.sequence if head else 0, 'hash': head.hash if head else None})
    return StreamingResponse(iter([f'event: heartbeat\ndata: {payload}\n\n']), media_type='text/event-stream')
