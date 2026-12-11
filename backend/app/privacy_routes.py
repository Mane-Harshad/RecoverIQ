"""Case-scoped contact data and recorded consent. No outbound communications here."""
import json
from datetime import datetime, timezone
from typing import Annotated, Literal
from uuid import uuid4
from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import BaseModel, ConfigDict, Field, StringConstraints, ValidationError, model_validator
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import Staff, CaseContact, ContactPreference, ConsentRecord, CaseProfile
from app.db.session import get_db
from app.services.auth import current_staff
from app.services.cases import get_case
from app.services.audit import append_event, lock_portfolio
from app.services.privacy import encrypt, decrypt

router = APIRouter()
Language = Literal['English','Hindi','Marathi','Kannada','Telugu']
Channel = Literal['sms','whatsapp','email','call','visit']
Purpose = Literal['sms','whatsapp','email','call_recording','selfie','bureau_pull','statement_pull']
Clock = Annotated[str, StringConstraints(pattern=r'^([01][0-9]|2[0-3]):[0-5][0-9]$')]


class ContactInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    name: Annotated[str, StringConstraints(strip_whitespace=True,min_length=1,max_length=150)]
    phone: Annotated[str, StringConstraints(pattern=r'^\+91[6-9][0-9]{9}$')]
    address: Annotated[str, StringConstraints(strip_whitespace=True,min_length=1,max_length=500)]


class PreferenceInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    language: Language
    window_start: Clock | None = None
    window_end: Clock | None = None
    preferred_place: Annotated[str, StringConstraints(strip_whitespace=True,min_length=1,max_length=300)] | None = None
    blocked_channels: list[Channel] = Field(max_length=5)

    @model_validator(mode='after')
    def valid_window(self):
        if (self.window_start is None) != (self.window_end is None):
            raise ValueError('Both times are required together')
        if self.window_start is not None and self.window_start >= self.window_end:
            raise ValueError('Use a same-day increasing time window')
        if len(set(self.blocked_channels)) != len(self.blocked_channels):
            raise ValueError('Duplicate channels')
        return self


class ConsentInput(BaseModel):
    model_config = ConfigDict(extra='forbid')
    purpose: Purpose
    granted: Annotated[bool, Field(strict=True)]
    expires_at: datetime | None = None

    @model_validator(mode='after')
    def valid_expiry(self):
        if self.granted:
            if not self.expires_at or self.expires_at.utcoffset() is None or self.expires_at <= datetime.now(timezone.utc):
                raise ValueError('A future timezone-aware expiry is required')
        elif self.expires_at is not None:
            raise ValueError('Revocation does not have an expiry')
        return self


def body_parser(model):
    async def parse(request: Request):
        # Avoid default validation responses echoing phone/address or other raw input.
        raw = bytearray()
        async for chunk in request.stream():
            raw.extend(chunk)
            if len(raw) > 8192:
                raise HTTPException(413, 'Request too large')
        try:
            return model.model_validate_json(bytes(raw))
        except (ValidationError, ValueError):
            raise HTTPException(422, 'Invalid contact, preference or consent fields') from None
    return parse


def access(db, staff, case_id, writers=None):
    if writers is not None and staff.role not in writers:
        raise HTTPException(403, 'Role cannot perform this operation')
    # Acquire the same portfolio lock used by case assignment and audit writers.
    lock_portfolio(db, staff.portfolio_id)
    return get_case(db, staff, case_id)


def finish(db, response, staff, event, case_id, payload):
    append_event(db, staff, event, payload, case_id)
    db.commit()
    response.headers['Cache-Control'] = 'no-store'


@router.put('/cases/{case_id}/contact')
def put_contact(case_id: str, response: Response, body=Depends(body_parser(ContactInput)), staff: Staff=Depends(current_staff), db: Session=Depends(get_db)):
    access(db, staff, case_id, ('l2',))
    contact = db.get(CaseContact, case_id)
    if contact is None:
        contact = CaseContact(case_id=case_id)
        db.add(contact)
    for field in ('name','phone','address'):
        setattr(contact, field+'_cipher', encrypt(case_id, field, getattr(body, field)))
    finish(db, response, staff, 'contact.updated', case_id, {'fields':['name','phone','address']})
    return {'status':'saved'}


