"""Initial data spine; schema only. No access to real borrower data yet."""
from datetime import date
from sqlalchemy import BigInteger, Boolean, CheckConstraint, Date, Float, ForeignKey, Integer, String, UniqueConstraint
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
    npa_since: Mapped[date | None] = mapped_column(Date)
    doubtful_since: Mapped[date | None] = mapped_column(Date)
    age_basis: Mapped[str | None] = mapped_column(String(32))
    provision_estimate_paise: Mapped[int | None] = mapped_column(BigInteger)
    interest_suspense_estimate_paise: Mapped[int | None] = mapped_column(BigInteger)
    estimate_status: Mapped[str | None] = mapped_column(String(40))
    __table_args__ = (
        UniqueConstraint("case_id", "as_of_date", "rule_version", name="uq_irac_snapshot"),
        CheckConstraint("overdue_days >= 0 AND arrears_paise >= 0", name="ck_irac_nonnegative"),
        CheckConstraint("current_class IN ('Standard','SMA-0','SMA-1','SMA-2','Sub-standard','Doubtful D1','Doubtful D2','Doubtful D3','Loss')", name="ck_irac_extended_class"),
    )


class Staff(Base):
    __tablename__ = 'staff'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    username: Mapped[str] = mapped_column(String(100), unique=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(String(16))
    portfolio_id: Mapped[str] = mapped_column(ForeignKey('portfolio.id'), index=True)
    region: Mapped[str | None] = mapped_column(String(80))
    branch: Mapped[str | None] = mapped_column(String(80))
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    failed_attempts: Mapped[int] = mapped_column(Integer, default=0)
    locked_until: Mapped[int] = mapped_column(BigInteger, default=0)
    __table_args__ = (CheckConstraint("role IN ('agent','l2','l1','executive')", name='ck_staff_role'),
                      CheckConstraint("(role='executive' AND region IS NULL AND branch IS NULL) OR (role='l1' AND region IS NOT NULL AND branch IS NULL) OR (role IN ('l2','agent') AND region IS NOT NULL AND branch IS NOT NULL)", name='ck_staff_scope'))


class StaffSession(Base):
    __tablename__ = 'staff_session'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    staff_id: Mapped[str] = mapped_column(ForeignKey('staff.id'), index=True)
    expires_at: Mapped[int] = mapped_column(BigInteger)
    revoked: Mapped[bool] = mapped_column(Boolean, default=False)


class CaseScope(Base):
    __tablename__ = 'case_scope'
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), primary_key=True)
    region: Mapped[str] = mapped_column(String(80))
    branch: Mapped[str] = mapped_column(String(80))
    assigned_agent_id: Mapped[str | None] = mapped_column(ForeignKey('staff.id'), index=True)


class IntakeBatch(Base):
    __tablename__ = 'intake_batch'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    staff_id: Mapped[str] = mapped_column(ForeignKey('staff.id'), index=True)
    created_count: Mapped[int] = mapped_column(Integer)
    repeated_count: Mapped[int] = mapped_column(Integer)
    rejections_json: Mapped[str] = mapped_column(String)


class AuditHead(Base):
    __tablename__ = 'audit_head'
    portfolio_id: Mapped[str] = mapped_column(ForeignKey('portfolio.id'), primary_key=True)
    sequence: Mapped[int] = mapped_column(Integer)
    hash: Mapped[str] = mapped_column(String(64))


class CaseEvent(Base):
    __tablename__ = 'case_event'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    portfolio_id: Mapped[str] = mapped_column(ForeignKey('portfolio.id'), index=True)
    sequence: Mapped[int] = mapped_column(Integer)
    case_id: Mapped[str | None] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    event_type: Mapped[str] = mapped_column(String(64))
    timestamp: Mapped[str] = mapped_column(String(40))
    payload_json: Mapped[str] = mapped_column(String)
    rule_version: Mapped[str] = mapped_column(String(64))
    prev_hash: Mapped[str] = mapped_column(String(64))
    hash: Mapped[str] = mapped_column(String(64))
    __table_args__ = (UniqueConstraint('portfolio_id','sequence',name='uq_event_sequence'),)


class CaseProfile(Base):
    """Case-level routing metadata, not a full borrower contact record."""
    __tablename__ = 'case_profile'
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), primary_key=True)
    city: Mapped[str] = mapped_column(String(80))
    state: Mapped[str] = mapped_column(String(80))
    pin_code: Mapped[str] = mapped_column(String(6))
    language: Mapped[str] = mapped_column(String(24))


