"""Deterministic slippage prognosis, oldest-due-first cure ladder, and next-best action guidance."""
from datetime import date, timedelta
from app.domain.irac_extended import NPA_CLASSES

NEXT_CLASS = {
    'Standard': ('SMA-0', 1),
    'SMA-0': ('SMA-1', 31),
    'SMA-1': ('SMA-2', 61),
    'SMA-2': ('Sub-standard', 91),
}

BASE_ROLL_RATE = {
    'Standard': 15,
    'SMA-0': 25,
    'SMA-1': 45,
    'SMA-2': 65,
}


def compute_prognosis(
    *,
    current_class: str,
    overdue_days: int,
    effective_score: int,
    effective_tier: int,
    signals=None,
) -> dict:
    """Compute 15-day slippage probability, overall roll risk, and days to next class."""
    if current_class in NPA_CLASSES:
        return {
            'already_npa': True,
            'current_class': current_class,
            'next_class': None,
            'days_to_next_class': None,
            'within_15_days': False,
            'probability_15d': None,
            'roll_risk_percent': 100,
            'factors': ['Account is already classified as NPA; focus on upgrade or legal-ready resolution'],
            'summary': f'Account is already in NPA ({current_class}). Full arrears clearance is required to return to Standard.',
        }

    if current_class == 'Standard' and overdue_days == 0:
        return {
            'already_npa': False,
            'current_class': current_class,
            'next_class': 'SMA-0',
            'days_to_next_class': None,
            'within_15_days': False,
            'probability_15d': 0,
            'roll_risk_percent': 10,
            'factors': ['No overdue instalments as of latest snapshot'],
            'summary': 'Account is Standard with zero overdue days.',
        }

    next_class, threshold_dpd = NEXT_CLASS[current_class]
    days_to_next = max(0, threshold_dpd - overdue_days)
    within_15 = days_to_next <= 15

    base = BASE_ROLL_RATE[current_class]
    multiplier = 1.30 if effective_score >= 70 else 1.05 if effective_score >= 40 else 0.75
    prob = round(base * multiplier)
    reasons = [f'Base {current_class} roll rate ({base}%) scaled by Tier {effective_tier} risk score ({effective_score})']

    if signals is not None:
        if signals.broken_promises:
            prob += 12
            reasons.append(f'{signals.broken_promises} broken promise(s) recorded (+12%)')
        if signals.recent_contact is False:
            prob += 8
            reasons.append('No recent borrower contact (+8%)')
        if signals.bounces_90d is not None and signals.bounces_90d >= 2:
            prob += 8
            reasons.append(f'{signals.bounces_90d} payment bounces in 90 days (+8%)')
        if signals.borrower_statement == 'refusal':
            prob += 12
            reasons.append('Borrower statement indicates refusal (+12%)')
        elif signals.borrower_statement == 'specific_promise':
            prob -= 10
            reasons.append('Specific payment promise recorded (-10%)')
        if signals.recent_payment is True:
            prob -= 20
            reasons.append('Recent payment activity observed (-20%)')

    if days_to_next <= 7:
        prob += 10
        reasons.append(f'Only {days_to_next} day(s) remaining before {next_class} (+10%)')
    elif within_15:
        prob += 5
        reasons.append(f'{days_to_next} days remaining within 15-day window (+5%)')

    roll_risk = max(5, min(95, prob))
    probability_15d = roll_risk if within_15 else 0

    if within_15:
        summary = (
            f'{probability_15d}% chance of reaching {next_class} within 15 days '
            f'(in {days_to_next} day(s) if unpaid).'
        )
    else:
        summary = (
            f'{days_to_next} days to {next_class} (outside 15-day window; '
            f'overall roll risk {roll_risk}%).'
        )

    return {
        'already_npa': False,
        'current_class': current_class,
        'next_class': next_class,
        'days_to_next_class': days_to_next,
        'within_15_days': within_15,
        'probability_15d': probability_15d,
        'roll_risk_percent': roll_risk,
        'factors': reasons,
        'summary': summary,
    }


def _format_inr(paise: int) -> str:
    whole, part = divmod(paise, 100)
    return f'INR {whole:,}.{part:02d}'


