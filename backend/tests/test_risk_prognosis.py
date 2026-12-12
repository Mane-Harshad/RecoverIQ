from datetime import date, timedelta
from app.domain.irac import InstalmentBalance
from app.domain.risk import SyntheticSignals
from app.domain.risk_prognosis import compute_prognosis, compute_cure_ladder, compute_next_best_action
from app.services.cases import latest_day_end
from test_spine_api import api, pw_hash, login, upload, row, list_cases

D = date(2026, 12, 11)


def test_prognosis_windows_and_modifiers():
    # SMA-0 at 10 DPD -> 21 days to SMA-1 (outside 15-day window)
    far = compute_prognosis(current_class='SMA-0', overdue_days=10, effective_score=50, effective_tier=2)
    assert not far['already_npa'] and far['next_class'] == 'SMA-1' and far['days_to_next_class'] == 21
    assert not far['within_15_days'] and far['probability_15d'] == 0 and far['roll_risk_percent'] >= 5

    # SMA-1 at 52 DPD -> 9 days to SMA-2 (within 15-day window)
    sig = SyntheticSignals(observed_on=D, broken_promises=1, recent_contact=False, bounces_90d=2, recent_payment=False)
    near = compute_prognosis(current_class='SMA-1', overdue_days=52, effective_score=76, effective_tier=1, signals=sig)
    assert near['within_15_days'] and near['days_to_next_class'] == 9 and near['next_class'] == 'SMA-2'
    assert near['probability_15d'] > 60

    # NPA already
    npa = compute_prognosis(current_class='Sub-standard', overdue_days=95, effective_score=90, effective_tier=1)
    assert npa['already_npa'] and npa['next_class'] is None and npa['probability_15d'] is None

    # Standard 0 DPD
    std = compute_prognosis(current_class='Standard', overdue_days=0, effective_score=10, effective_tier=3)
    assert std['probability_15d'] == 0 and std['days_to_next_class'] is None


def test_cure_ladder_oldest_due_first():
    # Two unpaid instalments: 47 DPD (550k paise) and 17 DPD (550k paise)
    inst1 = InstalmentBalance(due_date=D - timedelta(days=46), principal_due_paise=500000, interest_due_paise=50000)
    inst2 = InstalmentBalance(due_date=D - timedelta(days=16), principal_due_paise=500000, interest_due_paise=50000)
    ladder = compute_cure_ladder(instalments=[inst2, inst1], as_of=D, current_class='SMA-1')
    assert ladder['to_standard_paise'] == 1100000
    assert ladder['avoid_next_class']['target_class_to_avoid'] == 'SMA-2'
    # Clearing inst1 leaves inst2 at 17 DPD (< 61), so cure amount is just inst1 (550k)
    assert ladder['avoid_next_class']['amount_paise'] == 550000
    assert ladder['avoid_next_class']['cure_by_date'] == (inst1.due_date + timedelta(days=59)).isoformat()
    assert len(ladder['steps']) == 2

    # NPA requires full arrears clearance (no avoid_next_class partial step)
    npa_ladder = compute_cure_ladder(instalments=[inst1, inst2], as_of=D, current_class='Sub-standard')
    assert npa_ladder['avoid_next_class'] is None
    assert npa_ladder['to_standard_paise'] == 1100000 and len(npa_ladder['steps']) == 1


def test_next_best_action_respects_blocked_and_guards():
    prog = compute_prognosis(current_class='SMA-0', overdue_days=22, effective_score=35, effective_tier=3)
    nba = compute_next_best_action(
        current_class='SMA-0', status='Open', effective_tier=3,
        effective_suggested_channel='digital_self_cure', prognosis=prog,
        language='Marathi', window_start='10:00', window_end='12:00',
        blocked_channels=['whatsapp', 'sms'], active_consents=['email'],
    )
    assert nba['channel'] == 'email' and nba['language'] == 'Marathi' and '10:00' in nba['best_time_window']
    assert not nba['action_enabled']

    paused = compute_next_best_action(
        current_class='SMA-2', status='Disputed', effective_tier=1,
        effective_suggested_channel='dispute_pause', prognosis=prog,
    )
    assert paused['channel'] == 'none' and paused['recommended_action'] == 'pause_for_dispute_resolution'

    hardship = compute_next_best_action(
        current_class='SMA-1', status='Open', effective_tier=2,
        effective_suggested_channel='hardship_review', prognosis=prog,
    )
    assert hardship['recommended_action'] == 'manager_hardship_review' and hardship['tone'] == 'empathetic_relief'


def test_guidance_and_staff_agents_api(api):
    c, _ = api
    h_l2 = login(c, 'l2')
    h_l1 = login(c, 'l1')
    h_exec = login(c, 'exec')
    h_l2p = login(c, 'l2p')

    # Staff agents list is scoped
    agents_l2 = c.get('/staff/agents', headers=h_l2).json()['items']
    assert {a['username'] for a in agents_l2} == {'agent', 'agent2'}
    assert c.get('/staff/agents', headers=h_l1).status_code == 200
    assert c.get('/staff/agents', headers=h_exec).status_code == 403
    assert c.get('/staff/agents', headers=login(c, 'agent')).status_code == 403

    # Upload case with two instalments and test guidance endpoint
    day = latest_day_end()
    multi = {
        'account_no': 'GUIDE-001',
        'borrower_ref': 'GUIDE-B1',
        'product_type': 'Personal loan',
        'profile': {'city': 'Mumbai', 'state': 'Maharashtra', 'pin_code': '400053', 'language': 'Hindi'},
        'instalments': [
            {'sequence': 1, 'due_date': (day - timedelta(days=46)).isoformat(), 'principal_due_paise': 400000, 'interest_due_paise': 50000},
            {'sequence': 2, 'due_date': (day - timedelta(days=16)).isoformat(), 'principal_due_paise': 400000, 'interest_due_paise': 50000},
        ],
    }
    upload(c, h_l2, [multi])
    cid = list_cases(c, h_l2)[0]['id']

    assert c.put(
        f'/cases/{cid}/preferences',
        headers=h_l2,
        json={'language': 'Marathi', 'window_start': '10:00', 'window_end': '12:00', 'blocked_channels': ['whatsapp']},
    ).status_code == 200

    g = c.get(f'/cases/{cid}/risk/guidance', headers=h_l2)
    assert g.status_code == 200, g.text
    body = g.json()
    assert body['prognosis']['next_class'] == 'SMA-2'
    assert body['cure_ladder']['avoid_next_class']['amount_paise'] == 450000
    assert body['cure_ladder']['to_standard_paise'] == 900000
    assert body['next_best_action']['language'] == 'Marathi'
    assert body['next_best_action']['channel'] != 'whatsapp'
    assert body['action_enabled'] is False

    # Out-of-scope blocked
    assert c.get(f'/cases/{cid}/risk/guidance', headers=h_l2p).status_code == 404
    assert c.get(f'/cases/{cid}/risk/guidance', headers=login(c, 'agent')).status_code == 404
    assert c.post(f'/cases/{cid}/assign', headers=h_l2, json={'agent_id': 'agent'}).status_code == 200
    assert c.get(f'/cases/{cid}/risk/guidance', headers=login(c, 'agent')).status_code == 200
