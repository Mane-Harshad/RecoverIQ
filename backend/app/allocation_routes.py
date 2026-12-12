"""Channel decision, capacity-capped proximity allocation, and reassignment endpoints (M5)."""
import json
from datetime import datetime, timezone
from typing import Annotated, Literal
from uuid import uuid4
from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel, ConfigDict, Field, StringConstraints, field_validator, model_validator
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import Staff, CaseScope, RecoveryCase, CaseProfile, AgentProfile, CaseAllocation
from app.db.session import get_db
from app.domain.allocation import AgentCandidate, decide_channel, select_best_agent
from app.domain.irac_extended import CLASSES
from app.risk_routes import calculate, effective, require_manager
from app.services.audit import append_event, lock_portfolio
from app.services.auth import current_staff
from app.services.cases import get_case, latest_snapshot, scoped_cases

router = APIRouter()

PinCode = Annotated[str, StringConstraints(pattern=r'^[1-9][0-9]{5}$')]
ValidClass = Literal['Standard', 'SMA-0', 'SMA-1', 'SMA-2', 'Sub-standard', 'Doubtful D1', 'Doubtful D2', 'Doubtful D3', 'Loss']


class AgentProfileInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    pin_codes: list[PinCode] = Field(default_factory=list, max_length=50)
    eligible_classes: list[ValidClass] = Field(default_factory=list, max_length=9)
    max_open_cases: int = Field(default=20, strict=True, ge=1, le=500)
    available: bool = True
    base_lat: float | None = Field(default=None, ge=-90, le=90, allow_inf_nan=False)
    base_lon: float | None = Field(default=None, ge=-180, le=180, allow_inf_nan=False)
    resolution_rate_bps: int = Field(default=5000, strict=True, ge=0, le=10000)

    @model_validator(mode='after')
    def validate_coords(self):
        if (self.base_lat is None) != (self.base_lon is None):
            raise ValueError('Latitude and longitude must be supplied together')
        if len(set(self.pin_codes)) != len(self.pin_codes):
            raise ValueError('Duplicate PIN codes')
        if len(set(self.eligible_classes)) != len(self.eligible_classes):
            raise ValueError('Duplicate classes')
        return self


class AllocationRunInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    digital_escalation_days: int = Field(default=5, strict=True, ge=1, le=60)
    digital_days_elapsed: int = Field(default=0, strict=True, ge=0, le=365)


class ReassignInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    agent_id: str = Field(min_length=1, max_length=64)
    reason: str = Field(min_length=1, max_length=500)
    allow_over_capacity: bool = False

    @field_validator('reason')
    @classmethod
    def clean_reason(cls, value: str) -> str:
        value = value.strip()
        if not value or any(ord(c) < 32 or ord(c) == 127 for c in value):
            raise ValueError('A non-blank single-line reason is required')
        return value


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _scoped_agents(db: Session, staff: Staff) -> list[Staff]:
    q = select(Staff).where(
        Staff.portfolio_id == staff.portfolio_id,
        Staff.role == 'agent',
        Staff.region == staff.region,
    )
    if staff.role == 'l2':
        q = q.where(Staff.branch == staff.branch)
    return list(db.scalars(q.order_by(Staff.username)))


def _agent_open_counts(db: Session, agent_ids: list[str]) -> dict[str, int]:
    if not agent_ids:
        return {}
    counts = {aid: 0 for aid in agent_ids}
    rows = db.execute(
        select(CaseScope.assigned_agent_id)
        .join(RecoveryCase, RecoveryCase.id == CaseScope.case_id)
        .where(
            CaseScope.assigned_agent_id.in_(agent_ids),
            RecoveryCase.status.not_in(('Paid', 'Closed')),
        )
    ).all()
    for (aid,) in rows:
        if aid in counts:
            counts[aid] += 1
    return counts


