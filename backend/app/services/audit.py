import hashlib
import json
from datetime import datetime, timezone
from uuid import uuid4
from sqlalchemy import select
from app.db.models import Portfolio, AuditHead, CaseEvent
from app.domain.irac import RULE_VERSION

ZERO='0'*64


def canonical(value):
    return json.dumps(value,sort_keys=True,separators=(',',':'),ensure_ascii=True,allow_nan=False)


def lock_portfolio(db, portfolio_id):
    # PostgreSQL row lock serializes intake and audit writers in a portfolio.
    return db.scalar(select(Portfolio).where(Portfolio.id==portfolio_id).with_for_update())


def digest(e):
    value={k:getattr(e,k) for k in ('id','portfolio_id','sequence','case_id','actor_id','event_type','timestamp','payload_json','rule_version','prev_hash')}
    return hashlib.sha256(canonical(value).encode()).hexdigest()


def append_event(db, staff, event_type, payload, case_id=None):
    lock_portfolio(db,staff.portfolio_id)
    head=db.get(AuditHead,staff.portfolio_id)
    if not head:
        head=AuditHead(portfolio_id=staff.portfolio_id,sequence=0,hash=ZERO)
        db.add(head)
    e=CaseEvent(id=uuid4().hex,portfolio_id=staff.portfolio_id,sequence=head.sequence+1,
        case_id=case_id,actor_id=staff.id,event_type=event_type,
        timestamp=datetime.now(timezone.utc).isoformat(),payload_json=canonical(payload),
        rule_version=payload.get('rule_version',RULE_VERSION) if event_type=='irac.snapshot' else RULE_VERSION,prev_hash=head.hash,hash=ZERO)
    e.hash=digest(e)
    head.sequence=e.sequence;head.hash=e.hash
    db.add(e);db.flush()
    return e


def verify(db,portfolio_id):
    lock_portfolio(db,portfolio_id)
    head=db.get(AuditHead,portfolio_id)
    seq=0;prev=ZERO
    for e in db.scalars(select(CaseEvent).where(CaseEvent.portfolio_id==portfolio_id).order_by(CaseEvent.sequence)):
        seq+=1
        if e.sequence!=seq or e.prev_hash!=prev or e.hash!=digest(e):
            return {'valid':False,'checked':seq,'first_invalid_sequence':seq}
        prev=e.hash
    valid=(head.sequence==seq and head.hash==prev) if head else seq==0
    return {'valid':valid,'checked':seq,'first_invalid_sequence':None if valid else seq+1}


def event_view(e):
    return {'id':e.id,'sequence':e.sequence,'case_id':e.case_id,'actor_id':e.actor_id,
        'type':e.event_type,'timestamp':e.timestamp,'payload':json.loads(e.payload_json),
        'rule_version':e.rule_version,'prev_hash':e.prev_hash,'hash':e.hash}
