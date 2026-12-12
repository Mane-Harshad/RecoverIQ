import json
from pathlib import Path
from alembic import command
from alembic.config import Config
from sqlalchemy import select,func
from sqlalchemy.orm import Session
from app.db.models import RiskAssessment,RiskOverride,RiskSignal,CaseEvent,RecoveryCase
from app.services.cases import latest_day_end
from test_spine_api import api,pw_hash,login,upload,row,list_cases


def setup(api,dpd=47):
    c,e=api;h=login(c,'l2');upload(c,h,[row(dpd=dpd)]);cid=list_cases(c,h)[0]['id']
    return c,e,h,cid,f'/cases/{cid}/risk'


def body(view,**kw):
    return dict(baseline_token=view['baseline_token'],expected_override_id=view['latest_override_id'],reason='Synthetic manager review',**kw)


def test_preview_is_read_only(api):
    c,e,h,cid,path=setup(api)
    day=str(latest_day_end());assert c.put(path+'/signals',headers=h,json={'observed_on':day,'bureau_date':day,'bureau_score':612}).status_code==200
    original=c.get(path,headers=h).json()
    with Session(e) as db:
        before=db.scalar(select(func.count()).select_from(CaseEvent));signals=db.get(RiskSignal,cid).inputs_json
    r=c.post(path+'/what-if',headers=h,json={'factor':'bureau','bureau_score':750});assert r.status_code==200,r.text
    p=r.json();assert p['delta_hundredths']==-780 and p['hypothetical_score_hundredths']==original['score_hundredths']-780
    assert p['preview'] and not p['persisted'] and not p['action_enabled']
    assert c.get(path,headers=h).json()==original
    with Session(e) as db:
        assert db.scalar(select(func.count()).select_from(CaseEvent))==before
        assert db.scalar(select(func.count()).select_from(RiskAssessment))==0
        assert db.scalar(select(func.count()).select_from(RiskOverride))==0
        assert db.get(RiskSignal,cid).inputs_json==signals


def test_preview_validation_and_roles(api):
    c,e,h,cid,path=setup(api)
    for p in [{'factor':'bureau','bureau_score':901},{'factor':'bureau','subscore':30,'bureau_score':750},{'factor':'income','bureau_score':750},{'factor':'unknown','subscore':30},{'factor':'income','subscore':True}]:
        assert c.post(path+'/what-if',headers=h,json=p).status_code==422
    p={'factor':'income','subscore':10}
    assert c.post(path+'/what-if',headers=login(c,'l1'),json=p).status_code==403
    assert c.post(path+'/what-if',headers=login(c,'l2p'),json=p).status_code==404
    assert c.post(path+'/what-if',json=p).status_code==401
    assert c.post(path+'/what-if',headers=h,json=p).status_code==200


def test_override_lifecycle_and_original_retained(api):
    c,e,h,cid,path=setup(api)
    old=c.post(path+'/assess',headers=h).json();req=body(old,score=95)
    r=c.post(path+'/override',headers=h,json=req);assert r.status_code==200,r.text
    v=r.json();assert v['score']==old['score'] and v['effective_score']==95 and v['effective_tier']==1 and v['override_status']=='active'
    assert v['override']['assessment_id']==old['assessment_id']
    assert c.post(path+'/override',headers=h,json=req).status_code==409
    assert c.get(path+'/history',headers=h).json()['items'][0]['score']==old['score']
    # L1 can replace, using the current optimistic decision identifier.
    h1=login(c,'l1');r=c.post(path+'/override',headers=h1,json=body(v,tier=3));assert r.status_code==200,r.text
    v=r.json();assert v['effective_score']==old['score'] and v['effective_tier']==3
    r=c.post(path+'/override',headers=h,json=body(v,action='clear'));assert r.status_code==200,r.text
    v=r.json();assert v['override_status']=='cleared' and v['effective_score']==old['score'] and v['effective_tier']==old['tier']
    assert [x['action'] for x in c.get(path+'/overrides',headers=h).json()['items']]==['clear','set','set']
    with Session(e) as db:
        assert db.scalar(select(func.count()).select_from(RiskAssessment))==1
        assert db.scalar(select(func.count()).select_from(RiskOverride))==3
        for ev in db.scalars(select(CaseEvent).where(CaseEvent.event_type.like('risk.override_%'))):
            assert 'Synthetic manager review' not in ev.payload_json and 'reason_digest' in json.loads(ev.payload_json)
    assert c.get('/audit/verify-chain',headers=login(c,'exec')).json()['valid']


def test_reason_and_scope_enforced(api):
    c,e,h,cid,path=setup(api);v=c.get(path,headers=h).json();p=body(v,score=80)
    for reason in ['', '   ', 'line\nbreak', 'x'*501]:
        assert c.post(path+'/override',headers=h,json={**p,'reason':reason}).status_code==422
    missing=dict(p);del missing['reason'];assert c.post(path+'/override',headers=h,json=missing).status_code==422
    assert c.post(path+'/override',headers=login(c,'l2p'),json=p).status_code==404
    assert c.post(path+'/override',headers=login(c,'exec'),json=p).status_code==403
    assert c.post(path+'/override',headers=login(c,'agent'),json=p).status_code==403
    assert c.post(path+'/override',headers=h,json={**p,'score':101}).status_code==422
    assert c.get(path+'/overrides',headers=h).json()['items']==[]