@router.get('/cases/{case_id}/contact')
def get_contact(case_id: str, response: Response, staff: Staff=Depends(current_staff), db: Session=Depends(get_db)):
    access(db, staff, case_id)
    c = db.get(CaseContact, case_id)
    result = None
    if c:
        name = decrypt(case_id, 'name', c.name_cipher)
        phone = decrypt(case_id, 'phone', c.phone_cipher)
        if staff.role in ('agent','l2'):
            result = {'name':name,'phone':phone,'address':decrypt(case_id,'address',c.address_cipher)}
        else:
            profile = db.get(CaseProfile, case_id)
            result = {'name':' '.join(part[0]+'.' for part in name.split()),'phone':'****'+phone[-4:], 'city':profile.city if profile else None}
            if staff.role == 'l1':
                result['pin_code'] = profile.pin_code if profile else None
    finish(db, response, staff, 'contact.viewed', case_id, {'full_access':staff.role in ('agent','l2')})
    return {'contact':result}


@router.put('/cases/{case_id}/preferences')
def put_preferences(case_id: str, response: Response, body=Depends(body_parser(PreferenceInput)), staff: Staff=Depends(current_staff), db: Session=Depends(get_db)):
    access(db, staff, case_id, ('agent','l2'))
    p = db.get(ContactPreference, case_id)
    if p is None:
        p = ContactPreference(case_id=case_id)
        db.add(p)
    p.language = body.language
    p.window_start = body.window_start
    p.window_end = body.window_end
    p.place_cipher = encrypt(case_id,'preferred_place',body.preferred_place) if body.preferred_place else None
    p.blocked_channels_json = json.dumps(sorted(body.blocked_channels))
    p.updated_at = datetime.now(timezone.utc).isoformat()
    finish(db,response,staff,'preferences.updated',case_id,{'fields':['language','window','preferred_place','blocked_channels']})
    return {'status':'saved'}


@router.get('/cases/{case_id}/preferences')
def get_preferences(case_id: str, response: Response, staff: Staff=Depends(current_staff), db: Session=Depends(get_db)):
    access(db, staff, case_id, ('agent','l2'))
    p = db.get(ContactPreference,case_id)
    result = None if p is None else {'language':p.language,'window_start':p.window_start,'window_end':p.window_end,
        'preferred_place':decrypt(case_id,'preferred_place',p.place_cipher) if p.place_cipher else None,
        'blocked_channels':json.loads(p.blocked_channels_json),'updated_at':p.updated_at,'timezone':'Asia/Kolkata'}
    finish(db,response,staff,'preferences.viewed',case_id,{})
    return {'preferences':result}


@router.post('/cases/{case_id}/consents', status_code=201)
def record_consent(case_id: str, response: Response, body=Depends(body_parser(ConsentInput)), staff: Staff=Depends(current_staff), db: Session=Depends(get_db)):
    access(db, staff, case_id, ('agent','l2'))
    now = datetime.now(timezone.utc).isoformat()
    expiry = body.expires_at.astimezone(timezone.utc).isoformat() if body.expires_at else None
    ident = uuid4().hex
    event = append_event(db,staff,'consent.recorded',{'consent_id':ident,'purpose':body.purpose,'granted':body.granted,'expires_at':expiry},case_id)
    db.add(ConsentRecord(id=ident,case_id=case_id,purpose=body.purpose,granted=body.granted,recorded_at=now,expires_at=expiry,actor_id=staff.id,event_sequence=event.sequence))
    db.commit()
    response.headers['Cache-Control']='no-store'
    return {'id':ident,'status':'recorded'}


@router.get('/cases/{case_id}/consents')
def get_consents(case_id: str, response: Response, staff: Staff=Depends(current_staff), db: Session=Depends(get_db)):
    access(db,staff,case_id,('agent','l2'))
    rows = list(db.scalars(select(ConsentRecord).where(ConsentRecord.case_id==case_id).order_by(ConsentRecord.event_sequence.desc())))
    current = {}
    now = datetime.now(timezone.utc)
    for row in rows:
        if row.purpose not in current:
            active = bool(row.granted and row.expires_at and datetime.fromisoformat(row.expires_at)>now)
            current[row.purpose] = {'id':row.id,'granted':row.granted,'active':active,'recorded_at':row.recorded_at,'expires_at':row.expires_at}
    finish(db,response,staff,'consents.viewed',case_id,{})
    return {'current':current,'history_count':len(rows)}
