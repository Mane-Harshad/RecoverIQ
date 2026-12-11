"""Opt-in PostgreSQL test schemas, isolated from existing application tables."""
import os
from uuid import uuid4
import pytest
from sqlalchemy import create_engine, text
from sqlalchemy.engine import make_url


@pytest.fixture
def api_database_url(tmp_path):
    raw=os.environ.get('RECOVERIQ_TEST_POSTGRES_URL')
    if not raw:
        yield f'sqlite:///{tmp_path / "db.sqlite"}'
        return
    url=make_url(raw)
    if url.drivername!='postgresql+psycopg':
        raise ValueError('RECOVERIQ_TEST_POSTGRES_URL must use postgresql+psycopg')
    if url.query.get('options'):
        raise ValueError('Do not supply options in the test URL; the fixture isolates search_path')
    schema='riq_test_'+uuid4().hex
    engine=create_engine(url,hide_parameters=True)
    try:
        with engine.begin() as conn:
            conn.execute(text(f'CREATE SCHEMA "{schema}"'))
        try:
            test_url=url.update_query_dict({'options':f'-csearch_path={schema}'})
            yield test_url.render_as_string(hide_password=False)
        finally:
            # Only the randomly generated schema belonging to this test is removed.
            with engine.begin() as conn:
                conn.execute(text(f'DROP SCHEMA "{schema}" CASCADE'))
    finally:
        engine.dispose()