def test_hard_rules_unchanged(api):
    c,e,h,cid,path=setup(api,91);v=c.get(path,headers=h).json()
    assert c.post(path+'/override',headers=h,json=body(v,tier=3)).status_code==422
    r=c.post(path+'/override',headers=h,json=body(v,score=0));assert r.status_code==200,r.text
    assert r.json()['effective_tier']==1 and r.json()['effective_suggested_channel']=='human_review'
    sim=c.post(path+'/what-if',headers=h,json={'factor':'overdue','subscore':0}).json()
    assert sim['hypothetical_tier']==1 and sim['suggested_channel']=='human_review'
    with Session(e) as db:db.get(RecoveryCase,cid).status='Disputed';db.commit()
    v=c.get(path,headers=h).json();assert v['override_status']=='stale' and v['suggested_channel']=='dispute_pause'
    r=c.post(path+'/override',headers=h,json=body(v,score=90));assert r.status_code==200 and r.json()['effective_suggested_channel']=='dispute_pause'
    assert c.get('/risk/queue',headers=h).json()['total']==0


def test_hardship_and_closed(api):
    c,e,h,cid,path=setup(api);day=str(latest_day_end())
    assert c.put(path+'/signals',headers=h,json={'observed_on':day,'borrower_statement':'hardship'}).status_code==200
    v=c.get(path,headers=h).json();r=c.post(path+'/override',headers=h,json=body(v,tier=1));assert r.status_code==200 and r.json()['effective_suggested_channel']=='hardship_review'
    with Session(e) as db:db.get(RecoveryCase,cid).status='Closed';db.commit()
    v=c.get(path,headers=h).json();assert v['effective_suggested_channel']=='no_recovery_action' and v['override_status']=='stale'
    assert c.post(path+'/override',headers=h,json=body(v,tier=1)).status_code==409


def test_changed_signals_invalidate_override_even_same_band(api):
    c,e,h,cid,path=setup(api);day=str(latest_day_end());signal={'observed_on':day,'bureau_date':day,'bureau_score':612}
    assert c.put(path+'/signals',headers=h,json=signal).status_code==200
    v=c.get(path,headers=h).json();r=c.post(path+'/override',headers=h,json=body(v,score=100));assert r.status_code==200
    old=r.json();assert c.put(path+'/signals',headers=h,json={**signal,'bureau_score':613}).status_code==200
    new=c.get(path,headers=h).json();assert old['score']==new['score'] and new['override_status']=='stale' and new['effective_score']==new['score']
    assert c.post(path+'/override',headers=h,json=body(old,score=99)).status_code==409


def test_queue_effective_order_and_masking(api):
    c,e,h,cid,path=setup(api,5);upload(c,h,[row('SECOND',47)])
    v=c.get(path,headers=h).json();r=c.post(path+'/override',headers=h,json=body(v,score=100,tier=1));assert r.status_code==200
    items=c.get('/risk/queue',headers=h).json()['items'];assert items[0]['case_id']==cid and items[0]['effective_score']==100
    assert c.post(f'/cases/{cid}/assign',headers=h,json={'agent_id':'agent'}).status_code==200
    agent=login(c,'agent');v=c.get(path,headers=agent).json();assert v['effective_score']==100 and 'reason' not in v['override'] and 'baseline_token' not in v and 'factors' not in v
    assert 'reason' not in c.get(path+'/overrides',headers=agent).json()['items'][0]
    assert c.get(path+'/overrides',headers=login(c,'agent2')).status_code==404


def test_migration_0007_preserves_assessment(api):
    c,e,h,cid,path=setup(api);old=c.post(path+'/assess',headers=h).json()
    cfg=Config(str(Path(__file__).resolve().parents[1]/'alembic.ini'));cfg.set_main_option('script_location',str(Path(__file__).resolve().parents[1]/'migrations'))
    command.downgrade(cfg,'0007');command.upgrade(cfg,'head')
    with Session(e) as db:assert json.loads(db.get(RiskAssessment,old['assessment_id']).result_json)['score']==old['score']
    assert c.get(path,headers=h).json()['override_status']=='none'


def test_sma2_floor_and_provisional_preview(api):
    c,e,h,cid,path=setup(api,70);v=c.get(path,headers=h).json()
    assert v['irac_class']=='SMA-2' and v['provisional']
    assert c.post(path+'/override',headers=h,json=body(v,tier=3)).status_code==422
    r=c.post(path+'/override',headers=h,json=body(v,score=0));assert r.status_code==200
    assert r.json()['effective_tier']==2 and r.json()['effective_suggested_channel']=='human_review_and_visit'
    p=c.post(path+'/what-if',headers=h,json={'factor':'bureau','bureau_score':900}).json()
    assert p['hypothetical_tier']<=2 and p['provisional'] and 'bureau' in p['missing_inputs']
