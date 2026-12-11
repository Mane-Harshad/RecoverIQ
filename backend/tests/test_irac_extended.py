from datetime import date,timedelta
from sqlalchemy import select,func
from sqlalchemy.orm import Session
from app.domain.irac import InstalmentBalance
from app.domain.irac_extended import classify_extended,estimate_provision,add_months
from app.db.models import IracSnapshot,DayEndRun,CaseEvent,LoanAccount,Portfolio
from test_spine_api import api,pw_hash,login,row,upload,list_cases
import pytest


def aged(day, lender='bank', layer=None, **kw):
    return classify_extended([InstalmentBalance(date(2020,1,1),1000,100)],day,lender_type=lender,layer=layer,previous_class='Sub-standard',npa_since=date(2022,1,1),**kw)[1]

@pytest.mark.parametrize('day,lender,layer,expected',[
    (date(2023,1,1),'bank',None,'Sub-standard'),
    (date(2023,1,2),'bank',None,'Doubtful D1'),
    (date(2024,1,2),'bank',None,'Doubtful D1'),
    (date(2024,1,3),'bank',None,'Doubtful D2'),
    (date(2026,1,2),'bank',None,'Doubtful D2'),
    (date(2026,1,3),'bank',None,'Doubtful D3'),
    (date(2023,7,1),'nbfc','BL','Sub-standard'),
    (date(2023,7,2),'nbfc','BL','Doubtful D1'),
    (date(2023,1,2),'nbfc','ML','Doubtful D1'),
    (date(2023,1,2),'nbfc','UL','Doubtful D1'),
])
def test_calendar_ageing(day,lender,layer,expected):assert aged(day,lender,layer).current_class==expected


def test_unknown_layer_and_leap_year():
    a=aged(date(2026,1,1),'nbfc');assert a.age_basis=='layer_unconfirmed' and a.current_class=='Sub-standard'
    assert add_months(date(2024,2,29),12)==date(2025,2,28)


def test_doubtful_partial_and_full_cure():
    day=date(2026,12,1)
    _,a=classify_extended([InstalmentBalance(day,100,50,100,0)],day,lender_type='bank',previous_class='Doubtful D3',npa_since=date(2020,1,1));assert a.current_class=='Doubtful D3'
    _,a=classify_extended([InstalmentBalance(day,100,50,100,50)],day,lender_type='bank',previous_class='Doubtful D3',npa_since=date(2020,1,1));assert a.current_class=='Standard' and a.npa_since is None


def test_loss_not_from_age_and_sticky():
    assert aged(date(2026,1,3)).current_class=='Doubtful D3'
    assert aged(date(2026,1,3),loss_identified=True).current_class=='Loss'
    _,a=classify_extended([],date(2026,1,3),lender_type='bank',previous_class='Loss');assert a.current_class=='Loss'


def test_provision_math_and_invalid_inputs():
    assert estimate_provision('Doubtful D1',100000,40000,2500,10000)==70000
    assert estimate_provision('Sub-standard',101,0,0,2500)==25
    assert estimate_provision('Loss',100000,0,10000,10000)==100000
    for args in [('Loss',1000,0,0,10000),('Standard',100,101,40,40),('Standard',100,0,-1,40),('Standard',100,0,40,10001)]:
        with pytest.raises(ValueError):estimate_provision(*args)


def setup_case(api,secured=False,dpd=105):
    c,e=api;h=login(c,'l2');data=row(dpd=dpd);data['is_secured']=secured;data['guarantee_flag']=True
    assert upload(c,h,[data])['created']==1
    case=list_cases(c,h)[0];return c,e,h,login(c,'exec'),case['id'],date.fromisoformat(case['irac']['as_of_date'])


def future_clock(monkeypatch,day):
    import app.services.day_end as worker
    import app.irac_routes as routes
    monkeypatch.setattr(worker,'latest_day_end',lambda:day)
    monkeypatch.setattr(routes,'latest_day_end',lambda:day)


def financial(day,**kw):
    return dict(as_of_date=day.isoformat(),exposure_paise=100000,eligible_security_paise=0,secured_rate_bps=1500,unsecured_rate_bps=2500,rate_class='Sub-standard',source_ref='DEMO-STATEMENT-1',**kw)


def test_dated_financial_input_and_job(api,monkeypatch):
    c,e,h,ex,cid,day=setup_case(api,secured=True);path=f'/cases/{cid}/irac-financial-input';next_day=day+timedelta(days=1)
    body=financial(next_day);body['eligible_security_paise']=40000
    assert c.put(path,headers=h,json=body).status_code==403
    assert c.put(path,headers=login(c,'other'),json=body).status_code==404
    assert c.put(path,headers=ex,json=financial(day)).status_code==409
    assert c.put(path,headers=ex,json=body).status_code==200
    assert c.put(path,headers=ex,json=body).json()['status']=='unchanged'
    assert c.get('/portfolio/provision-estimate',headers=ex).json()['estimate_paise'] is None
    future_clock(monkeypatch,next_day)
    job='/jobs/day-end/run';assert c.post(job,headers=h).status_code==403
    assert not c.post(job,headers=ex).json()['already_completed'];assert c.post(job,headers=ex).json()['already_completed']
    hist=c.get(f'/cases/{cid}/irac-history',headers=h).json()['items'];assert len(hist)==2
    snap=hist[-1];assert snap['provision_estimate_paise']==21000 and snap['interest_suspense_estimate_paise']==1000 and snap['npa_since']==day.isoformat()
    assert c.get('/portfolio/provision-estimate',headers=h).status_code==403
    total=c.get('/portfolio/provision-estimate',headers=ex).json();assert total['complete'] and total['estimate_paise']==21000 and total['estimated_cases']==1
    assert c.put(path,headers=ex,json=body).status_code==409
    assert c.get('/audit/verify-chain',headers=ex).json()['valid']
    with Session(e) as db:assert db.scalar(select(func.count()).select_from(DayEndRun))==1


