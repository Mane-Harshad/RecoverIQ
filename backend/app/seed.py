"""Development-only synthetic seed. Run from backend: python -m app.seed."""
import secrets
from datetime import timedelta
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import Portfolio, Staff
from app.db.session import make_engine
from app.services.auth import hasher
from app.services.cases import intake, latest_day_end, assign, scoped_cases


def main():
    engine=make_engine()
    credentials=[]
    try:
        with Session(engine) as db:
            portfolio=db.get(Portfolio,'demo-bank')
            if not portfolio:
                db.add(Portfolio(id='demo-bank',lender_name='Synthetic Demo Bank',lender_type='bank'));db.commit()
            roster=[('demo.executive','executive',None,None),('demo.l1','l1','West',None),('demo.l2','l2','West','Mumbai'),('demo.agent','agent','West','Mumbai'),('demo.agent2','agent','West','Mumbai'),('demo.l2.other','l2','West','Pune')]
            for username,role,region,branch in roster:
                existing=db.scalar(select(Staff).where(Staff.username==username))
                if existing:
                    if (existing.portfolio_id,existing.role,existing.region,existing.branch)!=('demo-bank',role,region,branch):
                        raise RuntimeError('Demo username already belongs to another scope; refusing to modify it')
                    continue
                password=secrets.token_urlsafe(18)
                db.add(Staff(id=username,username=username,password_hash=hasher.hash(password),role=role,portfolio_id='demo-bank',region=region,branch=branch));credentials.append((username,password))
            db.commit()
            print('New demo credentials (save securely; shown only once):')
            for u,p in credentials:print(f'{u}: {p}')
            if not credentials:print('No new users; existing credentials unchanged.')
            for manager,agent,prefix in [('demo.l2','demo.agent','MUM'),('demo.l2.other',None,'PUN')]:
                staff=db.scalar(select(Staff).where(Staff.username==manager))
                # Re-run does not reset existing schedules or assignments.
                if db.execute(scoped_cases(staff).limit(1)).first():continue
                rows=[]
                for i,dpd in enumerate((15,47,75,105),1):
                    rows.append({'account_no':f'DEMO-{prefix}-{i:04d}','borrower_ref':f'{prefix}-{i}','product_type':'Personal loan','instalments':[{'sequence':1,'due_date':(latest_day_end()-timedelta(days=dpd-1)).isoformat(),'principal_due_paise':500000,'interest_due_paise':50000}]})
                print(manager,intake(db,staff,rows))
                if agent:
                    for c,a,s in sorted(db.execute(scoped_cases(staff)).all(),key=lambda row:row[1].account_no)[:2]:assign(db,staff,c.id,agent)
    finally:engine.dispose()

if __name__=='__main__':main()
