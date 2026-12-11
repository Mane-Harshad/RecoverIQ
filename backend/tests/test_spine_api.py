from datetime import timedelta
from pathlib import Path
import pytest
from alembic import command
from alembic.config import Config
from fastapi.testclient import TestClient
from sqlalchemy import select,func
from sqlalchemy.orm import Session
from app.main import app
from app.db.session import make_engine
from app.db.models import Portfolio,Staff,RecoveryCase,CaseEvent,IracSnapshot
from app.services.auth import hasher
from app.services.cases import latest_day_end

PASSWORD='Test-only-strong-password'

@pytest.fixture(scope='module')
def pw_hash():return hasher.hash(PASSWORD)

@pytest.fixture
def api(api_database_url,monkeypatch,pw_hash):
    monkeypatch.setenv('DATABASE_URL',api_database_url)
    monkeypatch.setenv('RECOVERIQ_JWT_SECRET','test-only-secret-not-for-real-deployment-'*2)
    root=Path(__file__).resolve().parents[1];cfg=Config(str(root/'alembic.ini'));cfg.set_main_option('script_location',str(root/'migrations'))
    command.upgrade(cfg,'head');engine=make_engine()
    with Session(engine) as db:
        db.add_all([Portfolio(id='P1',lender_name='Synthetic 1',lender_type='bank'),Portfolio(id='P2',lender_name='Synthetic 2',lender_type='nbfc')]);db.commit()
        for id,role,p,r,b in [('l2','l2','P1','West','Mumbai'),('l2p','l2','P1','West','Pune'),('l1','l1','P1','West',None),('l1e','l1','P1','East',None),('exec','executive','P1',None,None),('agent','agent','P1','West','Mumbai'),('agent2','agent','P1','West','Mumbai'),('other','executive','P2',None,None)]:
            db.add(Staff(id=id,username=id,password_hash=pw_hash,role=role,portfolio_id=p,region=r,branch=b))
        db.commit()
    with TestClient(app) as c:yield c,engine
    engine.dispose()


def login(c,user):
    r=c.post('/auth/login',json={'username':user,'password':PASSWORD});assert r.status_code==200,r.text
    return {'Authorization':'Bearer '+r.json()['access_token']}


def row(account='ACCOUNT-1234',dpd=47):
    return {'account_no':account,'borrower_ref':'B1','product_type':'Personal loan','instalments':[{'sequence':1,'due_date':(latest_day_end()-timedelta(days=dpd-1)).isoformat(),'principal_due_paise':100000,'interest_due_paise':1000}]}


def upload(c,h,rows):
    r=c.post('/intake/upload',headers=h,json={'rows':rows});assert r.status_code==200,r.text;return r.json()


def list_cases(c,h):return c.get('/cases',headers=h).json()['items']


def test_auth_required(api):
    c,_=api;assert c.get('/cases').status_code==401
    assert c.post('/auth/login',json={'username':'l2','password':'wrong'}).status_code==401
    assert c.post('/auth/login',json={'username':'missing','password':'wrong'}).status_code==401


def test_logout_revocation(api):
    c,_=api;h=login(c,'l2');assert c.get('/auth/me',headers=h).json()['role']=='l2';assert c.post('/auth/logout',headers=h).status_code==200;assert c.get('/cases',headers=h).status_code==401


def test_duplicate_intake_and_snapshot(api):
    c,e=api;h=login(c,'l2');a=upload(c,h,[row()]);b=upload(c,h,[row()]);assert a['created']==1 and b['repeated']==1
    cases=list_cases(c,h);assert len(cases)==1 and cases[0]['irac']['current_class']=='SMA-1' and cases[0]['irac']['overdue_days']==47
    with Session(e) as db:assert db.scalar(select(func.count()).select_from(RecoveryCase))==1 and db.scalar(select(func.count()).select_from(IracSnapshot))==1


def test_invalid_rows_and_report_scope(api):
    c,_=api;h=login(c,'l2');bad=row('BAD');bad['instalments'][0]['principal_due_paise']=-1
    a=upload(c,h,[row(),bad,{'unexpected':'private'}]);assert a['created']==1 and a['rejected']==2
    path=f"/intake/{a['id']}/rejections";r=c.get(path,headers=h);assert r.status_code==200 and 'private' not in r.text and 'row,reason' in r.text
    assert c.get(path,headers=login(c,'l2p')).status_code==404


