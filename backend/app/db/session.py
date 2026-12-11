import os
from sqlalchemy import create_engine, event
from sqlalchemy.engine import URL
from sqlalchemy.orm import Session
from app.config import load_local_environment


def database_url():
    load_local_environment()
    if os.environ.get('DATABASE_URL'):
        return os.environ['DATABASE_URL']
    return URL.create('postgresql+psycopg', username=os.environ['POSTGRES_USER'],
        password=os.environ['POSTGRES_PASSWORD'], host=os.environ.get('POSTGRES_HOST','127.0.0.1'),
        port=int(os.environ.get('POSTGRES_PORT','5432')),database=os.environ['POSTGRES_DB'])


def make_engine():
    engine = create_engine(database_url(),pool_pre_ping=True)
    if engine.dialect.name == 'sqlite':
        @event.listens_for(engine,'connect')
        def enable_fks(conn, _):
            conn.execute('PRAGMA foreign_keys=ON')
    return engine


def get_db():
    # Per-request engine is suitable for the local development increment only.
    # Replace with a process-lifetime pool when adding workers.
    engine=make_engine()
    try:
        with Session(engine) as db:
            yield db
    finally:
        engine.dispose()
