import json, csv, io
from fastapi import APIRouter, Depends, HTTPException, Query, Request
from fastapi.responses import PlainTextResponse
from pydantic import BaseModel, Field, ConfigDict
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.db.models import Staff, IntakeBatch, IracSnapshot, CaseEvent
from app.services.auth import authenticate,current_staff,current_session
from app.services.audit import append_event, verify,event_view,lock_portfolio
from app.services.cases import intake,scoped_cases,get_case,case_view,snapshot_view,assign,latest_day_end,create_snapshot,case_story

from app.services.csv_intake import read_csv_body
from starlette.concurrency import run_in_threadpool

router=APIRouter()

class Login(BaseModel):
    model_config=ConfigDict(extra='forbid')
    username:str=Field(min_length=1,max_length=100)
    password:str=Field(min_length=1,max_length=256)

class Bulk(BaseModel):
    model_config=ConfigDict(extra='forbid')
    rows:list[dict]=Field(min_length=1,max_length=200)

class Assignment(BaseModel):
    model_config=ConfigDict(extra='forbid')
    agent_id:str=Field(min_length=1,max_length=64)

@router.post('/auth/login')
def login(body:Login,db:Session=Depends(get_db)):
    return authenticate(db,body.username,body.password)

@router.get('/auth/me')
def me(staff:Staff=Depends(current_staff)):
    return {'id':staff.id,'username':staff.username,'role':staff.role,'portfolio_id':staff.portfolio_id,'region':staff.region,'branch':staff.branch}

@router.post('/auth/logout')
def logout(pair=Depends(current_session),db:Session=Depends(get_db)):
    staff,session=pair;session.revoked=True;append_event(db,staff,'staff.logout',{});db.commit();return {'status':'logged_out'}

@router.post('/intake/upload')
def upload(body:Bulk,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    return intake(db,staff,body.rows)

@router.post('/intake/upload/csv')
async def upload_csv(request:Request,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    if staff.role!='l2':raise HTTPException(403,'Only Level-2 managers may intake accounts')
    rows,errors=await read_csv_body(request)
    return await run_in_threadpool(intake,db,staff,rows,parse_errors=errors)

@router.get('/intake/{batch_id}/rejections',response_class=PlainTextResponse)
def rejections(batch_id:str,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    batch=db.get(IntakeBatch,batch_id)
    if not batch or batch.staff_id!=staff.id:raise HTTPException(404,'Batch not found')
    stream=io.StringIO();writer=csv.DictWriter(stream,fieldnames=['row','reason']);writer.writeheader()
    for row in json.loads(batch.rejections_json):
        # Defend against spreadsheet formula injection even for validation messages.
        reason=row['reason'];row['reason']="'"+reason if reason.startswith(('=','+','-','@','\t','\r')) else reason;writer.writerow(row)
    return PlainTextResponse(stream.getvalue(),media_type='text/csv',headers={'Content-Disposition':'attachment; filename="rejections.csv"'})

@router.get('/cases')
def cases(limit:int=Query(50,ge=1,le=200),offset:int=Query(0,ge=0),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    from app.db.models import RecoveryCase
    rows=db.execute(scoped_cases(staff).order_by(RecoveryCase.id).offset(offset).limit(limit)).all()
    return {'items':[case_view(db,staff,row) for row in rows],'limit':limit,'offset':offset}

@router.get('/cases/{case_id}')
def case(case_id:str,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    return case_view(db,staff,get_case(db,staff,case_id))

@router.get('/cases/{case_id}/story')
def story(case_id:str,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    return case_story(db,staff,get_case(db,staff,case_id))

@router.get('/cases/{case_id}/replay')
def replay(case_id:str,limit:int=Query(100,ge=1,le=200),after_sequence:int=Query(0,ge=0),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    if staff.role not in ('l2','executive'):raise HTTPException(403,'Replay requires L2 or executive permission')
    get_case(db,staff,case_id)
    q=select(CaseEvent).where(CaseEvent.portfolio_id==staff.portfolio_id,CaseEvent.case_id==case_id,CaseEvent.sequence>after_sequence).order_by(CaseEvent.sequence).limit(limit+1)
    events=list(db.scalars(q));items=[event_view(e) for e in events[:limit]]
    return {'case_id':case_id,'items':items,'next_after_sequence':items[-1]['sequence'] if len(events)>limit else None}

@router.get('/cases/{case_id}/irac-history')
def history(case_id:str,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    get_case(db,staff,case_id)
    return {'items':[snapshot_view(s) for s in db.scalars(select(IracSnapshot).where(IracSnapshot.case_id==case_id).order_by(IracSnapshot.as_of_date))]}

@router.get('/cases/{case_id}/timeline')
def timeline(case_id:str,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    get_case(db,staff,case_id)
    return {'items':[event_view(e) for e in db.scalars(select(CaseEvent).where(CaseEvent.case_id==case_id,CaseEvent.portfolio_id==staff.portfolio_id).order_by(CaseEvent.sequence))]}

@router.post('/cases/{case_id}/assign')
def assignment(case_id:str,body:Assignment,staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    return assign(db,staff,case_id,body.agent_id)

@router.get('/staff/agents')
def list_agents(staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    if staff.role not in ('l2','l1'):raise HTTPException(403,'Manager permission required')
    q=select(Staff).where(Staff.portfolio_id==staff.portfolio_id,Staff.role=='agent',Staff.active.is_(True),Staff.region==staff.region)
    if staff.role=='l2':q=q.where(Staff.branch==staff.branch)
    return {'items':[{'id':a.id,'username':a.username,'region':a.region,'branch':a.branch} for a in db.scalars(q.order_by(Staff.username))]}

@router.get('/audit')
def audit(limit:int=Query(100,ge=1,le=200),offset:int=Query(0,ge=0),staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    from app.db.models import RecoveryCase
    q=select(CaseEvent).where(CaseEvent.portfolio_id==staff.portfolio_id)
    if staff.role=='agent':q=q.where(CaseEvent.actor_id==staff.id)
    elif staff.role!='executive':q=q.where(CaseEvent.case_id.in_(scoped_cases(staff).with_only_columns(RecoveryCase.id)))
    return {'items':[event_view(e) for e in db.scalars(q.order_by(CaseEvent.sequence.desc()).offset(offset).limit(limit))]}

@router.get('/audit/verify-chain')
def chain(staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    if staff.role!='executive':raise HTTPException(403,'Executive permission required')
    return verify(db,staff.portfolio_id)

@router.post('/jobs/day-end/run')
def day_end(staff:Staff=Depends(current_staff),db:Session=Depends(get_db)):
    if staff.role!='executive':raise HTTPException(403,'Executive permission required')
    from app.services.day_end import run_day_end
    return run_day_end(db,staff)