def test_scope_and_masking(api):
    c,_=api;h=login(c,'l2');upload(c,h,[row()]);case=list_cases(c,h)[0];cid=case['id'];assert case['account_no']=='ACCOUNT-1234'
    for user in ('l2p','l1e','agent','other'):
        auth=login(c,user);assert not list_cases(c,auth);assert c.get(f'/cases/{cid}',headers=auth).status_code==404
    for user in ('l1','exec'):
        auth=login(c,user);assert list_cases(c,auth)[0]['account_no']=='****1234'
    assert c.post('/intake/upload',headers=login(c,'exec'),json={'rows':[row()]}).status_code==403


def test_assignment_scopes(api):
    c,_=api;h=login(c,'l2');upload(c,h,[row()]);cid=list_cases(c,h)[0]['id'];path=f'/cases/{cid}/assign'
    agent=login(c,'agent');other=login(c,'agent2');assert c.post(path,headers=agent,json={'agent_id':'agent'}).status_code==403
    assert c.post(path,headers=h,json={'agent_id':'other'}).status_code==404
    assert c.post(path,headers=h,json={'agent_id':'agent'}).status_code==200;assert len(list_cases(c,agent))==1 and not list_cases(c,other)
    assert c.post(path,headers=h,json={'agent_id':'agent2'}).status_code==200;assert not list_cases(c,agent) and len(list_cases(c,other))==1


def test_conflicting_schedule_rejected_and_metadata_update(api):
    c,_=api;h=login(c,'l2');upload(c,h,[row()]);assert upload(c,h,[row(dpd=48)])['rejected']==1
    a=row();a['is_secured']=True;assert upload(c,h,[a])['updated']==1;assert list_cases(c,h)[0]['is_secured'] is True
    assert upload(c,login(c,'l2p'),[row()])['rejected']==1


def test_audit_tamper_and_tail(api):
    c,e=api;h=login(c,'l2');upload(c,h,[row()]);ex=login(c,'exec');path='/audit/verify-chain';assert c.get(path,headers=ex).json()['valid'] is True;assert c.get(path,headers=h).status_code==403
    with Session(e) as db:
        last=db.scalar(select(CaseEvent).order_by(CaseEvent.sequence.desc()).limit(1));last.payload_json='{} changed';db.commit()
    assert c.get(path,headers=ex).json()['valid'] is False


def test_audit_tail_deletion(api):
    c,e=api;ex=login(c,'exec');assert c.get('/audit/verify-chain',headers=ex).json()['valid']
    with Session(e) as db:
        db.delete(db.scalar(select(CaseEvent).order_by(CaseEvent.sequence.desc()).limit(1)));db.commit()
    assert not c.get('/audit/verify-chain',headers=ex).json()['valid']


def test_day_end_idempotent(api):
    c,_=api;h=login(c,'l2');upload(c,h,[row()]);cid=list_cases(c,h)[0]['id'];ex=login(c,'exec');assert c.post('/jobs/day-end/run',headers=ex).status_code==200;assert c.post('/jobs/day-end/run',headers=ex).status_code==200;assert len(c.get(f'/cases/{cid}/irac-history',headers=h).json()['items'])==1


# Phase 1C: CSV and case spine contracts (also exercised by the opt-in PostgreSQL fixture).
import csv
import io
import json


def csv_body(rows):
    stream=io.StringIO(); fields=['account_no','borrower_ref','product_type','instalments','is_secured','guarantee_flag','city','state','pin_code','language']
    writer=csv.DictWriter(stream,fieldnames=fields);writer.writeheader()
    for item in rows:
        data=dict(item);data['instalments']=json.dumps(data['instalments']) if not isinstance(data['instalments'],str) else data['instalments']
        writer.writerow(data)
    return stream.getvalue().encode('utf-8-sig')


def csv_upload(c,h,rows):
    response=c.post('/intake/upload/csv',headers={**h,'Content-Type':'text/csv'},content=csv_body(rows));assert response.status_code==200,response.text;return response.json()


def profile_row(account='CSV-0001'):
    return {**row(account), 'city':'Mumbai','state':'Maharashtra','pin_code':'400001','language':'Marathi'}


def test_csv_repeat_and_profile_masking(api):
    c,_=api;h=login(c,'l2');data=profile_row();assert csv_upload(c,h,[data])['created']==1;assert csv_upload(c,h,[data])['repeated']==1
    case=list_cases(c,h)[0];assert case['profile']=={'city':'Mumbai','state':'Maharashtra','pin_code':'400001','language':'Marathi'}
    assert list_cases(c,login(c,'l1'))[0]['profile']=={'city':'Mumbai','pin_code':'400001'}
    assert list_cases(c,login(c,'exec'))[0]['profile']=={'city':'Mumbai'}
    assert list_cases(c,login(c,'l2p'))==[]
    assert c.post(f"/cases/{case['id']}/assign",headers=h,json={'agent_id':'agent'}).status_code==200
    assert list_cases(c,login(c,'agent'))[0]['profile']['language']=='Marathi'


