"""Scoped synthetic assessments. No live credit pulls or automated routing."""
import json
from datetime import datetime, timezone, timedelta
from uuid import uuid4
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import Staff, RiskSignal, RiskAssessment, Instalment, IracSnapshot, RecoveryCase
from app.db.session import get_db
from app.domain.risk import SyntheticSignals, score, VERSION
from app.services.auth import current_staff
from app.services.audit import canonical, append_event, lock_portfolio
from app.services.cases import get_case, latest_snapshot, latest_day_end, scoped_cases

router=APIRouter()


def require_manager(staff):
    if staff.role not in ('l1','l2'):raise HTTPException(403,'Manager permission required')


def now():return datetime.now(timezone.utc).isoformat()


def calculate(db,row,what_if=None):
    c,a,_=row
    snap=latest_snapshot(db,c.id)
    if not snap:raise HTTPException(409,'No IRAC snapshot available')
    signal=db.get(RiskSignal,c.id)
    inputs=what_if or (SyntheticSignals.model_validate_json(signal.inputs_json) if signal else None)
    expired=inputs and (inputs.observed_on>snap.as_of_date or (snap.as_of_date-inputs.observed_on).days>90)
    if expired: inputs=None
    old=db.scalar(select(IracSnapshot).where(IracSnapshot.case_id==c.id,IracSnapshot.as_of_date==snap.as_of_date-timedelta(days=15)).order_by(IracSnapshot.id.desc()).limit(1))
    trend=None if not old else 'worsening' if snap.overdue_days>old.overdue_days else 'improving' if snap.overdue_days<old.overdue_days else 'stable'
    # Historical payment ledgers are not available yet. Use current balances only with latest day-end.
    if snap.as_of_date!=latest_day_end():raise HTTPException(409,'Run day-end before calculating current risk')
    instalments=list(db.scalars(select(Instalment).where(Instalment.loan_account_id==a.id,Instalment.due_date<=snap.as_of_date)))
    missed=sum(i.principal_paid_paise+i.interest_paid_paise<i.principal_due_paise+i.interest_due_paise for i in instalments)
    result=score(current_class=snap.current_class,as_of=snap.as_of_date,product_type=a.product_type,is_secured=a.is_secured,guaranteed=a.guarantee_flag,missed_emis=missed,signals=inputs,trend=trend,status=c.status)
    result.update(case_id=c.id,snapshot_id=snap.id,overdue_days=snap.overdue_days,signal_status='stale_or_future' if expired else 'available' if inputs else 'missing',preview=what_if is not None)
    return result


def masked(result,staff):
    if staff.role in ('agent','executive'):
        # Do not disclose exact bureau score, underlying raw rating/statement inputs or subscores.
        return {**{k:v for k,v in result.items() if k not in ('factors','reasons')},'reasons':[{'factor':r['factor'],'reason':r['reason'],'contribution_hundredths':r['contribution_hundredths']} for r in result['reasons']]}
    return result


@router.put('/cases/{case_id}/risk/signals')
def save_signals(case_id:str,body:SyntheticSignals,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    require_manager(staff);lock_portfolio(db,staff.portfolio_id);get_case(db,staff,case_id)
    if body.observed_on>latest_day_end():raise HTTPException(422,'Signal date must not exceed latest completed day-end')
    data=canonical(body.model_dump(mode='json'));old=db.get(RiskSignal,case_id)
    if old and old.inputs_json==data:return {'case_id':case_id,'status':'unchanged'}
    if old and body.observed_on<SyntheticSignals.model_validate_json(old.inputs_json).observed_on:raise HTTPException(409,'Older signal observations cannot overwrite newer inputs')
    if old:old.inputs_json=data;old.actor_id=staff.id;old.updated_at=now()
    else:db.add(RiskSignal(case_id=case_id,inputs_json=data,actor_id=staff.id,updated_at=now()))
    append_event(db,staff,'risk.synthetic_signals_updated',{'source':'synthetic','observed_on':body.observed_on.isoformat(),'model_version':VERSION},case_id)
    db.commit();return {'case_id':case_id,'status':'recorded'}


@router.get('/cases/{case_id}/risk')
def risk(case_id:str,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    return masked(calculate(db,get_case(db,staff,case_id)),staff)


@router.post('/cases/{case_id}/risk/assess')
def assess(case_id:str,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    require_manager(staff);lock_portfolio(db,staff.portfolio_id)
    result=calculate(db,get_case(db,staff,case_id));data=canonical(result)
    prior=db.scalar(select(RiskAssessment).where(RiskAssessment.case_id==case_id).order_by(RiskAssessment.created_at.desc(),RiskAssessment.id.desc()).limit(1))
    if prior and prior.result_json==data:return {**result,'assessment_id':prior.id,'unchanged':True}
    rid=uuid4().hex
    db.add(RiskAssessment(id=rid,case_id=case_id,snapshot_id=result['snapshot_id'],actor_id=staff.id,created_at=now(),model_version=VERSION,result_json=data))
    append_event(db,staff,'risk.assessed',{'assessment_id':rid,'model_version':VERSION,'score':result['score'],'tier':result['tier'],'provisional':result['provisional']},case_id)
    db.commit();return {**result,'assessment_id':rid,'unchanged':False}


@router.get('/cases/{case_id}/risk/history')
def history(case_id:str,limit:int=Query(50,ge=1,le=100),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    get_case(db,staff,case_id)
    rows=db.scalars(select(RiskAssessment).where(RiskAssessment.case_id==case_id).order_by(RiskAssessment.created_at.desc(),RiskAssessment.id.desc()).limit(limit))
    return {'items':[masked({**json.loads(r.result_json),'assessment_id':r.id,'created_at':r.created_at},staff) for r in rows]}


@router.get('/risk/queue')
def queue(limit:int=Query(50,ge=1,le=200),offset:int=Query(0,ge=0),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    # Prototype scope: cap the synchronous queue size rather than silently rank only a subset.
    rows=db.execute(scoped_cases(staff).order_by(RecoveryCase.id).limit(1001)).all()
    if len(rows)>1000:raise HTTPException(409,'Prototype queue limit exceeded; background ranking is pending')
    items=[];unavailable=0
    for row in rows:
        if row[0].status in ('Paid','Closed','Payment Pending','Disputed'):continue
        try:r=calculate(db,row)
        except HTTPException as exc:
            if exc.status_code!=409:raise
            unavailable+=1;continue
        if r['suggested_channel']=='no_recovery_action':continue
        items.append(masked(r,staff))
    items.sort(key=lambda r:(r['tier'],-r['score_hundredths'],-r['overdue_days'],r['case_id']))
    return {'items':items[offset:offset+limit],'total':len(items),'unavailable':unavailable,'limit':limit,'offset':offset,'source':'synthetic','action_enabled':False}
