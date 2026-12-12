"""Centralized RBI Compliance Gate, shared contact budget, and multilingual stage-aware templates (M8, M12.1)."""
from datetime import datetime, time
from zoneinfo import ZoneInfo
from app.domain.irac_extended import NPA_CLASSES

IST = ZoneInfo('Asia/Kolkata')
DAILY_CONTACT_CAP = 5
MONTHLY_CONTACT_CAP = 15
QUIET_START = time(8, 0)
QUIET_END = time(19, 0)


def stage_for_class(current_class: str, requested_stage: str | None = None) -> str:
    if requested_stage in ('pre_due', 'friendly_reminder', 'formal_reminder', 'final_notice'):
        return requested_stage
    if current_class == 'Standard':
        return 'pre_due'
    if current_class == 'SMA-0':
        return 'friendly_reminder'
    if current_class == 'SMA-1':
        return 'formal_reminder'
    return 'final_notice'


def evaluate_outbound_contact(
    *,
    channel: str,
    attempt_time_ist: datetime,
    case_status: str,
    current_class: str,
    template_stage: str,
    pre_due_eligible: bool = False,
    hardship_flagged: bool = False,
    blocked_channels: set[str] | None = None,
    preferred_window: tuple[str, str] | None = None,
    active_consents: set[str] | None = None,
    contacts_today: int = 0,
    contacts_month: int = 0,
    daily_cap: int = DAILY_CONTACT_CAP,
    monthly_cap: int = MONTHLY_CONTACT_CAP,
) -> dict:
    """Single rule layer every outbound contact must pass. Blocks and explains violations."""
    local_dt = attempt_time_ist.astimezone(IST)
    local_t = local_dt.time()
    hhmm = local_dt.strftime('%H:%M')
    blocked = blocked_channels or set()
    consents = active_consents or set()

    if case_status in ('Paid', 'Closed', 'Payment Pending'):
        return {
            'allowed': False,
            'code': 'no_action_status',
            'reason': f'Blocked: case status {case_status} does not permit recovery nudges.',
        }

    if current_class == 'Standard' and not (template_stage == 'pre_due' and pre_due_eligible):
        return {
            'allowed': False,
            'code': 'pre_due_not_eligible',
            'reason': 'Blocked: Standard accounts only receive pre-due nudges when roll risk warrants outreach.',
        }

    if case_status == 'Disputed':
        return {
            'allowed': False,
            'code': 'dispute_pause_active',
            'reason': 'Blocked: open dispute pauses all recovery nudges until resolved.',
        }

    if hardship_flagged:
        return {
            'allowed': False,
            'code': 'hardship_hold_active',
            'reason': 'Blocked: hardship flag pauses automated pressure nudges; manager review required.',
        }

    if local_t < QUIET_START or local_t >= QUIET_END:
        return {
            'allowed': False,
            'code': 'outside_quiet_hours',
            'reason': f'Blocked: {hhmm} IST is outside RBI permitted contact hours (08:00–19:00 IST).',
        }

    if channel in blocked:
        return {
            'allowed': False,
            'code': 'channel_blocked_by_borrower',
            'reason': f'Blocked: channel "{channel}" is marked do-not-contact in borrower preferences.',
        }

    if channel in ('sms', 'whatsapp', 'email') and channel not in consents:
        return {
            'allowed': False,
            'code': 'missing_active_consent',
            'reason': f'Blocked: no active borrower consent recorded for "{channel}".',
        }

    if preferred_window is not None:
        win_start, win_end = preferred_window
        if not (win_start <= hhmm < win_end):
            return {
                'allowed': False,
                'code': 'outside_preferred_window',
                'reason': f'Blocked: {hhmm} IST is outside borrower preferred window ({win_start}–{win_end} IST).',
            }

    if contacts_today >= daily_cap:
        return {
            'allowed': False,
            'code': 'daily_contact_cap_reached',
            'reason': f'Blocked: shared daily contact limit ({daily_cap}/day across all channels) reached.',
        }

    if contacts_month >= monthly_cap:
        return {
            'allowed': False,
            'code': 'monthly_contact_cap_reached',
            'reason': f'Blocked: shared monthly contact limit ({monthly_cap}/month across all channels) reached.',
        }

    return {
        'allowed': True,
        'code': None,
        'reason': 'Passed Compliance Gate checks.',
    }


