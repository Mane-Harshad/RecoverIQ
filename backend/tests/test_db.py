from datetime import date
from pathlib import Path
from alembic import command
from alembic.config import Config
from alembic.autogenerate import compare_metadata
from alembic.migration import MigrationContext
import pytest
from sqlalchemy import create_engine, event, inspect
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from app.db.models import Base, Borrower, Portfolio, LoanAccount, RecoveryCase, Instalment, IracSnapshot


@pytest.fixture
def db(tmp_path, monkeypatch):
    url = f"sqlite:///{tmp_path / 'test.db'}"
    monkeypatch.setenv('DATABASE_URL',url)
    root = Path(__file__).resolve().parents[1]
    cfg = Config(str(root / 'alembic.ini'))
    cfg.set_main_option('script_location',str(root/'migrations'))
    command.upgrade(cfg,'head')
    engine = create_engine(url)
    @event.listens_for(engine,'connect')
    def enable_fks(conn, _):
        conn.execute('PRAGMA foreign_keys=ON')
    with Session(engine) as s:
        s.add_all([Portfolio(id='P1',lender_name='Synthetic Bank',lender_type='bank'),
                   Portfolio(id='P2',lender_name='Synthetic NBFC',lender_type='nbfc'),Borrower(id='B1')]);s.commit()
        s.add(LoanAccount(id='L1',portfolio_id='P1',borrower_id='B1',account_no='A1',product_type='Personal loan'));s.commit()
        s.add(RecoveryCase(id='C1',loan_account_id='L1'));s.commit()
    yield engine,cfg
    engine.dispose()


def test_unique_case(db):
    with Session(db[0]) as s:
        s.add(RecoveryCase(id='C2',loan_account_id='L1'))
        with pytest.raises(IntegrityError):s.commit()


def test_unique_account_per_portfolio(db):
    with Session(db[0]) as s:
        s.add(LoanAccount(id='L2',portfolio_id='P1',borrower_id='B1',account_no='A1',product_type='Personal loan'))
        with pytest.raises(IntegrityError):s.commit()


def test_same_account_number_different_portfolio(db):
    with Session(db[0]) as s:
        s.add(LoanAccount(id='L2',portfolio_id='P2',borrower_id='B1',account_no='A1',product_type='Personal loan',is_secured=False,guarantee_flag=True));s.commit()
        assert s.get(LoanAccount,'L2').guarantee_flag and not s.get(LoanAccount,'L2').is_secured


def test_reject_orphan_case(db):
    with Session(db[0]) as s:
        s.add(RecoveryCase(id='C2',loan_account_id='missing'))
        with pytest.raises(IntegrityError):s.commit()


def test_negative_amount_rejected(db):
    with Session(db[0]) as s:
        s.add(Instalment(id='I1',loan_account_id='L1',sequence=1,due_date=date(2026,3,31),principal_due_paise=-1,interest_due_paise=100))
        with pytest.raises(IntegrityError):s.commit()


def test_duplicate_snapshot_rejected(db):
    with Session(db[0]) as s:
        values=dict(case_id='C1',as_of_date=date(2026,3,31),overdue_days=1,current_class='SMA-0',arrears_paise=100,default_flag=False,rule_version='term-loan-baseline-v1')
        s.add(IracSnapshot(id='S1',**values));s.commit()
        s.add(IracSnapshot(id='S2',**values))
        with pytest.raises(IntegrityError):s.commit()


def test_migration_matches_models(db):
    with db[0].connect() as connection:
        assert compare_metadata(MigrationContext.configure(connection),Base.metadata)==[]


def test_migration_downgrade_and_upgrade(db):
    engine,cfg=db
    command.downgrade(cfg,'base')
    assert 'recovery_case' not in inspect(engine).get_table_names()
    command.upgrade(cfg,'head')
    assert 'recovery_case' in inspect(engine).get_table_names()


def test_upgrade_preserves_phase_1b_records(tmp_path,monkeypatch):
    url=f"sqlite:///{tmp_path/'old.db'}";monkeypatch.setenv('DATABASE_URL',url)
    root=Path(__file__).resolve().parents[1];cfg=Config(str(root/'alembic.ini'));cfg.set_main_option('script_location',str(root/'migrations'))
    command.upgrade(cfg,'0002');engine=create_engine(url)
    from app.db.models import Staff,CaseScope,CaseProfile
    with Session(engine) as s:
        s.add_all([Portfolio(id='P1',lender_name='Synthetic bank',lender_type='bank'),Borrower(id='B1')]);s.commit()
        s.add(LoanAccount(id='L1',portfolio_id='P1',borrower_id='B1',account_no='A1',product_type='Personal loan'));s.commit()
        s.add(RecoveryCase(id='C1',loan_account_id='L1'));s.commit()
        s.add(Staff(id='S1',username='manager',password_hash='unchanged-hash-for-test',role='l2',portfolio_id='P1',region='West',branch='Mumbai'));s.add(CaseScope(case_id='C1',region='West',branch='Mumbai'));s.commit()
    command.upgrade(cfg,'head')
    with Session(engine) as s:
        assert s.get(Staff,'S1').password_hash=='unchanged-hash-for-test'
        assert s.get(RecoveryCase,'C1').loan_account_id=='L1' and s.get(CaseScope,'C1').branch=='Mumbai'
        assert s.get(CaseProfile,'C1') is None
    engine.dispose()
