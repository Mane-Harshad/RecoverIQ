import json
from datetime import timedelta
from app.domain.payments import sign_webhook_payload
from app.services.cases import latest_day_end
from test_spine_api import api, pw_hash, login, upload, row, list_cases


def test_payments_webhooks_t3_t4_t5_t6_and_refund(api):
    c, _ = api
    h_l2 = login(c, 'l2')
    h_exec = login(c, 'exec')
    day = latest_day_end()
    two_inst = {
        'account_no': 'PAY-NPA-001',
        'borrower_ref': 'PAY-B1',
        'product_type': 'Personal loan',
        'instalments': [
            {'sequence': 1, 'due_date': (day - timedelta(days=95)).isoformat(), 'principal_due_paise': 400000, 'interest_due_paise': 50000},
            {'sequence': 2, 'due_date': (day - timedelta(days=20)).isoformat(), 'principal_due_paise': 400000, 'interest_due_paise': 50000},
        ],
    }
    upload(c, h_l2, [two_inst])
    cid = list_cases(c, h_l2)[0]['id']

    # T6: direct Paid refused
    assert c.post(f'/cases/{cid}/payments/mark-paid-direct', headers=h_l2).status_code == 403

    # Initiate partial payment (300,000 paise < 450,000 oldest instalment)
    p1 = c.post(f'/cases/{cid}/payments/initiate', headers=h_l2, json={'amount_paise': 300000, 'mode': 'upi_qr'})
    assert p1.status_code == 200 and p1.json()['status'] == 'pending'
    pid1 = p1.json()['id']

    # Unsigned or forged webhook rejected
    bad_raw = json.dumps({'payment_id': pid1, 'gateway_payment_id': 'gw_1', 'status': 'paid'}).encode()
    assert c.post('/payments/webhook', content=bad_raw, headers={'X-RecoverIQ-Signature': 'deadbeef'}).status_code == 401

    # T3 + T5: Signed webhook confirms partial payment, 10x replay posts only once, class stays Sub-standard
    sig1 = sign_webhook_payload(bad_raw)
    for idx in range(10):
        res = c.post('/payments/webhook', content=bad_raw, headers={'X-RecoverIQ-Signature': sig1})
        assert res.status_code == 200, res.text
        body = res.json()
        if idx == 0:
            assert body['posted'] is True and body['current_class'] == 'Sub-standard' and body['case_status'] == 'Open'
        else:
            assert body['idempotent_replay'] is True and body['posted'] is False

    # T4: Pay remaining 600,000 paise -> clears all arrears -> returns NPA to Standard & closes case
    p2 = c.post(f'/cases/{cid}/payments/initiate', headers=h_l2, json={'amount_paise': 600000, 'mode': 'payment_link'}).json()
    conf2 = c.post('/payments/sandbox-confirm', headers=h_l2, json={'payment_id': p2['id'], 'status': 'paid'}).json()
    assert conf2['current_class'] == 'Standard' and conf2['arrears_paise'] == 0 and conf2['case_status'] == 'Closed'

    # Refund p2 -> reverses appropriation and returns case to Open & Sub-standard
    ref2 = c.post('/payments/sandbox-confirm', headers=h_l2, json={'payment_id': p2['id'], 'status': 'refunded', 'gateway_payment_id': f"gw_{p2['id'][:12]}"}).json()
    assert ref2['status'] == 'refunded' and ref2['case_status'] == 'Open' and ref2['current_class'] == 'Sub-standard'

    # Cash payment stays pending until manager reconciles
    cash = c.post(f'/cases/{cid}/payments/initiate', headers=h_l2, json={'amount_paise': 100000, 'mode': 'cash'}).json()
    assert cash['status'] == 'pending'
    rec = c.post(f"/payments/{cash['id']}/cash-reconcile", headers=h_l2, json={'receipt_ref': 'CASH-MUM-1'}).json()
    assert rec['status'] == 'paid' and rec['posted'] is True

    assert c.get('/payments/reconciliation', headers=h_l2).json()['summary']['total_confirmed_paise'] == 400000
    assert c.get('/audit/verify-chain', headers=h_exec).json()['valid']


def test_promises_disputes_and_hardship(api):
    c, _ = api
    h_l2 = login(c, 'l2')
    h_exec = login(c, 'exec')
    day = latest_day_end()
    upload(c, h_l2, [row('PTP-001', 47)])
    cid = list_cases(c, h_l2)[0]['id']

    # Create overdue promise -> evaluate day-end marks broken
    ptp1 = c.post(f'/cases/{cid}/promises', headers=h_l2, json={'amount_paise': 100000, 'due_date': (day - timedelta(days=2)).isoformat(), 'channel': 'field'})
    assert ptp1.status_code == 201
    ev1 = c.post('/promises/evaluate-day-end', headers=h_l2).json()
    assert ev1['marked_broken'] == 1

    # Second broken promise escalates
    c.post(f'/cases/{cid}/promises', headers=h_l2, json={'amount_paise': 100000, 'due_date': (day - timedelta(days=1)).isoformat(), 'channel': 'call'})
    ev2 = c.post('/promises/evaluate-day-end', headers=h_l2).json()
    assert ev2['marked_broken'] == 1 and ev2['escalated'] == 1

    # Bureau dispute gets 30d/21d SLA and flips case to Disputed
    disp = c.post(f'/cases/{cid}/disputes', headers=h_l2, json={'dispute_type': 'bureau_correction', 'description': 'CIBIL balance mismatch'})
    assert disp.status_code == 201
    db = disp.json()
    assert db['lender_sla_due_date'] is not None and db['owner_role'] == 'l2'
    assert c.get(f'/cases/{cid}', headers=h_l2).json()['status'] == 'Disputed'

    # Resolve dispute -> restores Open
    res = c.post(f"/disputes/{db['id']}/resolve", headers=h_l2, json={'resolution_note': 'Verified and corrected'})
    assert res.status_code == 200 and res.json()['status'] == 'resolved'
    assert c.get(f'/cases/{cid}', headers=h_l2).json()['status'] == 'Open'

    # Hardship tag
    hd = c.post(f'/cases/{cid}/hardship', headers=h_l2, json={'reason': 'Temporary medical emergency'})
    assert hd.status_code == 200 and hd.json()['hardship_flagged'] is True
    assert c.get(f'/cases/{cid}/risk', headers=h_l2).json()['suggested_channel'] == 'hardship_review'
    assert c.get('/audit/verify-chain', headers=h_exec).json()['valid']
