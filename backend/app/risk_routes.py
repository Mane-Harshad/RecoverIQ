"""Scoped synthetic assessments. No live credit pulls or automated routing."""
import hashlib
import json
from datetime import datetime, timezone, timedelta
from uuid import uuid4
from fastapi import APIRouter, Depends, HTTPException, Query, Request, Response
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import Staff, RiskSignal, RiskAssessment, RiskOverride, CreditObservation, Instalment, IracSnapshot, RecoveryCase, ContactPreference, ConsentRecord, CaseProfile
from app.db.session import get_db
from app.domain.risk import SyntheticSignals, score, VERSION
from app.domain.risk_decisions import WhatIf, OverrideRequest, priority, simulate
from app.domain.risk_prognosis import compute_prognosis, compute_cure_ladder, compute_next_best_action
from app.services.auth import current_staff
from app.services.audit import canonical, append_event, lock_portfolio
from app.services.cases import get_case, latest_snapshot, latest_day_end, scoped_cases

router=APIRouter()


def require_manager(staff):
    if staff.role not in ('l1','l2'):raise HTTPException(403,'Manager permission required')


def now():return datetime.now(timezone.utc).isoformat()


def calculate(db,row):
    c,a,_=row
    snap=latest_snapshot(db,c.id)
    if not snap:raise HTTPException(409,'No IRAC snapshot available')
    signal=db.get(RiskSignal,c.id)
    inputs=SyntheticSignals.model_validate_json(signal.inputs_json) if signal else None
    expired=inputs and (inputs.observed_on>snap.as_of_date or (snap.as_of_date-inputs.observed_on).days>90)
    if expired: inputs=None
    old=db.scalar(select(IracSnapshot).where(IracSnapshot.case_id==c.id,IracSnapshot.as_of_date==snap.as_of_date-timedelta(days=15)).order_by(IracSnapshot.id.desc()).limit(1))
    trend=None if not old else 'worsening' if snap.overdue_days>old.overdue_days else 'improving' if snap.overdue_days<old.overdue_days else 'stable'
    # Historical payment ledgers are not available yet. Use current balances only with latest day-end.
    if snap.as_of_date!=latest_day_end():raise HTTPException(409,'Run day-end before calculating current risk')
    instalments=list(db.scalars(select(Instalment).where(Instalment.loan_account_id==a.id,Instalment.due_date<=snap.as_of_date)))
    missed=sum(i.principal_paid_paise+i.interest_paid_paise<i.principal_due_paise+i.interest_due_paise for i in instalments)
    result=score(current_class=snap.current_class,as_of=snap.as_of_date,product_type=a.product_type,is_secured=a.is_secured,guaranteed=a.guarantee_flag,missed_emis=missed,signals=inputs,trend=trend,status=c.status)
    result.update(case_id=c.id,snapshot_id=snap.id,overdue_days=snap.overdue_days,signal_status='stale_or_future' if expired else 'available' if inputs else 'missing',preview=False)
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
    provenance=db.get(CreditObservation,case_id)
    if provenance:db.delete(provenance)
    append_event(db,staff,'risk.synthetic_signals_updated',{'source':'synthetic','observed_on':body.observed_on.isoformat(),'model_version':VERSION},case_id)
    db.commit();return {'case_id':case_id,'status':'recorded'}


def digest(value):
    return hashlib.sha256(canonical(value).encode()).hexdigest()


def baseline_token(db,row,result):
    signal=db.get(RiskSignal,row[0].id)
    return digest({'result':result,'status':row[0].status,
                   'signal':[signal.updated_at,signal.inputs_json] if signal else None})


def latest_override(db,case_id):
    return db.scalar(select(RiskOverride).where(RiskOverride.case_id==case_id)
                     .order_by(RiskOverride.event_sequence.desc()).limit(1))


def decision_view(decision,staff):
    value={'id':decision.id,'assessment_id':decision.assessment_id,'action':decision.action,
           'score':decision.score,'tier':decision.tier,'created_at':decision.created_at}
    if staff.role in ('l1','l2'):
        value.update(reason=decision.reason,actor_id=decision.actor_id,baseline_token=decision.baseline_digest)
    return value