class CaseContact(Base):
    """Case-scoped encrypted contact details; never stored in audit payloads."""
    __tablename__ = 'case_contact'
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), primary_key=True)
    name_cipher: Mapped[str] = mapped_column(String)
    phone_cipher: Mapped[str] = mapped_column(String)
    address_cipher: Mapped[str] = mapped_column(String)


class ContactPreference(Base):
    __tablename__ = 'contact_preference'
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), primary_key=True)
    language: Mapped[str] = mapped_column(String(24))
    window_start: Mapped[str | None] = mapped_column(String(5))
    window_end: Mapped[str | None] = mapped_column(String(5))
    place_cipher: Mapped[str | None] = mapped_column(String)
    blocked_channels_json: Mapped[str] = mapped_column(String)
    updated_at: Mapped[str] = mapped_column(String(40))


class ConsentRecord(Base):
    __tablename__ = 'consent_record'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    purpose: Mapped[str] = mapped_column(String(40))
    granted: Mapped[bool] = mapped_column(Boolean)
    recorded_at: Mapped[str] = mapped_column(String(40))
    expires_at: Mapped[str | None] = mapped_column(String(40))
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    event_sequence: Mapped[int] = mapped_column(Integer)


class IracFinancialInput(Base):
    """Dated lender-confirmed financial assumptions, not posted accounting entries."""
    __tablename__ = 'irac_financial_input'
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), primary_key=True)
    as_of_date: Mapped[date] = mapped_column(Date, primary_key=True)
    exposure_paise: Mapped[int] = mapped_column(BigInteger)
    eligible_security_paise: Mapped[int] = mapped_column(BigInteger)
    secured_rate_bps: Mapped[int] = mapped_column(Integer)
    unsecured_rate_bps: Mapped[int] = mapped_column(Integer)
    rate_class: Mapped[str] = mapped_column(String(32))
    confirmed_npa_since: Mapped[date | None] = mapped_column(Date)
    loss_finding_ref: Mapped[str | None] = mapped_column(String(100))
    source_ref: Mapped[str] = mapped_column(String(100))
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    __table_args__ = (CheckConstraint('exposure_paise >= 0 AND eligible_security_paise >= 0 AND eligible_security_paise <= exposure_paise',name='ck_irac_financial_exposure'),
        CheckConstraint('secured_rate_bps BETWEEN 0 AND 10000 AND unsecured_rate_bps BETWEEN 0 AND 10000',name='ck_irac_financial_rates'),)


class DayEndRun(Base):
    __tablename__ = 'day_end_run'
    portfolio_id: Mapped[str] = mapped_column(ForeignKey('portfolio.id'), primary_key=True)
    as_of_date: Mapped[date] = mapped_column(Date, primary_key=True)
    cases_checked: Mapped[int] = mapped_column(Integer)
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    trigger: Mapped[str] = mapped_column(String(16))


class RiskSignal(Base):
    """Synthetic risk inputs for a case; not a live bureau pull."""
    __tablename__ = 'risk_signal'
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), primary_key=True)
    inputs_json: Mapped[str] = mapped_column(String)
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    updated_at: Mapped[str] = mapped_column(String(40))


class RiskAssessment(Base):
    __tablename__ = 'risk_assessment'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    snapshot_id: Mapped[str] = mapped_column(ForeignKey('irac_snapshot.id'))
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    created_at: Mapped[str] = mapped_column(String(40))
    model_version: Mapped[str] = mapped_column(String(64))
    result_json: Mapped[str] = mapped_column(String)


class CreditObservation(Base):
    """Derived synthetic metadata only. No raw transaction rows or enquiry dates."""
    __tablename__ = 'credit_observation'
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), primary_key=True)
    signal_digest: Mapped[str] = mapped_column(String(64))
    metadata_json: Mapped[str] = mapped_column(String)
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    updated_at: Mapped[str] = mapped_column(String(40))