def compute_cure_ladder(
    *,
    instalments: list,
    as_of: date,
    current_class: str,
) -> dict:
    """Compute oldest-due-first cure steps: avoid next class and return to Standard."""
    unpaid = sorted(
        (
            i for i in instalments
            if i.due_date <= as_of
            and (i.principal_due_paise - i.principal_paid_paise + i.interest_due_paise - i.interest_paid_paise) > 0
        ),
        key=lambda i: (i.due_date, getattr(i, 'sequence', 0)),
    )

    if not unpaid:
        return {
            'as_of_date': as_of.isoformat(),
            'current_class': current_class,
            'to_standard_paise': 0,
            'to_standard_split': {'principal_paise': 0, 'interest_paise': 0, 'penal_paise': 0},
            'avoid_next_class': None,
            'steps': [],
            'summary': 'No overdue arrears due as of the latest snapshot.',
        }

    total_principal = sum(i.principal_due_paise - i.principal_paid_paise for i in unpaid)
    total_interest = sum(i.interest_due_paise - i.interest_paid_paise for i in unpaid)
    to_standard = total_principal + total_interest

    steps = []
    avoid_next = None

    if current_class in ('SMA-0', 'SMA-1', 'SMA-2'):
        next_class, threshold_dpd = NEXT_CLASS[current_class]
        cure_principal = 0
        cure_interest = 0
        for idx, inst in enumerate(unpaid):
            cure_principal += inst.principal_due_paise - inst.principal_paid_paise
            cure_interest += inst.interest_due_paise - inst.interest_paid_paise
            if idx + 1 >= len(unpaid):
                break
            next_due = unpaid[idx + 1].due_date
            remaining_dpd = (as_of - next_due).days + 1
            if remaining_dpd < threshold_dpd:
                break

        cure_amount = cure_principal + cure_interest
        oldest_due = unpaid[0].due_date
        # Latest date on which the oldest unpaid due date stays strictly below threshold_dpd.
        cure_by = oldest_due + timedelta(days=threshold_dpd - 2)
        if cure_by < as_of:
            cure_by = as_of

        avoid_next = {
            'target_class_to_avoid': next_class,
            'stay_in_class': current_class,
            'amount_paise': cure_amount,
            'cure_by_date': cure_by.isoformat(),
            'split': {'principal_paise': cure_principal, 'interest_paise': cure_interest, 'penal_paise': 0},
        }
        steps.append({
            'goal': f'Stay in {current_class} (avoid {next_class})',
            'amount_paise': cure_amount,
            'due_by_date': cure_by.isoformat(),
            'split': {'principal_paise': cure_principal, 'interest_paise': cure_interest, 'penal_paise': 0},
        })

    steps.append({
        'goal': 'Return to Standard (clear all arrears)',
        'amount_paise': to_standard,
        'due_by_date': as_of.isoformat(),
        'split': {'principal_paise': total_principal, 'interest_paise': total_interest, 'penal_paise': 0},
    })

    if avoid_next and avoid_next['amount_paise'] < to_standard:
        summary = (
            f"Pay {_format_inr(avoid_next['amount_paise'])} by {avoid_next['cure_by_date']} "
            f"to stay in {current_class}. Pay {_format_inr(to_standard)} to clear all arrears."
        )
    elif avoid_next:
        summary = (
            f"Pay {_format_inr(to_standard)} by {avoid_next['cure_by_date']} "
            f"to avoid {avoid_next['target_class_to_avoid']} and clear all arrears."
        )
    else:
        summary = f"Pay {_format_inr(to_standard)} to clear all arrears and return to Standard."

    return {
        'as_of_date': as_of.isoformat(),
        'current_class': current_class,
        'to_standard_paise': to_standard,
        'to_standard_split': {'principal_paise': total_principal, 'interest_paise': total_interest, 'penal_paise': 0},
        'avoid_next_class': avoid_next,
        'steps': steps,
        'summary': summary,
    }


