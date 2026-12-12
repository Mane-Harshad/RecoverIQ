from app.domain.allocation import pin_coords
from test_spine_api import api, pw_hash, login, upload, row, list_cases


def test_visits_geofence_offline_sync_and_immutable_notes(api):
    c, _ = api
    h_l2 = login(c, 'l2')
    h_ag = login(c, 'agent')
    h_exec = login(c, 'exec')
    case_row = {**row('VIS-001', 47), 'profile': {'city': 'Mumbai', 'state': 'Maharashtra', 'pin_code': '400053', 'language': 'Hindi'}}
    upload(c, h_l2, [case_row])
    cid = list_cases(c, h_l2)[0]['id']
    assert c.post(f'/cases/{cid}/assign', headers=h_l2, json={'agent_id': 'agent'}).status_code == 200

    lat, lon = pin_coords('400053')

    # T10: Visit without selfie consent / photo refused
    no_selfie = c.post('/visits/check-in', headers=h_ag, json={
        'case_id': cid, 'lat': lat, 'lon': lon, 'consent_selfie': False, 'outcome': 'completed',
    })
    assert no_selfie.status_code == 422

    # T20: Verified visit with consent selfie (no biometric template)
    ok_visit = c.post('/visits/check-in', headers=h_ag, json={
        'case_id': cid, 'lat': lat, 'lon': lon, 'consent_selfie': True, 'selfie_ref': 's3://synthetic/selfie-1.jpg',
        'recording_intimated': True, 'outcome': 'completed', 'note_text': 'Borrower will pay next week', 'reason_tag': 'will_pay_on_date',
    })
    assert ok_visit.status_code == 201, ok_visit.text
    vb = ok_visit.json()
    assert vb['geofence_verified'] == 'verified' and vb['biometric_template_created'] is False

    # T11: Out-of-radius check-in (> 0.5 km) marked unverified and appears in manager review queue
    far_visit = c.post('/visits/check-in', headers=h_ag, json={
        'case_id': cid, 'lat': lat + 0.05, 'lon': lon + 0.05, 'consent_selfie': True, 'selfie_ref': 's3://synthetic/selfie-2.jpg',
        'outcome': 'refuses',
    })
    assert far_visit.status_code == 201 and far_visit.json()['geofence_verified'] == 'unverified'
    unver = c.get('/visits?unverified_only=true', headers=h_l2).json()['items']
    assert len(unver) == 1 and unver[0]['id'] == far_visit.json()['id']
    assert c.post(f"/visits/{unver[0]['id']}/review", headers=h_l2, json={'review_status': 'approved', 'review_note': 'Landmark confirmed'}).status_code == 200

    # M6.7: Offline sync refuses mark_paid=True
    bad_sync = c.post('/visits/sync', headers=h_ag, json={
        'events': [{'case_id': cid, 'client_event_id': 'off-paid-1', 'lat': lat, 'lon': lon, 'consent_selfie': True, 'selfie_ref': 's.jpg', 'mark_paid': True}],
    })
    assert bad_sync.status_code == 422

    # T14: Offline sync replays once in order; duplicate replay ignored
    batch = {'events': [
        {'case_id': cid, 'client_event_id': 'off-ev-2', 'device_time': '2026-12-12T10:05:00+05:30', 'lat': lat, 'lon': lon, 'outcome': 'borrower_not_available'},
        {'case_id': cid, 'client_event_id': 'off-ev-1', 'device_time': '2026-12-12T10:00:00+05:30', 'lat': lat, 'lon': lon, 'consent_selfie': True, 'selfie_ref': 's3://off-1.jpg', 'outcome': 'promise'},
    ]}
    s1 = c.post('/visits/sync', headers=h_ag, json=batch).json()
    assert s1['synced'] == 2 and s1['duplicates_ignored'] == 0
    s2 = c.post('/visits/sync', headers=h_ag, json=batch).json()
    assert s2['synced'] == 0 and s2['duplicates_ignored'] == 2

    # M7.8: Voice note requires intimation; edit creates new version without modifying original audio/transcript
    assert c.post(f'/cases/{cid}/notes', headers=h_ag, json={
        'language': 'Hindi', 'original_text': 'कहा कि अगले हफ्ते भुगतान करेंगे', 'audio_ref': 's3://audio/n1.ogg',
        'original_transcript': 'Agle hafte bhugtan karenge', 'recording_intimated': False, 'reason_tag': 'will_pay_on_date',
    }).status_code == 422
    note = c.post(f'/cases/{cid}/notes', headers=h_ag, json={
        'language': 'Hindi', 'original_text': 'कहा कि अगले हफ्ते भुगतान करेंगे', 'audio_ref': 's3://audio/n1.ogg',
        'original_transcript': 'Agle hafte bhugtan karenge', 'translated_text': 'Said will pay next week',
        'recording_intimated': True, 'reason_tag': 'will_pay_on_date',
    }).json()
    edited = c.post(f"/notes/{note['id']}/edit", headers=h_ag, json={'edited_text': 'Will pay INR 5000 next Tuesday', 'edit_reason': 'Clarified date'}).json()
    assert edited['audio_ref'] == 's3://audio/n1.ogg'
    assert edited['original_transcript'] == 'Agle hafte bhugtan karenge'
    assert len(edited['versions']) == 1 and edited['versions'][0]['version'] == 1
    assert c.get('/audit/verify-chain', headers=h_exec).json()['valid']