class RiskOverride(Base):
    """Append-only synthetic manager decisions, bound to an assessment baseline."""
    __tablename__ = 'risk_override'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    assessment_id: Mapped[str] = mapped_column(ForeignKey('risk_assessment.id'))
    baseline_digest: Mapped[str] = mapped_column(String(64))
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    created_at: Mapped[str] = mapped_column(String(40))
    event_sequence: Mapped[int] = mapped_column(Integer)
    action: Mapped[str] = mapped_column(String(8))
    score: Mapped[int | None] = mapped_column(Integer)
    tier: Mapped[int | None] = mapped_column(Integer)
    reason: Mapped[str] = mapped_column(String(500))
    __table_args__ = (
        UniqueConstraint('case_id','event_sequence',name='uq_risk_override_sequence'),
        CheckConstraint('score IS NULL OR score BETWEEN 0 AND 100',name='ck_risk_override_score'),
        CheckConstraint('tier IS NULL OR tier BETWEEN 1 AND 3',name='ck_risk_override_tier'),
        CheckConstraint("(action = 'set' AND (score IS NOT NULL OR tier IS NOT NULL)) OR (action = 'clear' AND score IS NULL AND tier IS NULL)",name='ck_risk_override_action'),
    )


class AgentProfile(Base):
    """Field agent coverage, capacity cap, availability, and proximity metadata."""
    __tablename__ = 'agent_profile'
    staff_id: Mapped[str] = mapped_column(ForeignKey('staff.id'), primary_key=True)
    pin_codes_json: Mapped[str] = mapped_column(String, default='[]')
    eligible_classes_json: Mapped[str] = mapped_column(String, default='[]')
    max_open_cases: Mapped[int] = mapped_column(Integer, default=20)
    available: Mapped[bool] = mapped_column(Boolean, default=True)
    base_lat: Mapped[float | None] = mapped_column(Float)
    base_lon: Mapped[float | None] = mapped_column(Float)
    resolution_rate_bps: Mapped[int] = mapped_column(Integer, default=5000)
    updated_at: Mapped[str] = mapped_column(String(40))
    __table_args__ = (
        CheckConstraint('max_open_cases BETWEEN 1 AND 500', name='ck_agent_profile_cap'),
        CheckConstraint('resolution_rate_bps BETWEEN 0 AND 10000', name='ck_agent_profile_rate'),
    )


class CaseAllocation(Base):
    """Stored channel decision and assignment/reassignment explanation per event."""
    __tablename__ = 'case_allocation'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    channel: Mapped[str] = mapped_column(String(32))
    allocation_mode: Mapped[str] = mapped_column(String(24))
    agent_id: Mapped[str | None] = mapped_column(ForeignKey('staff.id'), index=True)
    previous_agent_id: Mapped[str | None] = mapped_column(ForeignKey('staff.id'))
    reason: Mapped[str] = mapped_column(String(500))
    distance_km: Mapped[float | None] = mapped_column(Float)
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    created_at: Mapped[str] = mapped_column(String(40))
    event_sequence: Mapped[int] = mapped_column(Integer)
    __table_args__ = (
        UniqueConstraint('case_id', 'event_sequence', name='uq_case_allocation_sequence'),
    )


class CommunicationLog(Base):
    """All outbound digital/contact attempts, including Compliance Gate blocks."""
    __tablename__ = 'communication_log'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    channel: Mapped[str] = mapped_column(String(16))
    template_stage: Mapped[str] = mapped_column(String(32))
    language: Mapped[str] = mapped_column(String(24))
    status: Mapped[str] = mapped_column(String(24))
    block_reason: Mapped[str | None] = mapped_column(String(300))
    message_preview: Mapped[str] = mapped_column(String(1000))
    borrower_token_id: Mapped[str | None] = mapped_column(String(64))
    attempted_at_ist: Mapped[str] = mapped_column(String(40))
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    event_sequence: Mapped[int] = mapped_column(Integer)


class BorrowerAccessToken(Base):
    """One-time self-cure link and OTP session hashes; no sensitive data stored plaintext."""
    __tablename__ = 'borrower_access_token'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    issued_by_staff_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    token_hash: Mapped[str] = mapped_column(String(64), unique=True)
    otp_hash: Mapped[str | None] = mapped_column(String(64))
    otp_expires_at: Mapped[int | None] = mapped_column(BigInteger)
    otp_attempts: Mapped[int] = mapped_column(Integer, default=0)
    verified_session_hash: Mapped[str | None] = mapped_column(String(64))
    expires_at: Mapped[int] = mapped_column(BigInteger)
    created_at: Mapped[str] = mapped_column(String(40))


class BorrowerActionRequest(Base):
    """Self-service borrower promise, callback, dispute, or pending payment intent."""
    __tablename__ = 'borrower_action_request'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    action_type: Mapped[str] = mapped_column(String(24))
    amount_paise: Mapped[int | None] = mapped_column(BigInteger)
    target_date: Mapped[str | None] = mapped_column(String(32))
    reason_or_note: Mapped[str | None] = mapped_column(String(500))
    status: Mapped[str] = mapped_column(String(24))
    created_at: Mapped[str] = mapped_column(String(40))