def compute_next_best_action(
    *,
    current_class: str,
    status: str,
    effective_tier: int,
    effective_suggested_channel: str,
    prognosis: dict,
    language: str | None = None,
    window_start: str | None = None,
    window_end: str | None = None,
    blocked_channels: list[str] | None = None,
    active_consents: list[str] | None = None,
) -> dict:
    """Recommend action channel, timing, language, and tone respecting rules and preferences."""
    blocked = set(blocked_channels or [])
    consents = set(active_consents or [])
    resolved_lang = language or 'English'
    window = f'{window_start}–{window_end} IST' if window_start and window_end else '09:00–18:00 IST (RBI 08:00–19:00)'

    notes = []
    if blocked:
        notes.append(f"Blocked channels avoided: {', '.join(sorted(blocked))}")

    if effective_suggested_channel == 'no_recovery_action':
        return {
            'recommended_action': 'none',
            'channel': 'none',
            'tone': 'informational',
            'language': resolved_lang,
            'best_time_window': window,
            'reason': f'No recovery action recommended for status {status} ({current_class}).',
            'compliance_notes': notes or ['Case is settled, pending settlement, or Standard'],
            'action_enabled': False,
        }

    if effective_suggested_channel == 'dispute_pause':
        return {
            'recommended_action': 'pause_for_dispute_resolution',
            'channel': 'none',
            'tone': 'neutral_resolution',
            'language': resolved_lang,
            'best_time_window': window,
            'reason': 'Open dispute pauses all recovery nudges and field pressure until resolved.',
            'compliance_notes': notes + ['Compliance hold active: open dispute'],
            'action_enabled': False,
        }

    if effective_suggested_channel == 'hardship_review':
        channel = 'call' if 'call' not in blocked else 'visit' if 'visit' not in blocked else 'none'
        return {
            'recommended_action': 'manager_hardship_review',
            'channel': channel,
            'tone': 'empathetic_relief',
            'language': resolved_lang,
            'best_time_window': window,
            'reason': 'Borrower reported hardship; stop pressure messaging and route to manager relief review.',
            'compliance_notes': notes + ['Hardship safeguard active: empathetic outreach only'],
            'action_enabled': False,
        }

    if effective_suggested_channel in ('human_review', 'human_review_and_visit', 'field'):
        channel = 'visit' if 'visit' not in blocked else ('call' if 'call' not in blocked else 'none')
        tone = 'formal_legal_notice' if current_class in NPA_CLASSES else 'formal_urgent'
        urgency = (
            f" {prognosis['days_to_next_class']} day(s) to {prognosis['next_class']}."
            if prognosis.get('days_to_next_class') is not None
            else ''
        )
        if 'visit' in blocked:
            notes.append('Field visit blocked in borrower preference; fallback to supervised phone call')
        if channel == 'visit' and 'selfie' not in consents:
            notes.append('No active selfie consent recorded yet; obtain explicit consent on check-in')
        return {
            'recommended_action': 'field_visit' if channel == 'visit' else 'supervised_call',
            'channel': channel,
            'tone': tone,
            'language': resolved_lang,
            'best_time_window': window,
            'reason': f'Tier {effective_tier} / {current_class} requires human intervention.{urgency}',
            'compliance_notes': notes or ['Respect 08:00–19:00 IST contact window and prior recording intimation'],
            'action_enabled': False,
        }

    # Digital-first or digital self-cure path
    digital_order = ['whatsapp', 'sms', 'email', 'call', 'visit']
    channel = next((ch for ch in digital_order if ch not in blocked), 'none')
    if channel in ('whatsapp', 'sms', 'email') and channel not in consents:
        notes.append(f'Active {channel} consent not yet recorded; verify consent before dispatch')
    tone = 'firm_reminder' if current_class == 'SMA-1' or effective_tier == 2 else 'friendly_nudge'
    urgency = (
        f" {prognosis['probability_15d']}% 15-day slippage risk to {prognosis['next_class']}."
        if prognosis.get('within_15_days') and prognosis.get('probability_15d')
        else ''
    )
    return {
        'recommended_action': 'digital_self_cure_nudge' if channel in ('whatsapp', 'sms', 'email') else 'assisted_outreach',
        'channel': channel,
        'tone': tone,
        'language': resolved_lang,
        'best_time_window': window,
        'reason': f'Tier {effective_tier} ({current_class}) suits low-cost {channel} self-cure.{urgency}',
        'compliance_notes': notes or ['Subject to shared cross-channel contact cap and quiet hours'],
        'action_enabled': False,
    }
