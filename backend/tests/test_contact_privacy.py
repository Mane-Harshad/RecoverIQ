"""API behavior against the same isolated DB fixture as the spine tests."""
import base64
import json
from datetime import datetime, timedelta, timezone
import pytest
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import CaseContact, ContactPreference, ConsentRecord, CaseEvent
from app.services.privacy import encrypt, decrypt
from fastapi import HTTPException
from test_spine_api import api, pw_hash, login, row, upload, list_cases


@pytest.fixture
def key(monkeypatch):
    monkeypatch.setenv('RECOVERIQ_CONTACT_KEY', base64.urlsafe_b64encode(b'k'*32).decode())


@pytest.fixture
def context(api, key):
    c,e = api
    h = login(c,'l2')
    r = row();r['profile']={'city':'Mumbai','state':'Maharashtra','pin_code':'400001','language':'English'}
    upload(c,h,[r]);cid=list_cases(c,h)[0]['id']
    assert c.post(f'/cases/{cid}/assign',headers=h,json={'agent_id':'agent'}).status_code==200
    return c,e,h,f'/cases/{cid}',cid


CONTACT={'name':'Synthetic Test','phone':'+919000000001','address':'Synthetic Example Road'}
PREF={'language':'Marathi','window_start':'10:00','window_end':'12:00','preferred_place':'Synthetic meeting place','blocked_channels':['call','sms']}


def test_contact_encrypted_and_masked(context):
    c,e,h,path,cid=context
    assert c.put(path+'/contact',headers=h,json=CONTACT).status_code==200
    for user in ('l2','agent'):
        r=c.get(path+'/contact',headers=login(c,user));assert r.json()['contact']==CONTACT and r.headers['cache-control']=='no-store'
    for user in ('exec','l1'):
        data=c.get(path+'/contact',headers=login(c,user)).json()['contact']
        assert data['name']=='S. T.' and data['phone']=='****0001' and 'address' not in data
        assert ('pin_code' in data)==(user=='l1')
    with Session(e) as db:
        obj=db.get(CaseContact,cid)
        assert all(getattr(obj,k+'_cipher').startswith('v1:') and v not in getattr(obj,k+'_cipher') for k,v in CONTACT.items())
        all_payloads=' '.join(db.scalars(select(CaseEvent.payload_json)))
        assert all(v not in all_payloads for v in CONTACT.values())


def test_contact_scope_and_permissions(context):
    c,e,h,path,cid=context
    for user in ('agent2','l2p','l1e','other'):
        assert c.get(path+'/contact',headers=login(c,user)).status_code==404
    for user in ('agent','l1','exec'):
        assert c.put(path+'/contact',headers=login(c,user),json=CONTACT).status_code==403
    assert c.get(path+'/contact').status_code==401


def test_invalid_contact_no_echo(context):
    c,e,h,path,cid=context
    r=c.put(path+'/contact',headers=h,json={**CONTACT,'phone':'secret-invalid-number'})
    assert r.status_code==422 and 'secret-invalid-number' not in r.text
    assert c.put(path+'/contact',headers=h,content='x'*9000).status_code==413


def test_cipher_context_tamper_wrong_key(key,monkeypatch):
    value=encrypt('case1','phone','private')
    assert decrypt('case1','phone',value)=='private'
    for case,field,cipher in [('case2','phone',value),('case1','address',value),('case1','phone',value[:10]+'XXXX'+value[14:])]:
        with pytest.raises(HTTPException) as error:decrypt(case,field,cipher)
        assert error.value.status_code==503
    monkeypatch.setenv('RECOVERIQ_CONTACT_KEY',base64.urlsafe_b64encode(b'j'*32).decode())
    with pytest.raises(HTTPException):decrypt('case1','phone',value)


def test_missing_key_fails_closed(context,monkeypatch):
    c,e,h,path,cid=context
    monkeypatch.setenv('RECOVERIQ_CONTACT_KEY','')
    assert c.put(path+'/contact',headers=h,json=CONTACT).status_code==503
    with Session(e) as db:assert db.get(CaseContact,cid) is None


def test_preferences_shared_and_encrypted(context):
    c,e,h,path,cid=context
    agent=login(c,'agent')
    assert c.put(path+'/preferences',headers=agent,json=PREF).status_code==200
    data=c.get(path+'/preferences',headers=h).json()['preferences']
    assert all(data[k]==v for k,v in PREF.items())
    assert c.get(path+'/preferences',headers=login(c,'agent2')).status_code==404
    assert c.get(path+'/preferences',headers=login(c,'exec')).status_code==403
    with Session(e) as db:
        assert PREF['preferred_place'] not in db.get(ContactPreference,cid).place_cipher
        assert PREF['preferred_place'] not in ' '.join(db.scalars(select(CaseEvent.payload_json)))


def test_preference_validation(context):
    c,e,h,path,cid=context
    for invalid in ({**PREF,'window_end':'09:00'},{**PREF,'blocked_channels':['sms','sms']},{**PREF,'window_end':None}):
        assert c.put(path+'/preferences',headers=h,json=invalid).status_code==422


def test_consent_grant_revoke_and_expiry(context):
    c,e,h,path,cid=context
    future=(datetime.now(timezone.utc)+timedelta(days=1)).isoformat()
    grant={'purpose':'sms','granted':True,'expires_at':future}
    assert c.post(path+'/consents',headers=h,json=grant).status_code==201
    assert c.get(path+'/consents',headers=h).json()['current']['sms']['active']
    assert c.post(path+'/consents',headers=h,json={'purpose':'sms','granted':False}).status_code==201
    result=c.get(path+'/consents',headers=h).json();assert result['history_count']==2 and not result['current']['sms']['active']
    assert c.post(path+'/consents',headers=h,json={**grant,'expires_at':'2000-01-01T00:00:00Z'}).status_code==422
    assert c.post(path+'/consents',headers=h,json=grant).status_code==201
    with Session(e) as db:
        latest=db.scalar(select(ConsentRecord).where(ConsentRecord.case_id==cid).order_by(ConsentRecord.event_sequence.desc()).limit(1));latest.expires_at='2000-01-01T00:00:00+00:00';db.commit()
    assert not c.get(path+'/consents',headers=h).json()['current']['sms']['active']


def test_local_contact_key_setup(context,monkeypatch,tmp_path):
    from app import configure_contact_key, config
    from dotenv import dotenv_values
    c,e,h,path,cid=context
    target=tmp_path/'.env';target.write_text('DATABASE_URL='+e.url.render_as_string(hide_password=False)+'\n')
    monkeypatch.setattr(configure_contact_key,'BACKEND_ROOT',tmp_path)
    monkeypatch.setattr(config,'BACKEND_ROOT',tmp_path)
    monkeypatch.delenv('RECOVERIQ_CONTACT_KEY')
    configure_contact_key.main()
    first=target.read_text();value=dotenv_values(target)['RECOVERIQ_CONTACT_KEY']
    assert len(base64.urlsafe_b64decode(value))==32
    configure_contact_key.main();assert target.read_text()==first
    assert c.put(path+'/contact',headers=h,json=CONTACT).status_code==200
    assert c.get(path+'/contact',headers=h).json()['contact']==CONTACT
    monkeypatch.delenv('RECOVERIQ_CONTACT_KEY',raising=False)
    target.write_text('DATABASE_URL='+e.url.render_as_string(hide_password=False)+'\n')
    with pytest.raises(SystemExit,match='Restore the original key'):configure_contact_key.main()
    assert 'RECOVERIQ_CONTACT_KEY' not in target.read_text()
