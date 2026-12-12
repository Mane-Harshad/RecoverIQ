from datetime import date,timedelta
from pathlib import Path
import json
import pytest
from sqlalchemy.orm import Session
from sqlalchemy import select
from alembic import command
from alembic.config import Config
from app.db.models import CreditObservation, RiskSignal, CaseEvent
from app.domain.credit import CreditImport, adapter_for, bureau_band
from app.services.cases import latest_day_end
from test_spine_api import api, pw_hash, login, upload, row, list_cases


def payload(day=None):
    day=day or latest_day_end()
    days=[day-timedelta(days=89-i) for i in range(90)]
    records=[{'day':d.isoformat(),'closing_balance_paise':202000,'salary_credit':False} for d in days]
    records[5]['salary_credit']=True
    records[6]['closing_balance_paise']=100
    records[20]['cheque_returns']=1
    records[30]['nach_returns']=2
    records[40]['other_emi_debits']=2
    return {'signals':{'observed_on':day.isoformat(),'bureau_score':612,'bureau_date':day.isoformat(),'internal_rating':'BB','external_rating':'A'},'enquiry_dates':[(day-timedelta(days=n)).isoformat() for n in (0,1,2,3,89,90)],'statement':records,'salary_expected':True}


def setup(api):
    c,e=api;h=login(c,'l2');upload(c,h,[row()]);cid=list_cases(c,h)[0]['id'];return c,e,h,cid,f'/cases/{cid}/credit'


def test_statement_derivation():
    s,m=adapter_for('synthetic').derive(CreditImport.model_validate(payload(date(2026,6,30))),101000)
    assert s.enquiries_90d==5 and s.bounces_90d==3 and s.post_salary_dip is True
    assert s.missed_salary_months==2 and 1<s.balance_emi_ratio<2
    summary=m['statement_summary'];assert summary['other_emi_debits_90d']==2 and summary['full_calendar_months']==2
    assert summary['cheque_returns_90d']==1 and summary['nach_returns_90d']==2


def test_salary_unknown_and_truncated_window():
    p=payload();p['salary_expected']=False
    for r in p['statement']:r['salary_credit']=False
    p['statement'][-1]['salary_credit']=True
    s,_=adapter_for('synthetic').derive(CreditImport.model_validate(p),101000)
    assert s.missed_salary_months is None and s.post_salary_dip is None


@pytest.mark.parametrize('value,expected',[(300,'300–599'),(599,'300–599'),(600,'600–649'),(699,'650–699'),(700,'700–749'),(799,'750–799'),(800,'800–900'),(900,'800–900')])
def test_bureau_bands(value,expected):assert bureau_band(value)==expected


def test_import_risk_integration_and_repeat(api):
    c,e,h,cid,path=setup(api);p=payload()
    assert c.get(path,headers=h).json()['status']=='missing'
    r=c.put(path+'/import',headers=h,json=p);assert r.status_code==200,r.text
    assert c.put(path+'/import',headers=h,json=p).json()['status']=='unchanged'
    view=c.get(path,headers=h);assert view.headers['cache-control']=='no-store'
    v=view.json();assert v['bureau']['score']==612 and v['enquiries_90d']==5 and v['statement_summary']['bounces_90d']==3
    assert v['statement_summary']['emi_paise']==101000 and len(v['alerts'])>=3
    risk=c.get(f'/cases/{cid}/risk',headers=h).json();f={x['factor']:x for x in risk['factors']};assert f['enquiries']['subscore']==100 and f['bureau']['subscore']==75 and f['statement']['subscore']==100
    with Session(e) as db:
        obs=db.get(CreditObservation,cid);assert 'closing_balance_paise' not in obs.metadata_json and 'enquiry_dates' not in obs.metadata_json
        events=db.scalars(select(CaseEvent).where(CaseEvent.event_type=='credit.synthetic_imported')).all();assert len(events)==1 and '612' not in events[0].payload_json
    assert c.get('/audit/verify-chain',headers=login(c,'exec')).json()['valid']