def _build_candidates(db: Session, staff: Staff) -> list[AgentCandidate]:
    agents = _scoped_agents(db, staff)
    counts = _agent_open_counts(db, [a.id for a in agents])
    candidates: list[AgentCandidate] = []
    for ag in agents:
        prof = db.get(AgentProfile, ag.id)
        candidates.append(
            AgentCandidate(
                staff_id=ag.id,
                username=ag.username,
                branch=ag.branch or '',
                pin_codes=tuple(json.loads(prof.pin_codes_json)) if prof else (),
                eligible_classes=tuple(json.loads(prof.eligible_classes_json)) if prof else (),
                max_open_cases=prof.max_open_cases if prof else 20,
                open_cases=counts.get(ag.id, 0),
                available=bool(ag.active and (prof.available if prof else True)),
                base_lat=prof.base_lat if prof else None,
                base_lon=prof.base_lon if prof else None,
                resolution_rate_bps=prof.resolution_rate_bps if prof else 5000,
            )
        )
    return candidates


def _latest_allocation(db: Session, case_id: str) -> CaseAllocation | None:
    return db.scalar(
        select(CaseAllocation)
        .where(CaseAllocation.case_id == case_id)
        .order_by(CaseAllocation.event_sequence.desc())
        .limit(1)
    )


def _allocation_view(item: CaseAllocation) -> dict:
    return {
        'id': item.id,
        'case_id': item.case_id,
        'channel': item.channel,
        'allocation_mode': item.allocation_mode,
        'agent_id': item.agent_id,
        'previous_agent_id': item.previous_agent_id,
        'reason': item.reason,
        'distance_km': item.distance_km,
        'actor_id': item.actor_id,
        'created_at': item.created_at,
        'event_sequence': item.event_sequence,
    }


def _agent_view(c: AgentCandidate) -> dict:
    util = round((c.open_cases / c.max_open_cases) * 100, 1) if c.max_open_cases else 0.0
    return {
        'staff_id': c.staff_id,
        'username': c.username,
        'branch': c.branch,
        'pin_codes': list(c.pin_codes),
        'eligible_classes': list(c.eligible_classes),
        'max_open_cases': c.max_open_cases,
        'open_cases': c.open_cases,
        'utilization_percent': util,
        'at_capacity': c.open_cases >= c.max_open_cases,
        'over_capacity': c.open_cases > c.max_open_cases,
        'available': c.available,
        'base_lat': c.base_lat,
        'base_lon': c.base_lon,
        'resolution_rate_bps': c.resolution_rate_bps,
    }