def _inr(paise: int) -> str:
    whole, part = divmod(paise, 100)
    return f'INR {whole:,}.{part:02d}'


_TEMPLATES = {
    'English': {
        'pre_due': '{lender}: Upcoming EMI reminder for loan {acct}. Pay {amt} via {link} to stay on schedule.',
        'friendly_reminder': '{lender}: Gentle reminder that loan {acct} has {amt} overdue (cure by {cure_by}). Self-cure options: {link}',
        'formal_reminder': '{lender}: Formal notice for loan {acct}. Overdue amount {amt} (pay by {cure_by} to avoid next classification). Manage securely: {link}',
        'final_notice': '{lender}: Priority notice for loan {acct}. Total overdue {amt}. Please resolve, promise, or raise a query at {link}',
    },
    'Hindi': {
        'pre_due': '{lender}: ऋण {acct} की आगामी ईएमआई याद दिलाते हैं। समय पर भुगतान हेतु {amt} यहाँ देखें: {link}',
        'friendly_reminder': '{lender}: ऋण {acct} पर {amt} बकाया है ({cure_by} तक जमा करें)। सुरक्षित भुगतान/विकल्प: {link}',
        'formal_reminder': '{lender}: ऋण {acct} हेतु औपचारिक सूचना। बकाया {amt} ({cure_by} तक भुगतान करें)। विवरण: {link}',
        'final_notice': '{lender}: ऋण {acct} हेतु आवश्यक सूचना। कुल बकाया {amt}। भुगतान या सहायता हेतु: {link}',
    },
    'Marathi': {
        'pre_due': '{lender}: कर्ज {acct} चा आगामी हप्ता {amt} वेळेवर भरण्यासाठी पहा: {link}',
        'friendly_reminder': '{lender}: कर्ज {acct} वर {amt} थकीत आहे ({cure_by} पर्यंत भरा). सुरक्षित पर्याय: {link}',
        'formal_reminder': '{lender}: कर्ज {acct} साठी औपचारिक सूचना. थकीत रक्कम {amt} ({cure_by} पर्यंत भरा): {link}',
        'final_notice': '{lender}: कर्ज {acct} साठी तातडीची सूचना. एकूण थकबाकी {amt}. पर्याय पहा: {link}',
    },
    'Kannada': {
        'pre_due': '{lender}: ಸಾಲ {acct} ಮುಂಬರುವ ಕಂತು {amt} ಪಾವತಿಸಲು ಲಿಂಕ್: {link}',
        'friendly_reminder': '{lender}: ಸಾಲ {acct} ಗೆ {amt} ಬಾಕಿ ಇದೆ ({cure_by} ಒಳಗೆ ಪಾವತಿಸಿ): {link}',
        'formal_reminder': '{lender}: ಸಾಲ {acct} ಔಪಚಾರಿಕ ಸೂಚನೆ. ಬಾಕಿ ಮೊತ್ತ {amt} ({cure_by} ಒಳಗೆ): {link}',
        'final_notice': '{lender}: ಸಾಲ {acct} ಪ್ರಮುಖ ಸೂಚನೆ. ಒಟ್ಟು ಬಾಕಿ {amt}. ವಿವರಗಳು: {link}',
    },
    'Telugu': {
        'pre_due': '{lender}: రుణం {acct} రాబోయే వాయిదా {amt} చెల్లించుటకు లింక్: {link}',
        'friendly_reminder': '{lender}: రుణం {acct} పై {amt} బకాయి ఉంది ({cure_by} లోగా చెల్లించండి): {link}',
        'formal_reminder': '{lender}: రుణం {acct} అధికారిక నోటీసు. బకాయి {amt} ({cure_by} లోగా): {link}',
        'final_notice': '{lender}: రుణం {acct} ముఖ్యమైన నోటీసు. మొత్తం బకాయి {amt}. వివరాలు: {link}',
    },
}


def render_nudge_template(
    *,
    stage: str,
    language: str,
    lender_name: str,
    masked_account: str,
    amount_paise: int,
    cure_by_date: str | None,
    link_path: str,
) -> str:
    lang_map = _TEMPLATES.get(language, _TEMPLATES['English'])
    tpl = lang_map.get(stage, _TEMPLATES['English']['formal_reminder'])
    return tpl.format(
        lender=lender_name,
        acct=masked_account,
        amt=_inr(amount_paise),
        cure_by=cure_by_date or 'earliest',
        link=link_path,
    )
