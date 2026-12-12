from datetime import datetime, timedelta, date
from zoneinfo import ZoneInfo
from uuid import uuid4
from typing import Annotated, Literal
from pydantic import BaseModel, Field, ConfigDict, StringConstraints, ValidationError, model_validator
from fastapi import HTTPException
from sqlalchemy import select
from app.db.models import (Staff, Borrower, LoanAccount, Instalment, RecoveryCase, IracSnapshot, CaseScope, IntakeBatch, CaseEvent, CaseProfile, Portfolio, IracFinancialInput, AgentProfile, CaseAllocation)
from app.domain.irac import InstalmentBalance
from app.domain.irac_extended import classify_extended, estimate_provision, NPA_CLASSES, RULE_VERSION
from app.services.audit import append_event, lock_portfolio, canonical, event_view

Identifier=Annotated[str,StringConstraints(strip_whitespace=True,min_length=1,max_length=64,pattern=r'^[a-zA-Z0-9_-]+$')]
Money=Annotated[int,Field(strict=True,ge=0,le=10**14)]


class ScheduleRow(BaseModel):
    model_config=ConfigDict(extra='forbid')
    sequence: Annotated[int,Field(strict=True,ge=1,le=10000)]
    due_date: date
    principal_due_paise: Money
    interest_due_paise: Money
    principal_paid_paise: Money=0
    interest_paid_paise: Money=0

    @model_validator(mode='after')
    def valid_balance(self):
        InstalmentBalance(self.due_date,self.principal_due_paise,self.interest_due_paise,self.principal_paid_paise,self.interest_paid_paise)
        return self


class RoutingProfile(BaseModel):
    model_config=ConfigDict(extra='forbid')
    city: Annotated[str,StringConstraints(strip_whitespace=True,min_length=1,max_length=80)]
    state: Annotated[str,StringConstraints(strip_whitespace=True,min_length=1,max_length=80)]
    pin_code: Annotated[str,StringConstraints(pattern=r'^[1-9][0-9]{5}$')]
    language: Literal['English','Hindi','Marathi','Kannada','Telugu']


class IntakeRow(BaseModel):
    model_config=ConfigDict(extra='forbid')
    account_no: Annotated[str,StringConstraints(strip_whitespace=True,min_length=1,max_length=100,pattern=r'^[a-zA-Z0-9_-]+$')]
    borrower_ref: Identifier
    product_type: Annotated[str,StringConstraints(strip_whitespace=True,min_length=1,max_length=80)]
    is_secured: bool=False
    guarantee_flag: bool=False
    instalments: list[ScheduleRow]=Field(min_length=1,max_length=600)
    profile: RoutingProfile | None = None

    @model_validator(mode='after')
    def unique_schedule(self):
        if len({i.sequence for i in self.instalments})!=len(self.instalments):
            raise ValueError('Duplicate instalment sequence')
        return self


def latest_day_end():
    return datetime.now(ZoneInfo('Asia/Kolkata')).date()-timedelta(days=1)


def scoped_cases(staff):
    q=select(RecoveryCase,LoanAccount,CaseScope).join(LoanAccount,RecoveryCase.loan_account_id==LoanAccount.id).join(CaseScope,CaseScope.case_id==RecoveryCase.id).where(LoanAccount.portfolio_id==staff.portfolio_id)
    if staff.role in ('l1','l2','agent'):q=q.where(CaseScope.region==staff.region)
    if staff.role in ('l2','agent'):q=q.where(CaseScope.branch==staff.branch)
    if staff.role=='agent':q=q.where(CaseScope.assigned_agent_id==staff.id)
    return q


def get_case(db,staff,case_id):
    row=db.execute(scoped_cases(staff).where(RecoveryCase.id==case_id)).one_or_none()
    if row is None:raise HTTPException(404,'Case not found')
    return row


