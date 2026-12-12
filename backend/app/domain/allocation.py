"""Pure channel decision, proximity distance, and balanced agent allocation logic (M5)."""
import math
from dataclasses import dataclass

# Indicative centroids for synthetic Indian metro PIN prefixes (3-digit postal region).
PIN3_CENTROIDS: dict[str, tuple[float, float]] = {
    '400': (19.0760, 72.8777),  # Mumbai
    '411': (18.5204, 73.8567),  # Pune
    '440': (21.1458, 79.0882),  # Nagpur
    '560': (12.9716, 77.5946),  # Bengaluru
    '500': (17.3850, 78.4867),  # Hyderabad
    '110': (28.6139, 77.2090),  # New Delhi
}

# Small deterministic offset for exact 6-digit PINs inside the same 3-digit zone.
def pin_coords(pin_code: str | None) -> tuple[float, float] | None:
    if not pin_code or len(pin_code) != 6 or not pin_code.isdigit():
        return None
    base = PIN3_CENTROIDS.get(pin_code[:3])
    if base is None:
        return None
    tail = int(pin_code[3:])
    lat_off = ((tail % 100) - 50) * 0.0012
    lon_off = ((tail // 100) - 5) * 0.0045
    return (base[0] + lat_off, base[1] + lon_off)


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 6371.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return round(2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a)), 2)


def decide_channel(
    *,
    current_class: str,
    status: str,
    effective_tier: int,
    effective_suggested_channel: str,
    digital_days_elapsed: int = 0,
    digital_escalation_days: int = 5,
) -> dict:
    """Resolve M5.1/M5.2 channel routing and whether a field agent assignment is required."""
    if effective_suggested_channel == 'no_recovery_action':
        return {
            'channel': 'no_recovery_action',
            'requires_field_agent': False,
            'escalated_from_digital': False,
            'reason': f'No recovery action for {status} ({current_class}).',
        }
    if effective_suggested_channel == 'dispute_pause':
        return {
            'channel': 'dispute_pause',
            'requires_field_agent': False,
            'escalated_from_digital': False,
            'reason': 'Open dispute pauses automated nudges and field escalation.',
        }
    if effective_suggested_channel == 'hardship_review':
        return {
            'channel': 'hardship_review',
            'requires_field_agent': False,
            'escalated_from_digital': False,
            'reason': 'Hardship safeguard routes case to manager relief review.',
        }
    if effective_suggested_channel in ('human_review', 'human_review_and_visit'):
        return {
            'channel': effective_suggested_channel,
            'requires_field_agent': True,
            'escalated_from_digital': False,
            'reason': f'{current_class} mandates human review and field coverage.',
        }
    if effective_suggested_channel == 'field' or effective_tier == 1:
        return {
            'channel': 'field',
            'requires_field_agent': True,
            'escalated_from_digital': False,
            'reason': f'Tier {effective_tier} ({current_class}) routed to field agent.',
        }
    if effective_suggested_channel == 'digital_first' or effective_tier == 2:
        if digital_days_elapsed >= digital_escalation_days:
            return {
                'channel': 'digital_escalated',
                'requires_field_agent': True,
                'escalated_from_digital': True,
                'reason': f'Tier 2 escalated to field after {digital_days_elapsed} days without response (threshold {digital_escalation_days}d).',
            }
        return {
            'channel': 'digital_first',
            'requires_field_agent': False,
            'escalated_from_digital': False,
            'reason': f'Tier 2 ({current_class}) starts in digital self-cure (escalates after {digital_escalation_days} days).',
        }
    return {
        'channel': 'digital_self_cure',
        'requires_field_agent': False,
        'escalated_from_digital': False,
        'reason': f'Tier 3 ({current_class}) routed to digital self-cure nudges.',
    }


@dataclass(frozen=True)
class AgentCandidate:
    staff_id: str
    username: str
    branch: str
    pin_codes: tuple[str, ...]
    eligible_classes: tuple[str, ...]
    max_open_cases: int
    open_cases: int
    available: bool
    base_lat: float | None
    base_lon: float | None
    resolution_rate_bps: int


def candidate_distance_km(agent: AgentCandidate, case_pin: str | None) -> float | None:
    case_pt = pin_coords(case_pin)
    if case_pt is None:
        return None
    if agent.base_lat is not None and agent.base_lon is not None:
        return haversine_km(agent.base_lat, agent.base_lon, case_pt[0], case_pt[1])
    if agent.pin_codes:
        dists = [
            haversine_km(pt[0], pt[1], case_pt[0], case_pt[1])
            for p in agent.pin_codes
            if (pt := pin_coords(p)) is not None
        ]
        if dists:
            return min(dists)
    return None


def select_best_agent(
    candidates: list[AgentCandidate],
    *,
    case_branch: str,
    case_class: str,
    case_pin: str | None,
) -> tuple[AgentCandidate | None, float | None, str]:
    """Select best eligible agent by PIN/class eligibility, distance, resolution rate, and load."""
    eligible: list[tuple[tuple, AgentCandidate, float | None, bool]] = []
    for ag in candidates:
        if not ag.available or ag.branch != case_branch:
            continue
        if ag.open_cases >= ag.max_open_cases:
            continue
        if ag.eligible_classes and case_class not in ag.eligible_classes:
            continue
        exact_pin = bool(case_pin and ag.pin_codes and case_pin in ag.pin_codes)
        # If agent restricts pin_codes and case has a PIN not in their list, skip them.
        if case_pin and ag.pin_codes and not exact_pin:
            continue
        dist = candidate_distance_km(ag, case_pin)
        load_ratio = ag.open_cases / ag.max_open_cases
        sort_key = (
            0 if exact_pin else 1,
            dist if dist is not None else 9999.0,
            -ag.resolution_rate_bps,
            load_ratio,
            ag.staff_id,
        )
        eligible.append((sort_key, ag, dist, exact_pin))

    if not eligible:
        return None, None, f'No available agent in {case_branch} with open capacity for {case_class}' + (f' (PIN {case_pin})' if case_pin else '')

    eligible.sort(key=lambda row: row[0])
    _, best, dist, _ = eligible[0]
    parts = []
    if case_pin:
        parts.append(f'Pin {case_pin}')
    else:
        parts.append(f'Branch {case_branch}')
    parts.append(case_class)
    if dist is not None:
        parts.append(f'{dist:.1f} km away')
    parts.append(f'resolution {best.resolution_rate_bps // 100}%')
    parts.append(f'capacity {best.open_cases + 1} of {best.max_open_cases}')
    return best, dist, ', '.join(parts)
