from app.db.models import DayEndRun
from app.services.audit import lock_portfolio, append_event
from app.services.cases import scoped_cases, create_snapshot, latest_day_end


def run_day_end(db,staff,*,trigger='manual'):
    if staff.role!='executive' or not staff.active:raise ValueError('An active executive actor is required')
    lock_portfolio(db,staff.portfolio_id)
    as_of=latest_day_end()
    old=db.get(DayEndRun,(staff.portfolio_id,as_of))
    if old:return {'cases_checked':old.cases_checked,'as_of_date':as_of.isoformat(),'already_completed':True}
    count=0
    for c,a,_ in db.execute(scoped_cases(staff)).all():
        create_snapshot(db,staff,c,a,as_of);count+=1
    db.add(DayEndRun(portfolio_id=staff.portfolio_id,as_of_date=as_of,cases_checked=count,actor_id=staff.id,trigger=trigger))
    append_event(db,staff,'irac.day_end_run',{'cases_checked':count,'as_of_date':as_of.isoformat(),'trigger':trigger})
    db.commit()
    return {'cases_checked':count,'as_of_date':as_of.isoformat(),'already_completed':False}