def snapshot_view(s):
    return {'as_of_date':s.as_of_date.isoformat(),'overdue_days':s.overdue_days,'current_class':s.current_class,'arrears_paise':s.arrears_paise,'default_flag':s.default_flag,'rule_version':s.rule_version, 'npa_since':s.npa_since.isoformat() if s.npa_since else None, 'doubtful_since':s.doubtful_since.isoformat() if s.doubtful_since else None, 'age_basis':s.age_basis, 'provision_estimate_paise':s.provision_estimate_paise, 'interest_suspense_estimate_paise':s.interest_suspense_estimate_paise, 'estimate_status':s.estimate_status}


def latest_snapshot(db,case_id):
    return db.scalar(select(IracSnapshot).where(IracSnapshot.case_id==case_id).order_by(IracSnapshot.as_of_date.desc(),IracSnapshot.id.desc()).limit(1))


def case_view(db,staff,row):
    c,a,s=row
    snap=latest_snapshot(db,c.id)
    return {'id':c.id,'account_no':a.account_no if staff.role=='l2' else '****'+a.account_no[-4:],
        'product_type':a.product_type,'is_secured':a.is_secured,'guarantee_flag':a.guarantee_flag,
        'status':c.status,'region':s.region,'branch':s.branch,'assigned_agent_id':s.assigned_agent_id,
        'irac':snapshot_view(snap) if snap else None, 'profile':profile_view(db,staff,c.id)}


def profile_view(db,staff,case_id):
    p=db.get(CaseProfile,case_id)
    if not p:return None
    result={'city':p.city}
    if staff.role in ('agent','l2','l1'):result['pin_code']=p.pin_code
    if staff.role in ('agent','l2'):result.update(state=p.state,language=p.language)
    return result


def save_profile(db,case_id,profile):
    if profile is None:return False
    data=profile.model_dump(); old=db.get(CaseProfile,case_id)
    if old is None:
        db.add(CaseProfile(case_id=case_id,**data));db.flush();return True
    if all(getattr(old,k)==v for k,v in data.items()):return False
    for k,v in data.items():setattr(old,k,v)
    return True


def case_story(db,staff,row):
    view=case_view(db,staff,row); snap=view['irac']; account=view['account_no']
    story=f"Loan {account} is {view['status'].lower()}."
    if snap:
        story=f"As of {snap['as_of_date']}, loan {account} is {snap['overdue_days']} days overdue ({snap['current_class']})."
        whole,part=divmod(snap['arrears_paise'],100)
        story+=f" Scheduled arrears: INR {whole:,}.{part:02d}. Case status: {view['status']}."
        if snap['default_flag']:story+=' The missed-instalment default flag is active.'
    else:story+=' No completed classification snapshot is available.'
    return {'case_id':view['id'],'as_of_date':snap['as_of_date'] if snap else None,'story':story}


def schedule_tuple(rows):
    return sorted((i.sequence,i.due_date,i.principal_due_paise,i.interest_due_paise,i.principal_paid_paise,i.interest_paid_paise) for i in rows)


