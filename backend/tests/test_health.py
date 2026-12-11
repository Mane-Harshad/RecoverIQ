from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from app.main import app
from app.db.models import Base

client=TestClient(app)


def test_health():
    r=client.get('/health')
    assert r.status_code==200 and r.json()['service']=='recoveriq'


def test_ready_without_schema(tmp_path,monkeypatch):
    monkeypatch.setenv('DATABASE_URL',f"sqlite:///{tmp_path/'empty.db'}")
    r=client.get('/ready')
    assert r.status_code==503 and r.json()=={'status':'not_ready'}


def test_ready_with_schema(tmp_path,monkeypatch):
    url=f"sqlite:///{tmp_path/'ready.db'}"
    engine=create_engine(url);Base.metadata.create_all(engine);engine.dispose()
    monkeypatch.setenv('DATABASE_URL',url)
    r=client.get('/ready')
    assert r.status_code==200 and r.json()=={'status':'ready'}
