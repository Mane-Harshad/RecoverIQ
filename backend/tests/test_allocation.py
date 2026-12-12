from datetime import timedelta
from app.domain.allocation import AgentCandidate, decide_channel, select_best_agent
from app.services.cases import latest_day_end
from test_spine_api import api, pw_hash, login, upload, row, list_cases


def test_channel_decision_rules():
    assert decide_channel(current_class='SMA-0', status='Open', effective_tier=3, effective_suggested_channel='digital_self_cure')['requires_field_agent'] is False
    t2_wait = decide_channel(current_class='SMA-1', status='Open', effective_tier=2, effective_suggested_channel='digital_first', digital_days_elapsed=2, digital_escalation_days=5)
    assert t2_wait['channel'] == 'digital_first' and not t2_wait['requires_field_agent']

    t2_esc = decide_channel(current_class='SMA-1', status='Open', effective_tier=2, effective_suggested_channel='digital_first', digital_days_elapsed=5, digital_escalation_days=5)
    assert t2_esc['channel'] == 'digital_escalated' and t2_esc['requires_field_agent'] and t2_esc['escalated_from_digital']

    assert decide_channel(current_class='SMA-2', status='Open', effective_tier=2, effective_suggested_channel='human_review_and_visit')['requires_field_agent'] is True
    assert decide_channel(current_class='SMA-2', status='Disputed', effective_tier=1, effective_suggested_channel='dispute_pause')['requires_field_agent'] is False
    assert decide_channel(current_class='SMA-1', status='Open', effective_tier=1, effective_suggested_channel='hardship_review')['requires_field_agent'] is False


def test_proximity_capacity_and_eligibility():
    a1 = AgentCandidate(
        staff_id='a1', username='agent1', branch='Mumbai',
        pin_codes=('400053',), eligible_classes=('SMA-1', 'SMA-2'),
        max_open_cases=2, open_cases=1, available=True,
        base_lat=19.136, base_lon=72.827, resolution_rate_bps=6500,
    )
    a2 = AgentCandidate(
        staff_id='a2', username='agent2', branch='Mumbai',
        pin_codes=('400053', '400001'), eligible_classes=('SMA-1',),
        max_open_cases=2, open_cases=0, available=True,
        base_lat=18.938, base_lon=72.835, resolution_rate_bps=8000,
    )
    best, dist, reason = select_best_agent([a2, a1], case_branch='Mumbai', case_class='SMA-1', case_pin='400053')
    assert best is not None and best.staff_id == 'a1'
    assert dist is not None and 'Pin 400053' in reason and 'capacity 2 of 2' in reason

    # SMA-2 is not in a2's eligible_classes; if a1 is full, none returned
    a1_full = AgentCandidate(**{**a1.__dict__, 'open_cases': 2})
    none_best, _, skip_reason = select_best_agent([a1_full, a2], case_branch='Mumbai', case_class='SMA-2', case_pin='400053')
    assert none_best is None and 'No available agent' in skip_reason


def test_allocation_api_run_rebalance_and_reassign(api):
    c, _ = api
    h_l2 = login(c, 'l2')
    h_exec = login(c, 'exec')

    # Permissions
    assert c.get('/allocation/overview', headers=login(c, 'agent')).status_code == 403
    assert c.get('/allocation/overview', headers=h_exec).status_code == 403
    assert c.put('/allocation/agents/other', headers=h_l2, json={'max_open_cases': 5}).status_code == 404

    # Configure agent (PIN 400053, cap 2) and agent2 (PIN 400001, cap 1)
    r_ag1 = c.put('/allocation/agents/agent', headers=h_l2, json={
        'pin_codes': ['400053'], 'eligible_classes': ['SMA-1', 'SMA-2', 'Sub-standard'],
        'max_open_cases': 2, 'available': True, 'resolution_rate_bps': 7500,
    })
    assert r_ag1.status_code == 200, r_ag1.text
    r_ag2 = c.put('/allocation/agents/agent2', headers=h_l2, json={
        'pin_codes': ['400001'], 'eligible_classes': ['SMA-0', 'SMA-1', 'SMA-2', 'Sub-standard'],
        'max_open_cases': 1, 'available': True, 'resolution_rate_bps': 6000,
    })
    assert r_ag2.status_code == 200, r_ag2.text

    # Upload 3 cases: two field-required (91 DPD in 400053, 75 DPD in 400001), one low DPD (5 DPD in 400053)
    c1 = {**row('ALLOC-NPA', 91), 'profile': {'city': 'Mumbai', 'state': 'Maharashtra', 'pin_code': '400053', 'language': 'Hindi'}}
    c2 = {**row('ALLOC-SMA2', 75), 'profile': {'city': 'Mumbai', 'state': 'Maharashtra', 'pin_code': '400001', 'language': 'Marathi'}}
    c3 = {**row('ALLOC-DIGI', 5), 'product_type': 'Home loan', 'is_secured': True, 'profile': {'city': 'Mumbai', 'state': 'Maharashtra', 'pin_code': '400053', 'language': 'English'}}
    upload(c, h_l2, [c1, c2, c3])

    run_res = c.post('/allocation/run', headers=h_l2, json={'digital_escalation_days': 5, 'digital_days_elapsed': 0})
    assert run_res.status_code == 200, run_res.text
    body = run_res.json()
    assert body['allocated_count'] == 2

    overview = c.get('/allocation/overview', headers=h_l2).json()
    by_acc = {x['account_no']: x for x in overview['cases']}
    assert by_acc['ALLOC-NPA']['assigned_agent_id'] == 'agent'
    assert 'Pin 400053' in by_acc['ALLOC-NPA']['allocation_reason']
    assert by_acc['ALLOC-SMA2']['assigned_agent_id'] == 'agent2'
    assert by_acc['ALLOC-DIGI']['assigned_agent_id'] is None

    # Mark agent2 on leave -> rebalance moves ALLOC-SMA2? Wait: ALLOC-SMA2 is PIN 400001 and agent only covers 400053, so skipped;
    # Now add 400001 to agent and rebalance -> moves cleanly to agent!
    assert c.put('/allocation/agents/agent2', headers=h_l2, json={'pin_codes': ['400001'], 'max_open_cases': 1, 'available': False}).status_code == 200
    assert c.put('/allocation/agents/agent', headers=h_l2, json={'pin_codes': ['400053', '400001'], 'max_open_cases': 3, 'available': True}).status_code == 200
    reb = c.post('/allocation/rebalance', headers=h_l2).json()
    assert reb['reassigned_count'] == 1
    sma2_id = by_acc['ALLOC-SMA2']['case_id']
    allocs = c.get(f'/cases/{sma2_id}/allocations', headers=h_l2).json()['items']
    assert allocs[0]['allocation_mode'] == 'rebalanced' and allocs[0]['agent_id'] == 'agent'

    # Manual reassign back to agent2 fails while unavailable, succeeds once available
    assert c.post(f'/cases/{sma2_id}/reassign', headers=h_l2, json={'agent_id': 'agent2', 'reason': 'Back from leave'}).status_code == 409
    assert c.put('/allocation/agents/agent2', headers=h_l2, json={'pin_codes': ['400001'], 'max_open_cases': 2, 'available': True}).status_code == 200
    assert c.post(f'/cases/{sma2_id}/reassign', headers=h_l2, json={'agent_id': 'agent2', 'reason': 'Back from leave'}).status_code == 200

    assert c.get('/audit/verify-chain', headers=h_exec).json()['valid']