class PaymentIntent(Base):
    """Payment intents confirmed only by signed gateway webhook or reconciled cash deposit."""
    __tablename__ = 'payment_intent'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    idempotency_key: Mapped[str] = mapped_column(String(64), unique=True)
    gateway_payment_id: Mapped[str | None] = mapped_column(String(64), unique=True)
    amount_paise: Mapped[int] = mapped_column(BigInteger)
    mode: Mapped[str] = mapped_column(String(24))
    status: Mapped[str] = mapped_column(String(24))
    receipt_no: Mapped[str | None] = mapped_column(String(64))
    settlement_status: Mapped[str] = mapped_column(String(24), default='unsettled')
    settled_paise: Mapped[int | None] = mapped_column(BigInteger)
    created_by: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    created_at: Mapped[str] = mapped_column(String(40))
    confirmed_at: Mapped[str | None] = mapped_column(String(40))
    __table_args__ = (
        CheckConstraint('amount_paise > 0', name='ck_payment_intent_amount'),
        CheckConstraint("status IN ('pending','paid','failed','refunded')", name='ck_payment_intent_status'),
    )


class PaymentAllocation(Base):
    """Per-instalment appropriation record enabling exact refund/failure reversal."""
    __tablename__ = 'payment_allocation'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    payment_id: Mapped[str] = mapped_column(ForeignKey('payment_intent.id'), index=True)
    instalment_id: Mapped[str] = mapped_column(ForeignKey('instalment.id'), index=True)
    principal_applied_paise: Mapped[int] = mapped_column(BigInteger)
    interest_applied_paise: Mapped[int] = mapped_column(BigInteger)


class PromiseToPay(Base):
    """Borrower promise-to-pay commitment tracked across day-end runs."""
    __tablename__ = 'promise_to_pay'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    amount_paise: Mapped[int] = mapped_column(BigInteger)
    due_date: Mapped[date] = mapped_column(Date)
    channel: Mapped[str] = mapped_column(String(24))
    status: Mapped[str] = mapped_column(String(16))
    escalated_task_id: Mapped[str | None] = mapped_column(String(64))
    actor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    created_at: Mapped[str] = mapped_column(String(40))
    resolved_at: Mapped[str | None] = mapped_column(String(40))
    __table_args__ = (
        CheckConstraint('amount_paise > 0', name='ck_ptp_amount'),
        CheckConstraint("status IN ('open','kept','broken')", name='ck_ptp_status'),
    )


class DisputeRecord(Base):
    """Borrower grievance/dispute with SLA routing and compliance pause."""
    __tablename__ = 'dispute_record'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    dispute_type: Mapped[str] = mapped_column(String(32))
    description: Mapped[str] = mapped_column(String(500))
    attachment_ref: Mapped[str | None] = mapped_column(String(200))
    owner_role: Mapped[str] = mapped_column(String(16))
    sla_due_date: Mapped[date] = mapped_column(Date)
    lender_sla_due_date: Mapped[date | None] = mapped_column(Date)
    status: Mapped[str] = mapped_column(String(16))
    resolution_note: Mapped[str | None] = mapped_column(String(500))
    created_by: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    created_at: Mapped[str] = mapped_column(String(40))
    resolved_at: Mapped[str | None] = mapped_column(String(40))


class FieldVisit(Base):
    """GPS-verified field visit evidence pack; stores photo refs only (no biometrics)."""
    __tablename__ = 'field_visit'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    agent_id: Mapped[str] = mapped_column(ForeignKey('staff.id'), index=True)
    client_event_id: Mapped[str] = mapped_column(String(64), unique=True)
    device_time: Mapped[str] = mapped_column(String(40))
    server_time: Mapped[str] = mapped_column(String(40))
    lat: Mapped[float] = mapped_column(Float)
    lon: Mapped[float] = mapped_column(Float)
    distance_km: Mapped[float | None] = mapped_column(Float)
    geofence_verified: Mapped[str] = mapped_column(String(16))
    consent_selfie: Mapped[bool] = mapped_column(Boolean, default=False)
    selfie_ref: Mapped[str | None] = mapped_column(String(200))
    recording_intimated: Mapped[bool] = mapped_column(Boolean, default=False)
    outcome: Mapped[str] = mapped_column(String(32))
    third_party_guard_ack: Mapped[bool] = mapped_column(Boolean, default=True)
    review_status: Mapped[str] = mapped_column(String(16), default='pending')
    review_note: Mapped[str | None] = mapped_column(String(300))
    evidence_hash: Mapped[str] = mapped_column(String(64))
    created_at: Mapped[str] = mapped_column(String(40))