def effective(db,row,result,staff):
    token=baseline_token(db,row,result)
    decision=latest_override(db,row[0].id)
    state='none' if not decision else 'cleared' if decision.action=='clear' else 'stale' if decision.baseline_digest!=token else 'active'
    number=result['score'];hundredths=result['score_hundredths'];tier=result['tier'];channel=result['suggested_channel']
    if state=='active':
        try:
            number=decision.score if decision.score is not None else number
            hundredths=decision.score*100 if decision.score is not None else hundredths
            tier,channel=priority(result,number,decision.tier)
        except ValueError:
            state='stale';number=result['score'];hundredths=result['score_hundredths'];tier=result['tier'];channel=result['suggested_channel']
    value={**result,'effective_score':number,'effective_score_hundredths':hundredths,
           'effective_tier':tier,'effective_suggested_channel':channel,'override_status':state,
           'override':decision_view(decision,staff) if decision else None}
    if staff.role in ('l1','l2'):
        value.update(baseline_token=token,latest_override_id=decision.id if decision else None)
    return masked(value,staff)


@router.get('/cases/{case_id}/risk')
def risk(case_id:str,response:Response,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    response.headers['Cache-Control']='no-store'
    row=get_case(db,staff,case_id)
    return effective(db,row,calculate(db,row),staff)


def persist_assessment(db,staff,result):
    case_id=result['case_id'];data=canonical(result)
    prior=db.scalar(select(RiskAssessment).where(RiskAssessment.case_id==case_id).order_by(RiskAssessment.created_at.desc(),RiskAssessment.id.desc()).limit(1))
    if prior and prior.result_json==data:return prior.id,True
    rid=uuid4().hex
    db.add(RiskAssessment(id=rid,case_id=case_id,snapshot_id=result['snapshot_id'],actor_id=staff.id,created_at=now(),model_version=VERSION,result_json=data))
    append_event(db,staff,'risk.assessed',{'assessment_id':rid,'model_version':VERSION,'score':result['score'],'tier':result['tier'],'provisional':result['provisional']},case_id)
    return rid,False


@router.post('/cases/{case_id}/risk/assess')
def assess(case_id:str,response:Response,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    response.headers['Cache-Control']='no-store'
    require_manager(staff);lock_portfolio(db,staff.portfolio_id)
    row=get_case(db,staff,case_id);result=calculate(db,row)
    rid,unchanged=persist_assessment(db,staff,result)
    view=effective(db,row,result,staff)
    db.commit();return {**view,'assessment_id':rid,'unchanged':unchanged}


async def parse_decision(request,model):
    raw=bytearray()
    async for chunk in request.stream():
        if len(raw)+len(chunk)>8192:raise HTTPException(413,'Risk decision request too large')
        raw.extend(chunk)
    try:return model.model_validate_json(bytes(raw))
    except ValueError:raise HTTPException(422,'Invalid risk decision; check factor, values, baseline and written reason') from None


async def parse_what_if(request:Request):return await parse_decision(request,WhatIf)
async def parse_override(request:Request):return await parse_decision(request,OverrideRequest)


@router.post('/cases/{case_id}/risk/what-if')
@router.post('/cases/{case_id}/whatif')
def what_if(case_id:str,response:Response,body=Depends(parse_what_if),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    if staff.role!='l2':raise HTTPException(403,'Level-2 manager permission required')
    response.headers['Cache-Control']='no-store'
    row=get_case(db,staff,case_id)
    return simulate(calculate(db,row),body)


@router.post('/cases/{case_id}/risk/override')
@router.post('/cases/{case_id}/score/override')
def set_override(case_id:str,response:Response,body=Depends(parse_override),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    require_manager(staff);lock_portfolio(db,staff.portfolio_id)
    response.headers['Cache-Control']='no-store'
    row=get_case(db,staff,case_id);result=calculate(db,row)
    token=baseline_token(db,row,result);prior=latest_override(db,case_id)
    if body.baseline_token!=token or body.expected_override_id!=(prior.id if prior else None):
        raise HTTPException(409,'Risk baseline or override changed; refresh before submitting')
    if body.action=='clear' and (not prior or prior.action!='set'):
        raise HTTPException(409,'No override to clear')
    if body.action=='set':
        if result['suggested_channel']=='no_recovery_action':raise HTTPException(409,'No recovery priority override for current case status')
        try:priority(result,body.score if body.score is not None else result['score'],body.tier)
        except ValueError:raise HTTPException(422,'Requested tier conflicts with mandatory IRAC priority') from None
    rid,_=persist_assessment(db,staff,result)
    oid=uuid4().hex
    event=append_event(db,staff,'risk.override_'+('set' if body.action=='set' else 'cleared'),
        {'override_id':oid,'assessment_id':rid,'prior_override_id':prior.id if prior else None,
         'baseline_digest':token,'model_version':VERSION,'original_score':result['score'],'original_tier':result['tier'],
         'requested_score':body.score,'requested_tier':body.tier,'reason_digest':digest(body.reason)},case_id)
    db.add(RiskOverride(id=oid,case_id=case_id,assessment_id=rid,baseline_digest=token,actor_id=staff.id,
        created_at=event.timestamp,event_sequence=event.sequence,action=body.action,score=body.score,tier=body.tier,reason=body.reason))
    db.flush();view=effective(db,row,result,staff);db.commit();return view


@router.get('/cases/{case_id}/risk/overrides')
def override_history(case_id:str,response:Response,limit:int=Query(50,ge=1,le=100),offset:int=Query(0,ge=0),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    get_case(db,staff,case_id);response.headers['Cache-Control']='no-store'
    rows=db.scalars(select(RiskOverride).where(RiskOverride.case_id==case_id).order_by(RiskOverride.event_sequence.desc()).offset(offset).limit(limit))
    return {'items':[decision_view(r,staff) for r in rows],'limit':limit,'offset':offset}


@router.get('/cases/{case_id}/risk/history')
def history(case_id:str,response:Response,limit:int=Query(50,ge=1,le=100),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    response.headers['Cache-Control']='no-store'
    get_case(db,staff,case_id)
    rows=db.scalars(select(RiskAssessment).where(RiskAssessment.case_id==case_id).order_by(RiskAssessment.created_at.desc(),RiskAssessment.id.desc()).limit(limit))
    return {'items':[masked({**json.loads(r.result_json),'assessment_id':r.id,'created_at':r.created_at},staff) for r in rows]}


@router.get('/risk/queue')
def queue(response:Response,limit:int=Query(50,ge=1,le=200),offset:int=Query(0,ge=0),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    response.headers['Cache-Control']='no-store'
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
        items.append(effective(db,row,r,staff))
    items.sort(key=lambda r:(r['effective_tier'],-r['effective_score_hundredths'],-r['overdue_days'],r['case_id']))
    return {'items':items[offset:offset+limit],'total':len(items),'unavailable':unavailable,'limit':limit,'offset':offset,'source':'synthetic','action_enabled':False}


@router.get('/cases/{case_id}/risk/guidance')
def guidance(case_id:str,response:Response,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    response.headers['Cache-Control']='no-store'
    row=get_case(db,staff,case_id)
    c,a,_=row
    result=calculate(db,row)
    eff=effective(db,row,result,staff)
    snap=latest_snapshot(db,c.id)
    signal_row=db.get(RiskSignal,c.id)
    inputs=SyntheticSignals.model_validate_json(signal_row.inputs_json) if signal_row else None
    if inputs and (inputs.observed_on>snap.as_of_date or (snap.as_of_date-inputs.observed_on).days>90):
        inputs=None
    instalments=list(db.scalars(select(Instalment).where(Instalment.loan_account_id==a.id)))
    pref=db.get(ContactPreference,c.id)
    profile=db.get(CaseProfile,c.id)
    consent_rows=list(db.scalars(select(ConsentRecord).where(ConsentRecord.case_id==c.id).order_by(ConsentRecord.event_sequence.desc())))
    seen=set();active_consents=[];ts_now=datetime.now(timezone.utc)
    for cr in consent_rows:
        if cr.purpose not in seen:
            seen.add(cr.purpose)
            if cr.granted and cr.expires_at and datetime.fromisoformat(cr.expires_at)>ts_now:
                active_consents.append(cr.purpose)
    prognosis=compute_prognosis(
        current_class=snap.current_class,
        overdue_days=snap.overdue_days,
        effective_score=eff['effective_score'],
        effective_tier=eff['effective_tier'],
        signals=inputs,
    )
    cure_ladder=compute_cure_ladder(
        instalments=instalments,
        as_of=snap.as_of_date,
        current_class=snap.current_class,
    )
    next_best_action=compute_next_best_action(
        current_class=snap.current_class,
        status=c.status,
        effective_tier=eff['effective_tier'],
        effective_suggested_channel=eff['effective_suggested_channel'],
        prognosis=prognosis,
        language=(pref.language if pref else (profile.language if profile else None)),
        window_start=pref.window_start if pref else None,
        window_end=pref.window_end if pref else None,
        blocked_channels=json.loads(pref.blocked_channels_json) if pref else [],
        active_consents=active_consents,
    )
    return {
        'case_id':c.id,
        'as_of_date':snap.as_of_date.isoformat(),
        'model_version':VERSION,
        'effective_score':eff['effective_score'],
        'effective_tier':eff['effective_tier'],
        'prognosis':prognosis,
        'cure_ladder':cure_ladder,
        'next_best_action':next_best_action,
        'action_enabled':False,
    }
