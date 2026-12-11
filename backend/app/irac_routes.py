from datetime import date,timedelta
from typing import Literal
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field, ConfigDict, model_validator
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.db.models import Staff, IracFinancialInput, IracSnapshot
from app.services.auth import current_staff
from app.services.audit import append_event, lock_portfolio
from app.services.cases import get_case, scoped_cases, latest_day_end, latest_snapshot
from app.domain.irac_extended import CLASSES

router=APIRouter()

class FinancialInput(BaseModel):
    model_config=ConfigDict(extra='forbid')
    as_of_date:date
    exposure_paise:int=Field(strict=True,ge=0,le=10**14)
    eligible_security_paise:int=Field(strict=True,ge=0,le=10**14)
    secured_rate_bps:int=Field(strict=True,ge=0,le=10000)
    unsecured_rate_bps:int=Field(strict=True,ge=0,le=10000)
    rate_class:Literal['Standard','SMA-0','SMA-1','SMA-2','Sub-standard','Doubtful D1','Doubtful D2','Doubtful D3','Loss']
    confirmed_npa_since:date|None=None
    loss_finding_ref:str|None=Field(default=None,min_length=1,max_length=100,pattern=r'^[a-zA-Z0-9_.:/-]+$')
    source_ref:str=Field(min_length=1,max_length=100,pattern=r'^[a-zA-Z0-9_.:/-]+$')

    @model_validator(mode='after')
    def validate_input(self):
        if self.eligible_security_paise>self.exposure_paise:raise ValueError('Eligible security exceeds exposure')
        if self.confirmed_npa_since and self.confirmed_npa_since>self.as_of_date:raise ValueError('NPA date after statement date')
        if self.rate_class=='Loss' and (self.secured_rate_bps,self.unsecured_rate_bps)!=(10000,10000):raise ValueError('Loss estimate must be 100%')
        if self.loss_finding_ref and self.rate_class!='Loss':raise ValueError('Loss finding requires Loss rate class')
        return self

@router.put('/cases/{case_id}/irac-financial-input')
def financial_input(case_id:str,body:FinancialInput,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    if staff.role!='executive':raise HTTPException(403,'Executive permission required')
    lock_portfolio(db,staff.portfolio_id)
    c,a,_=get_case(db,staff,case_id)
    latest=latest_day_end()
    if body.as_of_date not in (latest,latest+timedelta(days=1)):raise HTTPException(422,'Use the latest completed or current business date')
    if db.scalar(select(IracSnapshot.id).where(IracSnapshot.case_id==case_id,IracSnapshot.as_of_date>=body.as_of_date).limit(1)):
        raise HTTPException(409,'Snapshot already exists; no historical edits allowed')
    if body.eligible_security_paise and not a.is_secured:raise HTTPException(422,'Only verified tangible security may be entered; guarantee is not security')
    data=body.model_dump();old=db.get(IracFinancialInput,(case_id,body.as_of_date))
    if old and all(getattr(old,k)==v for k,v in data.items()):return {'case_id':case_id,'as_of_date':body.as_of_date.isoformat(),'status':'unchanged'}
    if old:
        for k,v in data.items():setattr(old,k,v)
        old.actor_id=staff.id
    else:db.add(IracFinancialInput(case_id=case_id,actor_id=staff.id,**data))
    append_event(db,staff,'irac.financial_input_recorded',body.model_dump(mode='json'),case_id)
    db.commit();return {'case_id':case_id,'as_of_date':body.as_of_date.isoformat(),'status':'recorded'}

@router.get('/portfolio/provision-estimate')
def portfolio_estimate(staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    if staff.role!='executive':raise HTTPException(403,'Executive permission required')
    as_of=latest_day_end();total=0;count=0;missing=0;groups={}
    for c,_,_ in db.execute(scoped_cases(staff)).all():
        snap=latest_snapshot(db,c.id)
        if not snap or snap.as_of_date!=as_of or snap.provision_estimate_paise is None:missing+=1;continue
        count+=1;total+=snap.provision_estimate_paise
        groups[snap.current_class]=groups.get(snap.current_class,0)+snap.provision_estimate_paise
    return {'as_of_date':as_of.isoformat(),'estimate_paise':total if count else None,'estimated_cases':count,'missing_cases':missing,'complete':missing==0,'by_class_paise':groups,'basis':'indicative_facility_level_not_regulatory_reporting'}