def test_guarantee_not_security_and_missing_inputs(api,monkeypatch):
    c,e,h,ex,cid,day=setup_case(api);next_day=day+timedelta(days=1);body=financial(next_day);body['eligible_security_paise']=1
    assert c.put(f'/cases/{cid}/irac-financial-input',headers=ex,json=body).status_code==422
    future_clock(monkeypatch,next_day);assert c.post('/jobs/day-end/run',headers=ex).status_code==200
    snap=list_cases(c,h)[0]['irac'];assert snap['provision_estimate_paise'] is None and snap['estimate_status']=='missing_dated_financial_input'
    assert not c.get('/portfolio/provision-estimate',headers=ex).json()['complete']


def test_loss_finding_and_rate_mismatch(api,monkeypatch):
    c,e,h,ex,cid,day=setup_case(api,dpd=47);next_day=day+timedelta(days=1)
    body=financial(next_day);body.update(rate_class='Loss',secured_rate_bps=10000,unsecured_rate_bps=10000,loss_finding_ref='DEMO-LOSS-FINDING')
    assert c.put(f'/cases/{cid}/irac-financial-input',headers=ex,json=body).status_code==200
    future_clock(monkeypatch,next_day);assert c.post('/jobs/day-end/run',headers=ex).status_code==200
    snap=list_cases(c,h)[0]['irac'];assert snap['current_class']=='Loss' and snap['provision_estimate_paise']==100000


def test_mismatch_is_not_zero_provision(api,monkeypatch):
    c,e,h,ex,cid,day=setup_case(api);next_day=day+timedelta(days=1)
    body=financial(next_day);body['rate_class']='SMA-1'
    assert c.put(f'/cases/{cid}/irac-financial-input',headers=ex,json=body).status_code==200
    future_clock(monkeypatch,next_day);c.post('/jobs/day-end/run',headers=ex)
    snap=list_cases(c,h)[0]['irac'];assert snap['estimate_status']=='rate_class_mismatch' and snap['provision_estimate_paise'] is None


def test_cli_job(api,monkeypatch,capsys):
    import sys,json
    from app.run_day_end import main
    c,e,h,ex,cid,day=setup_case(api)
    monkeypatch.setattr(sys,'argv',['run_day_end','--portfolio','P1','--actor','exec'])
    main();assert not json.loads(capsys.readouterr().out)['already_completed']
    main();assert json.loads(capsys.readouterr().out)['already_completed']
    with Session(e) as db:assert db.get(DayEndRun,('P1',day)).trigger=='scheduled'


def test_upgrade_0004_preserves_legacy_snapshot_and_contact(tmp_path,monkeypatch):
    from pathlib import Path
    from alembic import command
    from alembic.config import Config
    from sqlalchemy import text
    from app.db.session import make_engine
    from app.db.models import Borrower,RecoveryCase,CaseContact
    from app.services.cases import create_snapshot
    from app.db.models import Staff,Instalment,CaseScope
    root=Path(__file__).resolve().parents[1]
    monkeypatch.setenv('DATABASE_URL',f'sqlite:///{tmp_path / "old.db"}')
    cfg=Config(str(root/'alembic.ini'));cfg.set_main_option('script_location',str(root/'migrations'))
    command.upgrade(cfg,'0004');engine=make_engine()
    with Session(engine) as db:
        db.add_all([Portfolio(id='P',lender_name='Synthetic',lender_type='bank'),Borrower(id='B')]);db.commit()
        db.add(LoanAccount(id='L',portfolio_id='P',borrower_id='B',account_no='A',product_type='Personal loan'));db.commit()
        db.add(RecoveryCase(id='C',loan_account_id='L'));db.commit()
        db.add_all([Staff(id='E',username='exec',role='executive',portfolio_id='P',password_hash='unchanged'),CaseContact(case_id='C',name_cipher='old-name-ciphertext',phone_cipher='old-phone-ciphertext',address_cipher='old-address-ciphertext'),CaseScope(case_id='C',region='West',branch='Mumbai'),Instalment(id='I',loan_account_id='L',sequence=1,due_date=date(2023,1,1),principal_due_paise=1000,interest_due_paise=100)]);db.commit()
        db.execute(text("INSERT INTO irac_snapshot (id,case_id,as_of_date,overdue_days,current_class,arrears_paise,default_flag,rule_version) VALUES ('S','C','2024-01-01',366,'Sub-standard',1100,0,'term-loan-baseline-v1')"));db.commit()
    command.upgrade(cfg,'head')
    with Session(engine) as db:
        old=db.get(IracSnapshot,'S');assert old.rule_version=='term-loan-baseline-v1' and old.provision_estimate_paise is None
        assert db.get(Staff,'E').password_hash=='unchanged' and db.get(CaseContact,'C').name_cipher=='old-name-ciphertext'
        s=create_snapshot(db,db.get(Staff,'E'),db.get(RecoveryCase,'C'),db.get(LoanAccount,'L'),date(2025,1,2));db.commit()
        assert s.current_class=='Doubtful D1' and s.npa_since==date(2024,1,1) and s.age_basis=='observed'
        assert db.get(IracSnapshot,'S').current_class=='Sub-standard'
    engine.dispose()
