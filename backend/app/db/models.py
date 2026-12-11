"""Initial data spine; schema only. No access to real borrower data yet."""
from datetime import date
from sqlalchemy import BigInteger, Boolean, CheckConstraint, Date, ForeignKey, Integer, String, UniqueConstraint
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    pass


class Portfolio(Base):
    __tablename__ = "portfolio"
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    lender_name: Mapped[str] = mapped_column(String(200))
    lender_type: Mapped[str] = mapped_column(String(8))
    nbfc_layer: Mapped[str | None] = mapped_column(String(32))
    __table_args__ = (CheckConstraint("lender_type IN ('bank', 'nbfc')", name="ck_portfolio_type"),)


class Borrower(Base):
    __tablename__ = "borrower"
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    # Contact details are deliberately deferred until encryption and role masking.


class LoanAccount(Base):
    __tablename__ = "loan_account"
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    portfolio_id: Mapped[str] = mapped_column(ForeignKey("portfolio.id"), index=True)
    borrower_id: Mapped[str] = mapped_column(ForeignKey("borrower.id"), index=True)
    account_no: Mapped[str] = mapped_column(String(100))
    product_type: Mapped[str] = mapped_column(String(80))
    is_secured: Mapped[bool] = mapped_column(Boolean, default=False)
    guarantee_flag: Mapped[bool] = mapped_column(Boolean, default=False)
    __table_args__ = (UniqueConstraint("portfolio_id", "account_no", name="uq_portfolio_account"),)


class Instalment(Base):
    __tablename__ = "instalment"
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    loan_account_id: Mapped[str] = mapped_column(ForeignKey("loan_account.id"), index=True)
    sequence: Mapped[int] = mapped_column(Integer)
    due_date: Mapped[date] = mapped_column(Date)
    principal_due_paise: Mapped[int] = mapped_column(BigInteger)
    interest_due_paise: Mapped[int] = mapped_column(BigInteger)
    principal_paid_paise: Mapped[int] = mapped_column(BigInteger, default=0)
    interest_paid_paise: Mapped[int] = mapped_column(BigInteger, default=0)
    __table_args__ = (
        UniqueConstraint("loan_account_id", "sequence", name="uq_instalment_sequence"),
        CheckConstraint("sequence > 0", name="ck_instalment_sequence"),
        CheckConstraint("principal_due_paise >= 0 AND interest_due_paise >= 0 AND (principal_due_paise > 0 OR interest_due_paise > 0)", name="ck_instalment_due"),
        CheckConstraint("principal_paid_paise >= 0 AND principal_paid_paise <= principal_due_paise AND interest_paid_paise >= 0 AND interest_paid_paise <= interest_due_paise", name="ck_instalment_paid"),
    )


class RecoveryCase(Base):
    __tablename__ = "recovery_case"
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    loan_account_id: Mapped[str] = mapped_column(ForeignKey("loan_account.id"), unique=True)
    status: Mapped[str] = mapped_column(String(24), default="Open")
    __table_args__ = (CheckConstraint("status IN ('Open','Active','Promise Made','Payment Pending','Paid','Closed','Disputed','Legal Handoff')", name="ck_case_status"),)


class IracSnapshot(Base):
    __tablename__ = "irac_snapshot"
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey("recovery_case.id"), index=True)
    as_of_date: Mapped[date] = mapped_column(Date)
    overdue_days: Mapped[int] = mapped_column(Integer)
    current_class: Mapped[str] = mapped_column(String(32))
    arrears_paise: Mapped[int] = mapped_column(BigInteger)
    default_flag: Mapped[bool] = mapped_column(Boolean)
    rule_version: Mapped[str] = mapped_column(String(64))
    __table_args__ = (
        UniqueConstraint("case_id", "as_of_date", "rule_version", name="uq_irac_snapshot"),
        CheckConstraint("overdue_days >= 0 AND arrears_paise >= 0", name="ck_irac_nonnegative"),
        CheckConstraint("current_class IN ('Standard','SMA-0','SMA-1','SMA-2','Sub-standard')", name="ck_irac_baseline_class"),
    )
