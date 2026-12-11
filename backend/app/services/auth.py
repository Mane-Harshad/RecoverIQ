import os,time
from uuid import uuid4
import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerificationError, InvalidHashError
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import Staff,StaffSession
from app.db.session import get_db
from app.config import load_local_environment
from app.services.audit import append_event

hasher=PasswordHasher(time_cost=3,memory_cost=65536,parallelism=2)
DUMMY_HASH=hasher.hash('unknown-account-dummy-password')
bearer=HTTPBearer(auto_error=False)
ISSUER='recoveriq-local';AUDIENCE='recoveriq-staff';TTL=3600


def secret():
    load_local_environment()
    value=os.environ.get('RECOVERIQ_JWT_SECRET','')
    if len(value.encode())<32:
        raise HTTPException(503,'Configure a JWT secret of at least 32 bytes')
    return value


def authenticate(db,username,password):
    key=secret();now=int(time.time())
    staff=db.scalar(select(Staff).where(Staff.username==username.strip().lower()).with_for_update())
    try:
        ok=hasher.verify(staff.password_hash if staff else DUMMY_HASH,password)
    except (VerificationError,InvalidHashError):
        ok=False
    if not staff or not staff.active or staff.locked_until>now or not ok:
        if staff and staff.active and staff.locked_until<=now:
            staff.failed_attempts+=1
            if staff.failed_attempts>=5:
                staff.locked_until=now+300;staff.failed_attempts=0
            db.commit()
        raise HTTPException(401,'Invalid credentials or account temporarily unavailable')
    staff.failed_attempts=0;staff.locked_until=0
    sid=uuid4().hex
    db.add(StaffSession(id=sid,staff_id=staff.id,expires_at=now+TTL))
    append_event(db,staff,'staff.login',{})
    token=jwt.encode({'sub':staff.id,'jti':sid,'iat':now,'exp':now+TTL,'iss':ISSUER,'aud':AUDIENCE},key,algorithm='HS256')
    db.commit()
    return {'access_token':token,'token_type':'bearer','expires_in':TTL,'role':staff.role}


def current_session(credentials:HTTPAuthorizationCredentials|None=Depends(bearer),db:Session=Depends(get_db)):
    if not credentials:raise HTTPException(401,'Authentication required')
    key=secret()
    try:
        claims=jwt.decode(credentials.credentials,key,algorithms=['HS256'],issuer=ISSUER,audience=AUDIENCE,options={'require':['sub','jti','iat','exp','iss','aud']})
    except jwt.InvalidTokenError:
        raise HTTPException(401,'Invalid or expired session') from None
    session=db.get(StaffSession,claims['jti'])
    staff=db.get(Staff,claims['sub'])
    if not staff or not staff.active or not session or session.staff_id!=staff.id or session.revoked or session.expires_at<=int(time.time()):
        raise HTTPException(401,'Invalid or expired session')
    return staff,session


def current_staff(pair=Depends(current_session)):
    return pair[0]
