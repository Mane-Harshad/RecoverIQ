from app import config, configure_local
import os
import pytest


def test_local_configuration_preserves_explicit_env(tmp_path,monkeypatch):
    monkeypatch.setattr(config,'BACKEND_ROOT',tmp_path)
    (tmp_path/'.env').write_text('DATABASE_URL=sqlite:///local.db\nRECOVERIQ_JWT_SECRET=local-secret\n')
    monkeypatch.setenv('DATABASE_URL','sqlite:///explicit.db')
    monkeypatch.delenv('RECOVERIQ_JWT_SECRET',raising=False)
    # Make pytest restore the initially absent key even though dotenv populates it.
    monkeypatch.setenv('RECOVERIQ_JWT_SECRET','temporary');monkeypatch.delenv('RECOVERIQ_JWT_SECRET')
    config.load_local_environment()
    assert os.environ['DATABASE_URL']=='sqlite:///explicit.db'
    assert os.environ['RECOVERIQ_JWT_SECRET']=='local-secret'


def test_configuration_refuses_missing_database(tmp_path,monkeypatch):
    monkeypatch.setattr(configure_local,'BACKEND_ROOT',tmp_path)
    with pytest.raises(SystemExit):configure_local.main()
    assert not (tmp_path/'.env').exists()


def test_configuration_preserves_existing_database_and_env(tmp_path,monkeypatch):
    monkeypatch.setattr(configure_local,'BACKEND_ROOT',tmp_path)
    monkeypatch.delenv('DATABASE_URL',raising=False)
    monkeypatch.setenv('RECOVERIQ_JWT_SECRET','test-local-key-'*4)
    db=tmp_path/'recoveriq_dev.db';db.write_bytes(b'existing-data')
    configure_local.main();first=(tmp_path/'.env').read_text()
    assert db.read_bytes()==b'existing-data' and 'test-local-key-'*4 in first
    configure_local.main();assert (tmp_path/'.env').read_text()==first
