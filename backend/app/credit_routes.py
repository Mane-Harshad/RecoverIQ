"""Scoped synthetic credit imports, provenance and role-safe summaries."""
import hashlib
import json
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import ValidationError
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import Staff, RiskSignal, CreditObservation, Instalment
from app.db.session import get_db
from app.domain.credit import CreditImport, adapter_for, bureau_band, alerts_for
from app.domain.risk import SyntheticSignals
from app.services.auth import current_staff
from app.services.audit import canonical, append_event, lock_portfolio
from app.services.cases import get_case, latest_day_end
from app.risk_routes import require_manager

router=APIRouter()


def digest(data):return hashlib.sha256(data.encode()).hexdigest()


async def parse_import(request:Request):
    raw=bytearray()
    async for chunk in request.stream():
        if len(raw)+len(chunk)>131072:raise HTTPException(413,'Credit import too large')
        raw.extend(chunk)
    try:return CreditImport.model_validate_json(bytes(raw))
    except (ValueError,ValidationError):raise HTTPException(422,'Invalid synthetic credit import') from None


@router.put('/cases/{case_id}/credit/import')
def import_credit(case_id:str,response:Response,body=Depends(parse_import),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    require_manager(staff);lock_portfolio(db,staff.portfolio_id);_,account,_=get_case(db,staff,case_id)
    response.headers['Cache-Control']='no-store'
    if body.source!='synthetic':raise HTTPException(501,'External credit pulls are disabled; verified consent and provider integration are required')
    if body.signals.observed_on>latest_day_end():raise HTTPException(422,'Observation date exceeds completed day-end')
    old=db.get(RiskSignal,case_id)
    if old and body.signals.observed_on<SyntheticSignals.model_validate_json(old.inputs_json).observed_on:
        raise HTTPException(409,'Older observations cannot replace newer signals')
    emi=None
    if body.statement is not None:
        i=db.scalar(select(Instalment).where(Instalment.loan_account_id==account.id,Instalment.due_date<=body.signals.observed_on).order_by(Instalment.due_date.desc(),Instalment.sequence.desc()).limit(1))
        if i:emi=i.principal_due_paise+i.interest_due_paise
    try:signals,meta=adapter_for(body.source).derive(body,emi)
    except ValueError:raise HTTPException(422,'Unable to derive statement signals from supplied synthetic data and dated EMI') from None
    data=canonical(signals.model_dump(mode='json'));metadata=canonical(meta);d=digest(data)
    obs=db.get(CreditObservation,case_id)
    if old and old.inputs_json==data and obs and obs.signal_digest==d and obs.metadata_json==metadata:
        return {'case_id':case_id,'status':'unchanged'}
    now=datetime.now(timezone.utc).isoformat()
    if old:old.inputs_json=data;old.actor_id=staff.id;old.updated_at=now
    else:db.add(RiskSignal(case_id=case_id,inputs_json=data,actor_id=staff.id,updated_at=now))
    if obs:obs.signal_digest=d;obs.metadata_json=metadata;obs.actor_id=staff.id;obs.updated_at=now
    else:db.add(CreditObservation(case_id=case_id,signal_digest=d,metadata_json=metadata,actor_id=staff.id,updated_at=now))
    append_event(db,staff,'credit.synthetic_imported',{'source':'synthetic','observed_on':signals.observed_on.isoformat(),'adapter_version':meta['adapter_version'],'consent_status':'not_applicable_synthetic'},case_id)
    db.commit();return {'case_id':case_id,'status':'recorded'}


@router.get('/cases/{case_id}/credit')
def credit(case_id:str,response:Response,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    get_case(db,staff,case_id);response.headers['Cache-Control']='no-store'
    row=db.get(RiskSignal,case_id)
    if not row:return {'case_id':case_id,'status':'missing','source':None,'alerts':[]}
    s=SyntheticSignals.model_validate_json(row.inputs_json);obs=db.get(CreditObservation,case_id)
    meta=json.loads(obs.metadata_json) if obs and obs.signal_digest==digest(row.inputs_json) else None
    as_of=latest_day_end();age=(as_of-s.observed_on).days
    stale=not 0<=age<=90
    bureau_age=(as_of-s.bureau_date).days if s.bureau_date else None
    bureau_stale=bureau_age is not None and not 0<=bureau_age<=90
    status='stale' if stale or bureau_stale else 'no_history' if meta and meta['bureau_no_history'] else 'missing' if s.bureau_score is None else 'available'
    result={'case_id':case_id,'status':'stale' if stale else 'available','source':'synthetic','observed_on':s.observed_on.isoformat(),'as_of_date':as_of.isoformat(),
            'consent':{'required':False,'status':'not_applicable_synthetic'},'provenance':'derived_import' if meta else 'manual_or_legacy',
            'bureau':{'band':bureau_band(s.bureau_score) if status=='available' else None,'status':status,'observed_on':s.bureau_date.isoformat() if s.bureau_date else None},
            'alerts':[] if stale else alerts_for(s)}
    if staff.role in ('l1','l2'):
        result['bureau']['score']=s.bureau_score
        result['enquiries_90d']=s.enquiries_90d
        result['ratings']={'internal':s.internal_rating,'external':s.external_rating,'scale':'fixed-v1'}
        result['statement_summary']=meta['statement_summary'] if meta else None
        result['statement_method']=meta['statement_method'] if meta else 'manual_or_missing'
        result['enquiry_method']=meta['enquiry_method'] if meta else 'manual_or_missing'
        result['updated_at']=row.updated_at
        result['statement_signals']={k:getattr(s,k) for k in ('bounces_90d','balance_emi_ratio','missed_salary_months','post_salary_dip')}
    return result
