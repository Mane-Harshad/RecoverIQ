"""Payments ledger, instalment appropriation, promises-to-pay, and dispute SLA tables (M9, M10)."""
from alembic import op
import sqlalchemy as sa

revision = '0011'
down_revision = '0010'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        'payment_intent',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('idempotency_key', sa.String(64), nullable=False, unique=True),
        sa.Column('gateway_payment_id', sa.String(64), nullable=True, unique=True),
        sa.Column('amount_paise', sa.BigInteger(), nullable=False),
        sa.Column('mode', sa.String(24), nullable=False),
        sa.Column('status', sa.String(24), nullable=False),
        sa.Column('receipt_no', sa.String(64), nullable=True),
        sa.Column('settlement_status', sa.String(24), nullable=False, server_default='unsettled'),
        sa.Column('settled_paise', sa.BigInteger(), nullable=True),
        sa.Column('created_by', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('created_at', sa.String(40), nullable=False),
        sa.Column('confirmed_at', sa.String(40), nullable=True),
        sa.CheckConstraint('amount_paise > 0', name='ck_payment_intent_amount'),
        sa.CheckConstraint("status IN ('pending','paid','failed','refunded')", name='ck_payment_intent_status'),
    )
    op.create_index('ix_payment_intent_case_id', 'payment_intent', ['case_id'])

    op.create_table(
        'payment_allocation',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('payment_id', sa.String(64), sa.ForeignKey('payment_intent.id'), nullable=False),
        sa.Column('instalment_id', sa.String(64), sa.ForeignKey('instalment.id'), nullable=False),
        sa.Column('principal_applied_paise', sa.BigInteger(), nullable=False),
        sa.Column('interest_applied_paise', sa.BigInteger(), nullable=False),
    )
    op.create_index('ix_payment_allocation_payment_id', 'payment_allocation', ['payment_id'])
    op.create_index('ix_payment_allocation_instalment_id', 'payment_allocation', ['instalment_id'])

    op.create_table(
        'promise_to_pay',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('amount_paise', sa.BigInteger(), nullable=False),
        sa.Column('due_date', sa.Date(), nullable=False),
        sa.Column('channel', sa.String(24), nullable=False),
        sa.Column('status', sa.String(16), nullable=False),
        sa.Column('escalated_task_id', sa.String(64), nullable=True),
        sa.Column('actor_id', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('created_at', sa.String(40), nullable=False),
        sa.Column('resolved_at', sa.String(40), nullable=True),
        sa.CheckConstraint('amount_paise > 0', name='ck_ptp_amount'),
        sa.CheckConstraint("status IN ('open','kept','broken')", name='ck_ptp_status'),
    )
    op.create_index('ix_promise_to_pay_case_id', 'promise_to_pay', ['case_id'])

    op.create_table(
        'dispute_record',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('dispute_type', sa.String(32), nullable=False),
        sa.Column('description', sa.String(500), nullable=False),
        sa.Column('attachment_ref', sa.String(200), nullable=True),
        sa.Column('owner_role', sa.String(16), nullable=False),
        sa.Column('sla_due_date', sa.Date(), nullable=False),
        sa.Column('lender_sla_due_date', sa.Date(), nullable=True),
        sa.Column('status', sa.String(16), nullable=False),
        sa.Column('resolution_note', sa.String(500), nullable=True),
        sa.Column('created_by', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('created_at', sa.String(40), nullable=False),
        sa.Column('resolved_at', sa.String(40), nullable=True),
    )
    op.create_index('ix_dispute_record_case_id', 'dispute_record', ['case_id'])


def downgrade():
    op.drop_index('ix_dispute_record_case_id', table_name='dispute_record')
    op.drop_table('dispute_record')
    op.drop_index('ix_promise_to_pay_case_id', table_name='promise_to_pay')
    op.drop_table('promise_to_pay')
    op.drop_index('ix_payment_allocation_instalment_id', table_name='payment_allocation')
    op.drop_index('ix_payment_allocation_payment_id', table_name='payment_allocation')
    op.drop_table('payment_allocation')
    op.drop_index('ix_payment_intent_case_id', table_name='payment_intent')
    op.drop_table('payment_intent')