def create_snapshot(db,staff,c,a,as_of):
    # Preserve legacy snapshots for the same day; never fabricate a historical replay.
    existing=db.scalar(select(IracSnapshot).where(IracSnapshot.case_id==c.id,IracSnapshot.as_of_date==as_of).order_by(IracSnapshot.id.desc()).limit(1))
    if existing:return existing
    prev=latest_snapshot(db,c.id)
    if prev and prev.as_of_date>as_of:raise ValueError('Cannot backdate current balances')
    instalments=list(db.scalars(select(Instalment).where(Instalment.loan_account_id==a.id)))
    balances=[InstalmentBalance(i.due_date,i.principal_due_paise,i.interest_due_paise,i.principal_paid_paise,i.interest_paid_paise) for i in instalments]
    portfolio=db.get(Portfolio,a.portfolio_id)
    financial=db.get(IracFinancialInput,(c.id,as_of))
    start=prev.npa_since if prev else None
    basis=prev.age_basis or 'observed' if prev else 'observed'
    if prev and prev.current_class in NPA_CLASSES and start is None:
        # Find first observed NPA in the current continuous recorded NPA episode.
        history=db.scalars(select(IracSnapshot).where(IracSnapshot.case_id==c.id).order_by(IracSnapshot.as_of_date.desc(),IracSnapshot.id.desc()))
        for old in history:
            if old.current_class not in NPA_CLASSES:break
            start=old.as_of_date
    result,age=classify_extended(balances,as_of,lender_type=portfolio.lender_type,layer=portfolio.nbfc_layer,
        previous_class=prev.current_class if prev else 'Standard',npa_since=start,age_basis=basis,
        confirmed_npa_since=financial.confirmed_npa_since if financial else None,
        loss_identified=bool(financial and financial.loss_finding_ref))
    provision=None;status='missing_dated_financial_input'
    if financial:
        if financial.rate_class!=age.current_class:status='rate_class_mismatch'
        elif financial.eligible_security_paise and not a.is_secured:status='security_not_confirmed'
        elif age.current_class=='Loss' and (financial.secured_rate_bps,financial.unsecured_rate_bps)!=(10000,10000):status='invalid_loss_rate'
        else:
            provision=estimate_provision(age.current_class,financial.exposure_paise,financial.eligible_security_paise,financial.secured_rate_bps,financial.unsecured_rate_bps)
            status='indicative_lender_inputs'
    if age.age_basis=='layer_unconfirmed':provision=None;status='lender_layer_unconfirmed'
    # This is an unpaid scheduled-interest indicator, NOT an accrued-interest GL balance.
    suspense=sum(i.interest_due_paise-i.interest_paid_paise for i in instalments if i.due_date<=as_of) if age.current_class in NPA_CLASSES else 0
    s=IracSnapshot(id=uuid4().hex,case_id=c.id,as_of_date=as_of,overdue_days=result.overdue_days,current_class=age.current_class,arrears_paise=result.arrears_paise,default_flag=result.default_flag,rule_version=RULE_VERSION,
        npa_since=age.npa_since,doubtful_since=age.doubtful_since,age_basis=age.age_basis,provision_estimate_paise=provision,interest_suspense_estimate_paise=suspense,estimate_status=status)
    db.add(s);db.flush()
    append_event(db,staff,'irac.snapshot',snapshot_view(s),c.id)
    return s