def test_csv_rejections_and_partial_success(api):
    c,_=api;h=login(c,'l2');bad_pin={**profile_row('BAD-PIN'),'pin_code':'012345'};bad_json={**row('BAD-JSON'),'instalments':'PRIVATE-MALFORMED'};bad_amount=row('BAD-AMOUNT');bad_amount['instalments'][0]['principal_due_paise']=-1
    result=csv_upload(c,h,[profile_row(),bad_pin,bad_json,bad_amount]);assert (result['created'],result['rejected'])==(1,3)
    report=c.get(f"/intake/{result['id']}/rejections",headers=h);assert report.status_code==200 and 'pin_code' in report.text and 'PRIVATE-MALFORMED' not in report.text
    parsed=list(csv.DictReader(io.StringIO(report.text)));assert [r['row'] for r in parsed]==['2','3','4']
    assert c.get(f"/intake/{result['id']}/rejections",headers=login(c,'l2p')).status_code==404


def test_csv_role_and_request_limits(api):
    c,_=api;path='/intake/upload/csv';content=csv_body([profile_row()]);assert c.post(path,content=content,headers={'Content-Type':'text/csv'}).status_code==401
    assert c.post(path,content=content,headers={**login(c,'exec'),'Content-Type':'text/csv'}).status_code==403
    h=login(c,'l2');assert c.post(path,content=content,headers=h).status_code==415
    h['Content-Type']='text/csv';assert c.post(path,content=b'a'*(1024*1024+1),headers=h).status_code==413
    assert c.post(path,content=csv_body([row()]*201),headers=h).status_code==413
    assert c.post(path,content=b'account_no,account_no\nA,B',headers=h).status_code==422
    assert c.post(path,content=b'\xff',headers=h).status_code==422
    assert c.post(path,content=b'account_no,borrower_ref,product_type,instalments\nA,B,loan,"[',headers=h).status_code==422
    assert not list_cases(c,h)


def test_csv_json_metadata_update_and_preserve(api):
    c,_=api;h=login(c,'l2');original={**profile_row(),'is_secured':True};csv_upload(c,h,[original]);changed={**profile_row(),'language':'Hindi'}
    assert csv_upload(c,h,[changed])['updated']==1
    assert upload(c,h,[row('CSV-0001')])['repeated']==1
    case=list_cases(c,h)[0];assert case['is_secured'] and case['profile']['language']=='Hindi'
    assert csv_upload(c,login(c,'l2p'),[changed])['rejected']==1
    assert c.get('/audit/verify-chain',headers=login(c,'exec')).json()['valid']


def test_story_uses_snapshot_and_masked_account(api):
    c,_=api;h=login(c,'l2');upload(c,h,[row()]);cid=list_cases(c,h)[0]['id'];path=f'/cases/{cid}/story'
    s=c.get(path,headers=h).json();assert 'ACCOUNT-1234' in s['story'] and '47 days overdue (SMA-1)' in s['story'] and 'INR 1,010.00' in s['story']
    masked=c.get(path,headers=login(c,'exec')).json()['story'];assert '****1234' in masked and 'ACCOUNT-1234' not in masked
    assert c.get(path,headers=login(c,'l2p')).status_code==404


def test_case_replay_cursor_and_permission(api):
    c,_=api;h=login(c,'l2');upload(c,h,[row()]);cid=list_cases(c,h)[0]['id'];path=f'/cases/{cid}/replay';c.post(f'/cases/{cid}/assign',headers=h,json={'agent_id':'agent'})
    first=c.get(path+'?limit=1',headers=h).json();assert len(first['items'])==1 and first['next_after_sequence'] is not None
    second=c.get(path+f"?after_sequence={first['next_after_sequence']}",headers=h).json();assert len(second['items'])==2 and second['next_after_sequence'] is None
    assert first['items'][0]['sequence']<second['items'][0]['sequence']
    assert c.get(path,headers=login(c,'exec')).status_code==200
    assert c.get(path,headers=login(c,'agent')).status_code==403
    assert c.get(path,headers=login(c,'l2p')).status_code==404
    assert c.get(path,headers=login(c,'other')).status_code==404