@router.get('/allocation/overview')
def allocation_overview(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    require_manager(staff)
    response.headers['Cache-Control'] = 'no-store'
    candidates = _build_candidates(db, staff)
    rows = db.execute(scoped_cases(staff).order_by(RecoveryCase.id)).all()

    channel_counts: dict[str, int] = {}
    cases_out = []
    unassigned_field = 0

    for row in rows:
        c, a, s = row
        snap = latest_snapshot(db, c.id)
        prof = db.get(CaseProfile, c.id)
        latest_alloc = _latest_allocation(db, c.id)
        pin = prof.pin_code if prof else None

        try:
            r = calculate(db, row)
            eff = effective(db, row, r, staff)
            ch = decide_channel(
                current_class=snap.current_class,
                status=c.status,
                effective_tier=eff['effective_tier'],
                effective_suggested_channel=eff['effective_suggested_channel'],
            )
            eff_score = eff['effective_score']
            eff_tier = eff['effective_tier']
        except HTTPException:
            eff_score = None
            eff_tier = None
            ch = {
                'channel': 'no_recovery_action' if c.status in ('Paid', 'Closed', 'Payment Pending') else 'pending_snapshot',
                'requires_field_agent': False,
                'escalated_from_digital': False,
                'reason': 'Current-day IRAC snapshot required for risk-based routing.',
            }

        channel_counts[ch['channel']] = channel_counts.get(ch['channel'], 0) + 1
        if ch['requires_field_agent'] and not s.assigned_agent_id and c.status not in ('Paid', 'Closed'):
            unassigned_field += 1

        cases_out.append({
            'case_id': c.id,
            'account_no': a.account_no if staff.role == 'l2' else '****' + a.account_no[-4:],
            'branch': s.branch,
            'region': s.region,
            'product_type': a.product_type,
            'status': c.status,
            'current_class': snap.current_class if snap else None,
            'overdue_days': snap.overdue_days if snap else None,
            'pin_code': pin,
            'effective_score': eff_score,
            'effective_tier': eff_tier,
            'channel': ch['channel'],
            'requires_field_agent': ch['requires_field_agent'],
            'channel_reason': ch['reason'],
            'assigned_agent_id': s.assigned_agent_id,
            'allocation_mode': latest_alloc.allocation_mode if latest_alloc else None,
            'allocation_reason': latest_alloc.reason if latest_alloc else None,
            'distance_km': latest_alloc.distance_km if latest_alloc else None,
        })

    available_agents = [c for c in candidates if c.available]
    total_open = sum(c.open_cases for c in candidates)
    total_cap = sum(c.max_open_cases for c in available_agents)
    over_cap = sum(1 for c in candidates if c.open_cases > c.max_open_cases)

    warnings = []
    if over_cap:
        warnings.append(f'{over_cap} agent(s) exceed maximum open-case capacity.')
    if unassigned_field and total_open >= total_cap:
        warnings.append('Team is at full capacity with unassigned field cases remaining.')
    elif unassigned_field:
        warnings.append(f'{unassigned_field} field-routed case(s) currently unassigned.')

    return {
        'team_summary': {
            'total_agents': len(candidates),
            'available_agents': len(available_agents),
            'total_open_cases': total_open,
            'total_capacity': total_cap,
            'over_capacity_agents': over_cap,
            'unassigned_field_cases': unassigned_field,
            'warnings': warnings,
        },
        'channel_counts': channel_counts,
        'agents': [_agent_view(c) for c in candidates],
        'cases': cases_out,
    }


@router.put('/allocation/agents/{agent_id}')
def update_agent_profile(
    agent_id: str,
    body: AgentProfileInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    require_manager(staff)
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    agent = db.get(Staff, agent_id)
    if (
        not agent
        or agent.role != 'agent'
        or agent.portfolio_id != staff.portfolio_id
        or agent.region != staff.region
        or (staff.role == 'l2' and agent.branch != staff.branch)
    ):
        raise HTTPException(404, 'Agent not found in scope')

    prof = db.get(AgentProfile, agent_id)
    now = _now()
    if prof is None:
        prof = AgentProfile(staff_id=agent_id, updated_at=now)
        db.add(prof)
    prof.pin_codes_json = json.dumps(body.pin_codes)
    prof.eligible_classes_json = json.dumps(body.eligible_classes)
    prof.max_open_cases = body.max_open_cases
    prof.available = body.available
    prof.base_lat = body.base_lat
    prof.base_lon = body.base_lon
    prof.resolution_rate_bps = body.resolution_rate_bps
    prof.updated_at = now

    append_event(
        db,
        staff,
        'allocation.agent_updated',
        {'agent_id': agent_id, 'max_open_cases': body.max_open_cases, 'available': body.available, 'pin_count': len(body.pin_codes)},
    )
    db.commit()
    candidates = [c for c in _build_candidates(db, staff) if c.staff_id == agent_id]
    return _agent_view(candidates[0])


@router.post('/allocation/run')
def run_auto_allocation(
    response: Response,
    body: AllocationRunInput | None = None,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    require_manager(staff)
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    cfg = body or AllocationRunInput()
    candidates = _build_candidates(db, staff)
    load_map = {c.staff_id: c for c in candidates}

    rows = db.execute(scoped_cases(staff).order_by(RecoveryCase.id)).all()
    ranked: list[tuple[tuple, tuple, dict, dict, str | None]] = []
    paused_or_no_action = 0
    digital_count = 0

    for row in rows:
        c, _, s = row
        if c.status in ('Paid', 'Closed', 'Payment Pending'):
            paused_or_no_action += 1
            continue
        if s.assigned_agent_id is not None:
            continue
        try:
            r = calculate(db, row)
            eff = effective(db, row, r, staff)
        except HTTPException as exc:
            if exc.status_code == 409:
                paused_or_no_action += 1
                continue
            raise
        snap = latest_snapshot(db, c.id)
        ch = decide_channel(
            current_class=snap.current_class,
            status=c.status,
            effective_tier=eff['effective_tier'],
            effective_suggested_channel=eff['effective_suggested_channel'],
            digital_days_elapsed=cfg.digital_days_elapsed,
            digital_escalation_days=cfg.digital_escalation_days,
        )
        if not ch['requires_field_agent']:
            if ch['channel'] in ('digital_first', 'digital_self_cure'):
                digital_count += 1
            else:
                paused_or_no_action += 1
            continue
        prof = db.get(CaseProfile, c.id)
        pin = prof.pin_code if prof else None
        key = (eff['effective_tier'], -eff['effective_score_hundredths'], -snap.overdue_days, c.id)
        ranked.append((key, row, eff, ch, pin))

    ranked.sort(key=lambda item: item[0])
    allocated = []
    skipped = []

    for _, (c, _, s), eff, ch, pin in ranked:
        current_list = list(load_map.values())
        snap = latest_snapshot(db, c.id)
        best, dist, reason = select_best_agent(
            current_list,
            case_branch=s.branch,
            case_class=snap.current_class,
            case_pin=pin,
        )
        if best is None:
            skipped.append({'case_id': c.id, 'channel': ch['channel'], 'reason': reason})
            continue

        s.assigned_agent_id = best.staff_id
        load_map[best.staff_id] = AgentCandidate(
            staff_id=best.staff_id,
            username=best.username,
            branch=best.branch,
            pin_codes=best.pin_codes,
            eligible_classes=best.eligible_classes,
            max_open_cases=best.max_open_cases,
            open_cases=best.open_cases + 1,
            available=best.available,
            base_lat=best.base_lat,
            base_lon=best.base_lon,
            resolution_rate_bps=best.resolution_rate_bps,
        )
        event = append_event(
            db,
            staff,
            'case.auto_allocated',
            {'agent_id': best.staff_id, 'channel': ch['channel'], 'tier': eff['effective_tier'], 'distance_km': dist},
            c.id,
        )
        db.add(
            CaseAllocation(
                id=uuid4().hex,
                case_id=c.id,
                channel=ch['channel'],
                allocation_mode='auto',
                agent_id=best.staff_id,
                previous_agent_id=None,
                reason=reason[:500],
                distance_km=dist,
                actor_id=staff.id,
                created_at=event.timestamp,
                event_sequence=event.sequence,
            )
        )
        allocated.append({'case_id': c.id, 'agent_id': best.staff_id, 'channel': ch['channel'], 'reason': reason, 'distance_km': dist})

    db.commit()
    return {
        'allocated_count': len(allocated),
        'skipped_count': len(skipped),
        'digital_count': digital_count,
        'paused_or_no_action_count': paused_or_no_action,
        'allocated': allocated,
        'skipped': skipped,
    }


@router.post('/allocation/rebalance')
def rebalance_allocations(response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    require_manager(staff)
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    candidates = _build_candidates(db, staff)
    load_map = {c.staff_id: c for c in candidates}

    rows = db.execute(scoped_cases(staff).order_by(RecoveryCase.id)).all()
    to_move = []
    excess_by_agent: dict[str, int] = {
        aid: max(0, ag.open_cases - ag.max_open_cases)
        for aid, ag in load_map.items()
        if ag.available
    }

    for row in rows:
        c, _, s = row
        if c.status in ('Paid', 'Closed') or not s.assigned_agent_id:
            continue
        ag = load_map.get(s.assigned_agent_id)
        if not ag:
            continue
        if not ag.available:
            to_move.append((row, 'Agent unavailable or on leave'))
        elif excess_by_agent.get(ag.staff_id, 0) > 0:
            excess_by_agent[ag.staff_id] -= 1
            to_move.append((row, f'Rebalanced from overloaded agent {ag.username}'))

    reassigned = []
    skipped = []
    for (c, _, s), trigger_reason in to_move:
        old_id = s.assigned_agent_id
        snap = latest_snapshot(db, c.id)
        prof = db.get(CaseProfile, c.id)
        pin = prof.pin_code if prof else None
        best, dist, fit_reason = select_best_agent(
            [ag for ag in load_map.values() if ag.staff_id != old_id],
            case_branch=s.branch,
            case_class=snap.current_class if snap else 'SMA-0',
            case_pin=pin,
        )
        if best is None:
            skipped.append({'case_id': c.id, 'current_agent_id': old_id, 'reason': fit_reason})
            continue

        if old_id in load_map:
            old_ag = load_map[old_id]
            load_map[old_id] = AgentCandidate(
                staff_id=old_ag.staff_id, username=old_ag.username, branch=old_ag.branch,
                pin_codes=old_ag.pin_codes, eligible_classes=old_ag.eligible_classes,
                max_open_cases=old_ag.max_open_cases, open_cases=max(0, old_ag.open_cases - 1),
                available=old_ag.available, base_lat=old_ag.base_lat, base_lon=old_ag.base_lon,
                resolution_rate_bps=old_ag.resolution_rate_bps,
            )
        load_map[best.staff_id] = AgentCandidate(
            staff_id=best.staff_id, username=best.username, branch=best.branch,
            pin_codes=best.pin_codes, eligible_classes=best.eligible_classes,
            max_open_cases=best.max_open_cases, open_cases=best.open_cases + 1,
            available=best.available, base_lat=best.base_lat, base_lon=best.base_lon,
            resolution_rate_bps=best.resolution_rate_bps,
        )
        s.assigned_agent_id = best.staff_id
        full_reason = f'{trigger_reason}; {fit_reason}'[:500]
        event = append_event(
            db,
            staff,
            'case.reassigned',
            {'previous_agent_id': old_id, 'agent_id': best.staff_id, 'mode': 'rebalanced'},
            c.id,
        )
        db.add(
            CaseAllocation(
                id=uuid4().hex,
                case_id=c.id,
                channel='field',
                allocation_mode='rebalanced',
                agent_id=best.staff_id,
                previous_agent_id=old_id,
                reason=full_reason,
                distance_km=dist,
                actor_id=staff.id,
                created_at=event.timestamp,
                event_sequence=event.sequence,
            )
        )
        reassigned.append({'case_id': c.id, 'previous_agent_id': old_id, 'agent_id': best.staff_id, 'reason': full_reason})

    db.commit()
    return {'reassigned_count': len(reassigned), 'skipped_count': len(skipped), 'reassigned': reassigned, 'skipped': skipped}


@router.post('/cases/{case_id}/reassign')
def reassign_case(
    case_id: str,
    body: ReassignInput,
    response: Response,
    staff: Staff = Depends(current_staff),
    db: Session = Depends(get_db),
):
    require_manager(staff)
    lock_portfolio(db, staff.portfolio_id)
    response.headers['Cache-Control'] = 'no-store'
    c, _, s = get_case(db, staff, case_id)
    agent = db.get(Staff, body.agent_id)
    if (
        not agent
        or not agent.active
        or agent.role != 'agent'
        or agent.portfolio_id != staff.portfolio_id
        or agent.region != s.region
        or agent.branch != s.branch
    ):
        raise HTTPException(404, 'Eligible agent not found')

    prof = db.get(AgentProfile, agent.id)
    if prof and not prof.available:
        raise HTTPException(409, 'Selected agent is currently marked unavailable/on leave')

    cap = prof.max_open_cases if prof else 20
    open_count = _agent_open_counts(db, [agent.id]).get(agent.id, 0)
    if s.assigned_agent_id != agent.id and open_count >= cap and not body.allow_over_capacity:
        raise HTTPException(409, f'Agent {agent.username} is at capacity ({open_count}/{cap})')

    old = s.assigned_agent_id
    if old == agent.id:
        return {'case_id': c.id, 'assigned_agent_id': agent.id, 'status': 'unchanged'}

    s.assigned_agent_id = agent.id
    event = append_event(
        db,
        staff,
        'case.reassigned',
        {'previous_agent_id': old, 'agent_id': agent.id, 'mode': 'manual'},
        c.id,
    )
    stored_reason = f"{body.reason} (capacity {open_count + 1} of {cap})"[:500]
    db.add(
        CaseAllocation(
            id=uuid4().hex,
            case_id=c.id,
            channel='field',
            allocation_mode='reassigned',
            agent_id=agent.id,
            previous_agent_id=old,
            reason=stored_reason,
            distance_km=None,
            actor_id=staff.id,
            created_at=event.timestamp,
            event_sequence=event.sequence,
        )
    )
    db.commit()
    return {'case_id': c.id, 'previous_agent_id': old, 'assigned_agent_id': agent.id, 'reason': stored_reason}


@router.get('/cases/{case_id}/allocations')
def case_allocations(case_id: str, response: Response, staff: Staff = Depends(current_staff), db: Session = Depends(get_db)):
    get_case(db, staff, case_id)
    response.headers['Cache-Control'] = 'no-store'
    rows = db.scalars(
        select(CaseAllocation)
        .where(CaseAllocation.case_id == case_id)
        .order_by(CaseAllocation.event_sequence.desc())
    )
    return {'items': [_allocation_view(item) for item in rows]}
