"""Run a single completed business date; schedule externally. Never backfill missed dates."""
import argparse,json
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.models import Staff
from app.db.session import make_engine
from app.services.day_end import run_day_end


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--portfolio',required=True)
    parser.add_argument('--actor',required=True,help='Configured active executive username for local job attribution')
    args=parser.parse_args();engine=make_engine()
    try:
        with Session(engine) as db:
            # SQLite local writes serialized by taking a RESERVED lock before any reads.
            if engine.dialect.name=='sqlite':db.connection().exec_driver_sql('BEGIN IMMEDIATE')
            actor=db.scalar(select(Staff).where(Staff.username==args.actor,Staff.portfolio_id==args.portfolio,Staff.role=='executive',Staff.active.is_(True)))
            if not actor:raise SystemExit('No matching active executive for this portfolio')
            print(json.dumps(run_day_end(db,actor,trigger='scheduled')))
    finally:engine.dispose()

if __name__=='__main__':main()