def test_scoping_and_role_masking(api):
    c,e,h,cid,path=setup(api);p=payload();assert c.put(path+'/import',headers=h,json=p).status_code==200
    assert c.get(path,headers=login(c,'l2p')).status_code==404
    assert c.get(path,headers=login(c,'other')).status_code==404
    assert c.get(path).status_code==401
    assert c.post(f'/cases/{cid}/assign',headers=h,json={'agent_id':'agent'}).status_code==200
    agent=login(c,'agent');v=c.get(path,headers=agent).json();assert v['bureau']['band']=='600–649' and 'score' not in v['bureau'] and 'statement_summary' not in v and 'ratings' not in v and 'enquiries_90d' not in v
    assert c.put(path+'/import',headers=agent,json=p).status_code==403
    assert c.get(path,headers=login(c,'agent2')).status_code==404


def test_invalid_and_external_inputs(api):
    c,e,h,cid,path=setup(api);p=payload()
    assert c.put(path+'/import',headers=h,json={**p,'source':'bureau_api'}).status_code==501
    assert c.put(path+'/import',headers=h,json={**p,'source':'account_aggregator'}).status_code==501
    for body in [{**p,'statement':p['statement'][:-1]}, {**p,'statement':p['statement'][:-1]+[p['statement'][0]]}, {**p,'signals':{**p['signals'],'enquiries_90d':5}}, {**p,'enquiry_dates':[str(latest_day_end()+timedelta(days=1))]}, {**p,'signals':{**p['signals'],'borrower_name':'PRIVATE-TEST'}}]:
        r=c.put(path+'/import',headers=h,json=body);assert r.status_code==422 and 'PRIVATE-TEST' not in r.text
    assert c.put(path+'/import',headers=h,content='x'*131073).status_code==413
    assert c.get(path,headers=h).json()['status']=='missing'


def test_freshness_and_manual_replacement(api):
    c,e,h,cid,path=setup(api);day=latest_day_end();p={'signals':{'observed_on':str(day),'bureau_score':612,'bureau_date':str(day-timedelta(days=91))},'enquiry_dates':[]}
    assert c.put(path+'/import',headers=h,json=p).status_code==200
    v=c.get(path,headers=h).json();assert v['bureau']['status']=='stale' and v['bureau']['band'] is None
    old={'signals':{'observed_on':str(day-timedelta(days=1))}}
    assert c.put(path+'/import',headers=h,json=old).status_code==409
    assert c.put(f'/cases/{cid}/risk/signals',headers=h,json={'observed_on':str(day),'bureau_score':750,'bureau_date':str(day)}).status_code==200
    v=c.get(path,headers=h).json();assert v['provenance']=='manual_or_legacy' and v['bureau']['band']=='750–799'
    with Session(e) as db:assert db.get(CreditObservation,cid) is None


def test_explicit_no_history_and_stale_observation(api):
    c,e,h,cid,path=setup(api);day=latest_day_end();p={'signals':{'observed_on':str(day-timedelta(days=91))},'bureau_no_history':True}
    assert c.put(path+'/import',headers=h,json=p).status_code==200
    assert c.get(path,headers=h).json()['status']=='stale'
    p['signals']['observed_on']=str(day);assert c.put(path+'/import',headers=h,json=p).status_code==200
    assert c.get(path,headers=h).json()['bureau']['status']=='no_history'
    assert c.get(f'/cases/{cid}/risk',headers=h).json()['provisional']


def test_upgrade_preserves_2a_signals(api):
    c,e,h,cid,path=setup(api);body={'observed_on':str(latest_day_end()),'bureau_score':612,'bureau_date':str(latest_day_end())}
    assert c.put(f'/cases/{cid}/risk/signals',headers=h,json=body).status_code==200
    cfg=Config(str(Path(__file__).resolve().parents[1]/'alembic.ini'));cfg.set_main_option('script_location',str(Path(__file__).resolve().parents[1]/'migrations'))
    command.downgrade(cfg,'0006');command.upgrade(cfg,'head')
    with Session(e) as db:assert json.loads(db.get(RiskSignal,cid).inputs_json)['bureau_score']==612
    assert c.get(path,headers=h).json()['provenance']=='manual_or_legacy'
