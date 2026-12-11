from datetime import date,timedelta
import pytest
from app.domain.risk import SyntheticSignals,score,WEIGHTS
from app.services.cases import latest_day_end
from test_spine_api import api,pw_hash,login,upload,row,list_cases

D=date(2026,1,1)

def inputs(**changes):
    return SyntheticSignals(observed_on=D,**changes)

def calculate(s=None,**changes):
    args=dict(current_class='SMA-1',as_of=D,product_type='Personal loan',is_secured=False,guaranteed=False,missed_emis=1,signals=s,trend='stable')
    args.update(changes);return score(**args)


def test_weights_and_reason_sum():
    s=inputs(bureau_score=612,bureau_date=D,broken_promises=1,internal_rating='AA',external_rating='BB',enquiries_90d=5,recent_payment=False,recent_contact=False,bounces_90d=2,balance_emi_ratio=.5,missed_salary_months=1,post_salary_dip=True,borrower_statement='vague',income_stability='variable')
    r=calculate(s);assert sum(WEIGHTS.values())==100 and len(r['factors'])==11 and len(r['reasons'])==5
    assert r['score_hundredths']==sum(f['contribution_hundredths'] for f in r['factors'])
    assert r['score_hundredths']==7640 and r['score']==76 and r['tier']==1
    assert not r['provisional'] and not r['action_enabled']

@pytest.mark.parametrize('value,expected',[(300,95),(599,95),(600,75),(649,75),(650,55),(699,55),(700,30),(749,30),(750,10),(799,10),(800,0),(900,0)])
def test_bureau_boundaries(value,expected):
    r=calculate(inputs(bureau_score=value,bureau_date=D));assert next(f for f in r['factors'] if f['factor']=='bureau')['subscore']==expected


def test_stale_and_missing_inputs():
    s=inputs(bureau_score=900,bureau_date=D-timedelta(days=91));r=calculate(s)
    assert 'bureau' in r['missing_inputs'] and r['provisional']
    assert next(f for f in r['factors'] if f['factor']=='bureau')['subscore']==50


def test_hard_rules_independent_of_score():
    assert calculate(current_class='SMA-2')['tier']<=2
    assert calculate(current_class='Loss')['tier']==1
    assert calculate(current_class='Loss',status='Disputed')['suggested_channel']=='dispute_pause'
    assert calculate(inputs(borrower_statement='hardship'))['suggested_channel']=='hardship_review'
    assert calculate(status='Closed')['suggested_channel']=='no_recovery_action'


def test_signal_permissions_and_audit(api):
    c,_=api;h=login(c,'l2');upload(c,h,[row()]);cid=list_cases(c,h)[0]['id'];path=f'/cases/{cid}/risk';body={'observed_on':latest_day_end().isoformat(),'bureau_score':612,'bureau_date':latest_day_end().isoformat()}
    assert c.put(path+'/signals',headers=h,json={**body,'gender':'anything'}).status_code==422
    assert c.put(path+'/signals',headers=h,json={**body,'source':'bureau'}).status_code==422
    assert c.put(path+'/signals',headers=login(c,'l2p'),json=body).status_code==404
    assert c.put(path+'/signals',headers=h,json=body).status_code==200
    assert c.put(path+'/signals',headers=h,json=body).json()['status']=='unchanged'
    a=c.post(path+'/assess',headers=h).json();b=c.post(path+'/assess',headers=h).json();assert a['assessment_id']==b['assessment_id'] and b['unchanged']
    assert len(c.get(path+'/history',headers=h).json()['items'])==1
    assert c.post(f'/cases/{cid}/assign',headers=h,json={'agent_id':'agent'}).status_code==200
    agent=login(c,'agent');r=c.get(path,headers=agent).json();assert 'factors' not in r and r['score']==a['score']
    assert c.put(path+'/signals',headers=agent,json=body).status_code==403
    assert c.get(path,headers=login(c,'agent2')).status_code==404
    assert c.get('/audit/verify-chain',headers=login(c,'exec')).json()['valid']


def test_queue_scope_and_order(api):
    c,_=api;h=login(c,'l2');upload(c,h,[row('A',1),row('B',91),row('C',47)]);items=c.get('/risk/queue',headers=h).json()['items']
    assert len(items)==3 and items[0]['irac_class']=='Sub-standard' and items[0]['tier']==1
    assert c.get('/risk/queue',headers=login(c,'l2p')).json()['total']==0
    assert len(c.get('/risk/queue?limit=1',headers=h).json()['items'])==1
    assert c.get('/risk/queue').status_code==401