class BorrowerNote(Base):
    """Immutable original typed/voice borrower statement + translation and sentiment."""
    __tablename__ = 'borrower_note'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    visit_id: Mapped[str | None] = mapped_column(ForeignKey('field_visit.id'))
    author_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    language: Mapped[str] = mapped_column(String(24))
    original_text: Mapped[str] = mapped_column(String(1000))
    audio_ref: Mapped[str | None] = mapped_column(String(200))
    original_transcript: Mapped[str | None] = mapped_column(String(1000))
    translated_text: Mapped[str | None] = mapped_column(String(1000))
    reason_tag: Mapped[str] = mapped_column(String(32))
    sentiment: Mapped[str] = mapped_column(String(16), default='neutral')
    created_at: Mapped[str] = mapped_column(String(40))


class BorrowerNoteVersion(Base):
    """Append-only transcript/note edit history; never overwrites original audio or transcript."""
    __tablename__ = 'borrower_note_version'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    note_id: Mapped[str] = mapped_column(ForeignKey('borrower_note.id'), index=True)
    version: Mapped[int] = mapped_column(Integer)
    edited_text: Mapped[str] = mapped_column(String(1000))
    editor_id: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    edit_reason: Mapped[str] = mapped_column(String(300))
    created_at: Mapped[str] = mapped_column(String(40))


class RuleConfigVersion(Base):
    """Maker-checker versioned policy & threshold library (M14)."""
    __tablename__ = 'rule_config_version'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    portfolio_id: Mapped[str] = mapped_column(ForeignKey('portfolio.id'), index=True)
    version: Mapped[int] = mapped_column(Integer)
    status: Mapped[str] = mapped_column(String(24))
    config_json: Mapped[str] = mapped_column(String)
    impact_summary: Mapped[str] = mapped_column(String(500))
    proposed_by: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    approved_by: Mapped[str | None] = mapped_column(ForeignKey('staff.id'))
    created_at: Mapped[str] = mapped_column(String(40))
    approved_at: Mapped[str | None] = mapped_column(String(40))


class ModelVersionRecord(Base):
    """Champion-challenger risk model governance & drift records (M13)."""
    __tablename__ = 'model_version_record'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    portfolio_id: Mapped[str] = mapped_column(ForeignKey('portfolio.id'), index=True)
    name: Mapped[str] = mapped_column(String(80))
    role: Mapped[str] = mapped_column(String(24))
    weights_json: Mapped[str] = mapped_column(String)
    lift_top30_pct: Mapped[float] = mapped_column(Float, default=64.0)
    drift_status: Mapped[str] = mapped_column(String(24), default='stable')
    status: Mapped[str] = mapped_column(String(24))
    proposed_by: Mapped[str] = mapped_column(ForeignKey('staff.id'))
    approved_by: Mapped[str | None] = mapped_column(ForeignKey('staff.id'))
    created_at: Mapped[str] = mapped_column(String(40))


class BureauUpdateItem(Base):
    """Fortnightly (15th and month-end) bureau reporting queue item (M12.12)."""
    __tablename__ = 'bureau_update_item'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    case_id: Mapped[str] = mapped_column(ForeignKey('recovery_case.id'), index=True)
    cutoff_date: Mapped[date] = mapped_column(Date)
    current_class: Mapped[str] = mapped_column(String(32))
    arrears_paise: Mapped[int] = mapped_column(BigInteger)
    has_open_bureau_dispute: Mapped[bool] = mapped_column(Boolean, default=False)
    status: Mapped[str] = mapped_column(String(24), default='queued')
    created_at: Mapped[str] = mapped_column(String(40))


class RetentionPolicy(Base):
    """Configurable data retention and scheduled purge audit log (M12.8)."""
    __tablename__ = 'retention_policy'
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    portfolio_id: Mapped[str] = mapped_column(ForeignKey('portfolio.id'), index=True)
    data_type: Mapped[str] = mapped_column(String(40))
    retention_days: Mapped[int] = mapped_column(Integer)
    last_run_at: Mapped[str | None] = mapped_column(String(40))
    purged_count: Mapped[int] = mapped_column(Integer, default=0)
