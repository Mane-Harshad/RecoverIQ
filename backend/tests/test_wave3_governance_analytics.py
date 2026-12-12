from app.domain.allocation import pin_coords
from app.domain.risk import WEIGHTS
from test_spine_api import api, pw_hash, login, upload, row, list_cases


def test_analytics_sentiment_t17_and_leaderboard_t18(api):
    c, _ = api
    h_l2 = login(c, 'l2')
    h_ag = login(c, 'agent')
    h_exec = login(c, 'exec')

    # T18: Leaderboard has zero fabricated rows when no events exist
    assert c.get('/leaderboard', headers=h_l2).json()['items'] == []

    c1 = {**row('ANL-001', 91), 'profile': {'city': 'Mumbai', 'state': 'Maharashtra', 'pin_code': '400053', 'language': 'Hindi'}}
    upload(c, h_l2, [c1])
    cid = list_cases(c, h_l2)[0]['id']
    assert c.post(f'/cases/{cid}/assign', headers=h_l2, json={'agent_id': 'agent'}).status_code == 200
    lat, lon = pin_coords('400053')

    # Record 1 visit + 2 negative notes -> below min_notes=3 => T17 "not enough data"
    v = c.post('/visits/check-in', headers=h_ag, json={
        'case_id': cid, 'lat': lat, 'lon': lon, 'consent_selfie': True, 'selfie_ref': 's3://s.jpg',
        'outcome': 'refuses', 'note_text': 'Borrower refused payment', 'reason_tag': 'refuses',
    })
    assert v.status_code == 201
    sent_low = c.get('/analytics/sentiment?min_notes=3', headers=h_l2).json()['items']
    assert sent_low[0]['label'] == 'not enough data' and sent_low[0]['caution_banner'] is False

    # Add 2 more negative notes -> reaches 3 => hostile + caution_banner=True
    for _ in range(2):
        assert c.post(f'/cases/{cid}/notes', headers=h_ag, json={'language': 'English', 'original_text': 'Hostile refusal', 'reason_tag': 'refuses'}).status_code == 201
    sent_ok = c.get('/analytics/sentiment?min_notes=3', headers=h_l2).json()['items']
    assert sent_ok[0]['label'] == 'hostile' and sent_ok[0]['caution_banner'] is True

    # Leaderboard now includes 'agent' with verified visit, never 'agent2' (who has no events)
    lb = c.get('/leaderboard', headers=h_l2).json()['items']
    assert len(lb) == 1 and lb[0]['username'] == 'agent' and lb[0]['verified_visits'] == 1

    dash = c.get('/analytics/dashboard', headers=h_exec).json()
    assert dash['total_cases'] == 1 and dash['verified_visits'] == 1 and dash['daily_audit_root'] is not None


def test_maker_checker_t16_legal_pack_models_and_simulation(api):
    c, _ = api
    h_l2 = login(c, 'l2')
    h_l1 = login(c, 'l1')
    h_exec = login(c, 'exec')

    upload(c, h_l2, [row('GOV-NPA-1', 95)])
    cid = list_cases(c, h_l2)[0]['id']

    # T16: L1 proposes rule config, not active until Executive approves; L1 cannot approve own proposal
    prop = c.post('/config/rules/propose', headers=h_l1, json={
        'quiet_hours_start': 8, 'quiet_hours_end': 19, 'daily_contact_cap': 4,
        'default_after_missed_emis': 3, 'geofence_radius_km': 0.5,
        'impact_summary': 'Tighten daily cap from 5 to 4',
    })
    assert prop.status_code == 201
    rid = prop.json()['id']
    assert c.get('/config/rules', headers=h_l1).json()['active_version'] == 0
    assert c.post(f'/config/rules/{rid}/approve', headers=h_l1).status_code == 403
    assert c.post(f'/config/rules/{rid}/approve', headers=h_exec).status_code == 200
    cfg = c.get('/config/rules', headers=h_exec).json()
    assert cfg['active_version'] == 1 and cfg['active_config']['daily_contact_cap'] == 4

    # Challenger model -> promote by executive
    ch = c.post('/models/challenger', headers=h_l1, json={'name': 'challenger-v2', 'weights': WEIGHTS, 'lift_top30_pct': 71.2})
    assert ch.status_code == 201
    assert c.post(f"/models/{ch.json()['id']}/promote", headers=h_exec).status_code == 200
    assert c.get('/models/overview', headers=h_exec).json()['champion']['name'] == 'challenger-v2'

    # Legal-ready NPA pack & bureau queue & retention
    pack = c.get(f'/cases/{cid}/legal-pack', headers=h_exec).json()
    assert pack['npa_eligible_for_legal'] is True
    assert c.post('/compliance/bureau-queue/generate', headers=h_exec).json()['created'] == 1
    assert c.post('/compliance/retention', headers=h_exec, json={'data_type': 'visit_audio', 'retention_days': 365}).status_code == 200
    assert c.post('/compliance/retention/run', headers=h_exec).json()['policies_checked'] == 1
    assert c.get('/compliance/overview', headers=h_exec).json()['conduct_metrics']['recording_intimation_rate_pct'] == 100.0

    # Simulation lab: break-it, time machine, scale test
    brk = c.post('/simulation/break-it', headers=h_exec).json()
    assert all(item.get('refused') or item.get('valid') for item in brk['checks'])
    tm = c.post('/simulation/time-machine', headers=h_exec, json={'advance_days': 15}).json()
    assert tm['cases_updated'] == 1 and tm['transitions'][0]['overdue_days'] == 110
    sc = c.post('/simulation/scale-test', headers=h_exec, json={'case_count': 10000}).json()
    assert sc['cases_evaluated'] == 10000 and sc['cases_per_second'] > 0
    assert c.get('/audit/verify-chain', headers=h_exec).json()['valid']
