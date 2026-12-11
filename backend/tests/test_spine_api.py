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
def api(tmp_path,monkeypatch,pw_hash):
    monkeypatch.setenv('DATABASE_URL',f'sqlite:///{tmp_path / "db.sqlite"}')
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
