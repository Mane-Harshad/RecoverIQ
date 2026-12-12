from datetime import datetime
from zoneinfo import ZoneInfo
from test_spine_api import api, pw_hash, login, upload, row, list_cases

IST = ZoneInfo('Asia/Kolkata')


def _grant_all_digital_consents(c, h, cid):
    for purpose in ('sms', 'whatsapp', 'email'):
        r = c.post(
            f'/cases/{cid}/consents',
            headers=h,
            json={'purpose': purpose, 'granted': True, 'expires_at': '2028-12-31T00:00:00+05:30'},
        )
        assert r.status_code == 201


def test_compliance_gate_quiet_hours_cap_and_preferences(api):
    c, _ = api
    h_l2 = login(c, 'l2')
    h_exec = login(c, 'exec')
    upload(c, h_l2, [row('COMP-001', 47)])
    cid = list_cases(c, h_l2)[0]['id']

    # Missing consent blocks outbound sms
    no_consent = c.post(
        f'/cases/{cid}/nudges/send',
        headers=h_l2,
        json={'channel': 'sms', 'simulated_ist_time': '2026-12-12T11:00:00+05:30'},
    )
    assert no_consent.status_code == 422
    assert no_consent.json()['code'] == 'missing_active_consent'

    _grant_all_digital_consents(c, h_l2, cid)

    # T7: Nudge at 22:00 IST is blocked and logged
    quiet = c.post(
        f'/cases/{cid}/nudges/send',
        headers=h_l2,
        json={'channel': 'sms', 'simulated_ist_time': '2026-12-12T22:00:00+05:30'},
    )
    assert quiet.status_code == 422
    assert quiet.json()['code'] == 'outside_quiet_hours'

    # Blocked channel in preference ledger blocks email
    assert c.put(
        f'/cases/{cid}/preferences',
        headers=h_l2,
        json={'language': 'Hindi', 'window_start': '10:00', 'window_end': '17:00', 'blocked_channels': ['email']},
    ).status_code == 200

    blocked_ch = c.post(
        f'/cases/{cid}/nudges/send',
        headers=h_l2,
        json={'channel': 'email', 'simulated_ist_time': '2026-12-12T11:00:00+05:30'},
    )
    assert blocked_ch.status_code == 422 and blocked_ch.json()['code'] == 'channel_blocked_by_borrower'

    # Outside preferred window (09:00 IST when preferred is 10:00-17:00)
    out_pref = c.post(
        f'/cases/{cid}/nudges/send',
        headers=h_l2,
        json={'channel': 'sms', 'simulated_ist_time': '2026-12-12T09:00:00+05:30'},
    )
    assert out_pref.status_code == 422 and out_pref.json()['code'] == 'outside_preferred_window'

    # T8: 5 allowed sends across SMS + WhatsApp on same IST day, 6th is blocked
    for i in range(5):
        ch = 'whatsapp' if i % 2 == 0 else 'sms'
        ok = c.post(
            f'/cases/{cid}/nudges/send',
            headers=h_l2,
            json={'channel': ch, 'simulated_ist_time': f'2026-12-12T11:0{i}:00+05:30'},
        )
        assert ok.status_code == 200, ok.text
        assert ok.json()['allowed'] is True

    sixth = c.post(
        f'/cases/{cid}/nudges/send',
        headers=h_l2,
        json={'channel': 'sms', 'simulated_ist_time': '2026-12-12T12:00:00+05:30'},
    )
    assert sixth.status_code == 422 and sixth.json()['code'] == 'daily_contact_cap_reached'

    # Logs include both sent and blocked; scoped l2p sees 0
    comms = c.get('/communications', headers=h_l2).json()
    assert comms['counts']['sent'] == 5 and comms['counts']['blocked'] == 5
    assert c.get('/communications', headers=login(c, 'l2p')).json()['items'] == []
    assert c.get('/audit/verify-chain', headers=h_exec).json()['valid']


def test_borrower_otp_portal_and_dispute_pause_t9(api):
    c, _ = api
    h_l2 = login(c, 'l2')
    h_exec = login(c, 'exec')
    upload(c, h_l2, [row('BORR-001', 47)])
    cid = list_cases(c, h_l2)[0]['id']
    _grant_all_digital_consents(c, h_l2, cid)

    send = c.post(
        f'/cases/{cid}/nudges/send',
        headers=h_l2,
        json={'channel': 'whatsapp', 'simulated_ist_time': '2026-12-12T11:00:00+05:30'},
    )
    assert send.status_code == 200, send.text
    link_path = send.json()['borrower_link_path']
    token = link_path.split('token=')[1]
    log_id = send.json()['log']['id']

    # Delivery tracking
    tr = c.post(f'/communications/{log_id}/track', headers=h_l2, json={'status': 'delivered'})
    assert tr.status_code == 200 and tr.json()['status'] == 'delivered'

    # Before OTP: nothing sensitive revealed
    pre = c.get(f'/borrower/session/{token}')
    assert pre.status_code == 200
    pre_body = pre.json()
    assert pre_body['otp_verified'] is False
    assert pre_body['masked_account'] == '****-001'
    assert 'amount_split' not in pre_body and 'cure_ladder' not in pre_body

    # Request OTP and verify wrong OTP fails, right OTP succeeds
    otp_res = c.post(f'/borrower/session/{token}/request-otp').json()
    assert otp_res['sent'] is True
    assert c.post(f'/borrower/session/{token}/verify-otp', json={'otp': '000000'}).status_code in (401,)
    ver = c.post(f'/borrower/session/{token}/verify-otp', json={'otp': otp_res['demo_otp']})
    assert ver.status_code == 200
    bsess = ver.json()['borrower_session']

    # After OTP: split and cure ladder visible
    post = c.get(f'/borrower/session/{token}', headers={'X-Borrower-Session': bsess}).json()
    assert post['otp_verified'] is True
    assert post['amount_split']['total_paise'] > 0
    assert post['amount_split']['penal_paise'] == 0
    assert post['cure_ladder']['to_standard_paise'] > 0

    # Payment intent stays pending (never marks Paid)
    pay = c.post(
        f'/borrower/session/{token}/action',
        headers={'X-Borrower-Session': bsess},
        json={'action_type': 'payment_intent', 'amount_paise': 100000, 'reason_or_note': 'UPI'},
    )
    assert pay.status_code == 200 and pay.json()['status'] == 'pending' and pay.json()['case_status'] == 'Open'

    # T9: Raising dispute immediately pauses all outbound nudges
    disp = c.post(
        f'/borrower/session/{token}/action',
        headers={'X-Borrower-Session': bsess},
        json={'action_type': 'dispute', 'reason_or_note': 'Wrong amount billed'},
    )
    assert disp.status_code == 200 and disp.json()['case_status'] == 'Disputed'

    paused = c.post(
        f'/cases/{cid}/nudges/send',
        headers=h_l2,
        json={'channel': 'sms', 'simulated_ist_time': '2026-12-12T12:00:00+05:30'},
    )
    assert paused.status_code == 422 and paused.json()['code'] == 'dispute_pause_active'
    assert c.get('/audit/verify-chain', headers=h_exec).json()['valid']