def intake(db,staff,rows,*,parse_errors=None):
    if staff.role!='l2':raise HTTPException(403,'Only Level-2 managers may intake accounts')
    lock_portfolio(db,staff.portfolio_id)
    as_of=latest_day_end();created=0;repeated=0;updated=0;rejections=[];batch_id=uuid4().hex
    for index,raw in enumerate(rows,start=1):
        if parse_errors and index in parse_errors:
            rejections.append({'row':index,'reason':parse_errors[index]});continue
        try:
            row=IntakeRow.model_validate(raw)
        except ValidationError as exc:
            # Never echo raw submitted data into rejection logs.
            rejections.append({'row':index,'reason':'; '.join(('Invalid field' if e['type']=='extra_forbidden' else '.'.join(str(x) for x in e['loc'] if isinstance(x,int) or x in {'account_no','borrower_ref','product_type','is_secured','guarantee_flag','instalments','sequence','due_date','principal_due_paise','interest_due_paise','principal_paid_paise','interest_paid_paise','profile','city','state','pin_code','language'}))+': '+e['msg'] for e in exc.errors(include_input=False,include_url=False,include_context=False))[:500]});continue
        # Portfolio-qualified identifier avoids cross-tenant borrower collisions.
        import hashlib
        borrower_id=hashlib.sha256(canonical([staff.portfolio_id,row.borrower_ref]).encode()).hexdigest()
        a=db.scalar(select(LoanAccount).where(LoanAccount.portfolio_id==staff.portfolio_id,LoanAccount.account_no==row.account_no))
        if a:
            c=db.scalar(select(RecoveryCase).where(RecoveryCase.loan_account_id==a.id))
            s=db.get(CaseScope,c.id) if c else None
            if not s or s.region!=staff.region or s.branch!=staff.branch:
                rejections.append({'row':index,'reason':'Existing account unavailable for intake in this branch'});continue
            old=list(db.scalars(select(Instalment).where(Instalment.loan_account_id==a.id)))
            if a.borrower_id!=borrower_id or schedule_tuple(old)!=schedule_tuple(row.instalments):
                rejections.append({'row':index,'reason':'Existing borrower or schedule differs; use controlled corrections (not yet implemented)'});continue
            changes=[k for k in ('product_type','is_secured','guarantee_flag') if k in row.model_fields_set and getattr(a,k)!=getattr(row,k)]
            for k in changes:setattr(a,k,getattr(row,k))
            if save_profile(db,c.id,row.profile):changes.append('profile')
            if changes:
                append_event(db,staff,'intake.metadata_updated',{'fields':changes},c.id);updated+=1
            else:repeated+=1
            create_snapshot(db,staff,c,a,as_of)
            continue
        if not any(i.due_date<=as_of and i.principal_due_paise+i.interest_due_paise>i.principal_paid_paise+i.interest_paid_paise for i in row.instalments):
            rejections.append({'row':index,'reason':'No unpaid instalment at the latest completed day-end'});continue
        if not db.get(Borrower,borrower_id):db.add(Borrower(id=borrower_id));db.flush()
        a=LoanAccount(id=uuid4().hex,portfolio_id=staff.portfolio_id,borrower_id=borrower_id,account_no=row.account_no,product_type=row.product_type,is_secured=row.is_secured,guarantee_flag=row.guarantee_flag)
        db.add(a);db.flush()
        db.add_all([Instalment(id=uuid4().hex,loan_account_id=a.id,**i.model_dump()) for i in row.instalments]);db.flush()
        c=RecoveryCase(id=uuid4().hex,loan_account_id=a.id,status='Open');db.add(c);db.flush()
        db.add(CaseScope(case_id=c.id,region=staff.region,branch=staff.branch));db.flush()
        save_profile(db,c.id,row.profile)
        append_event(db,staff,'intake.case_created',{},c.id)
        create_snapshot(db,staff,c,a,as_of);created+=1
    db.add(IntakeBatch(id=batch_id,staff_id=staff.id,created_count=created,repeated_count=repeated,rejections_json=canonical(rejections)))
    append_event(db,staff,'intake.completed',{'batch_id':batch_id,'created':created,'repeated':repeated,'updated':updated,'rejected':len(rejections)})
    db.commit()
    return {'id':batch_id,'created':created,'repeated':repeated,'updated':updated,'rejected':len(rejections),'as_of_date':as_of.isoformat()}


def assign(db,staff,case_id,agent_id):
    if staff.role not in ('l2','l1'):raise HTTPException(403,'Manager permission required')
    lock_portfolio(db,staff.portfolio_id)
    c,a,s=get_case(db,staff,case_id)
    agent=db.get(Staff,agent_id)
    if not agent or not agent.active or agent.role!='agent' or agent.portfolio_id!=staff.portfolio_id or agent.region!=s.region or agent.branch!=s.branch:
        raise HTTPException(404,'Eligible agent not found')
    old=s.assigned_agent_id
    if old!=agent.id:
        s.assigned_agent_id=agent.id
        event=append_event(db,staff,'case.assigned',{'previous_agent_id':old,'agent_id':agent.id},c.id)
        prof=db.get(AgentProfile,agent.id)
        cap=prof.max_open_cases if prof else 20
        open_count=len(list(db.scalars(select(CaseScope.case_id).join(RecoveryCase,RecoveryCase.id==CaseScope.case_id).where(CaseScope.assigned_agent_id==agent.id,RecoveryCase.status.not_in(('Paid','Closed'))))))
        snap=latest_snapshot(db,c.id)
        cls_name=snap.current_class if snap else 'Unclassified'
        db.add(CaseAllocation(id=uuid4().hex,case_id=c.id,channel='field',allocation_mode='manual',agent_id=agent.id,previous_agent_id=old,reason=f'Manual assignment to {agent.username} ({s.branch}, {cls_name}, capacity {open_count} of {cap})',distance_km=None,actor_id=staff.id,created_at=event.timestamp,event_sequence=event.sequence))
    db.commit()
    return {'case_id':c.id,'assigned_agent_id':agent.id}
