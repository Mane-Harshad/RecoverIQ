"""Centralized compliance log, borrower one-time OTP tokens, and self-cure actions (M8, M12.1)."""
from alembic import op
import sqlalchemy as sa

revision = '0010'
down_revision = '0009'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        'communication_log',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('channel', sa.String(16), nullable=False),
        sa.Column('template_stage', sa.String(32), nullable=False),
        sa.Column('language', sa.String(24), nullable=False),
        sa.Column('status', sa.String(24), nullable=False),
        sa.Column('block_reason', sa.String(300), nullable=True),
        sa.Column('message_preview', sa.String(1000), nullable=False),
        sa.Column('borrower_token_id', sa.String(64), nullable=True),
        sa.Column('attempted_at_ist', sa.String(40), nullable=False),
        sa.Column('actor_id', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('event_sequence', sa.Integer(), nullable=False),
    )
    op.create_index('ix_communication_log_case_id', 'communication_log', ['case_id'])

    op.create_table(
        'borrower_access_token',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('issued_by_staff_id', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('token_hash', sa.String(64), nullable=False, unique=True),
        sa.Column('otp_hash', sa.String(64), nullable=True),
        sa.Column('otp_expires_at', sa.BigInteger(), nullable=True),
        sa.Column('otp_attempts', sa.Integer(), nullable=False, server_default='0'),
        sa.Column('verified_session_hash', sa.String(64), nullable=True),
        sa.Column('expires_at', sa.BigInteger(), nullable=False),
        sa.Column('created_at', sa.String(40), nullable=False),
    )
    op.create_index('ix_borrower_access_token_case_id', 'borrower_access_token', ['case_id'])

    op.create_table(
        'borrower_action_request',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('action_type', sa.String(24), nullable=False),
        sa.Column('amount_paise', sa.BigInteger(), nullable=True),
        sa.Column('target_date', sa.String(32), nullable=True),
        sa.Column('reason_or_note', sa.String(500), nullable=True),
        sa.Column('status', sa.String(24), nullable=False),
        sa.Column('created_at', sa.String(40), nullable=False),
    )
    op.create_index('ix_borrower_action_request_case_id', 'borrower_action_request', ['case_id'])


def downgrade():
    op.drop_index('ix_borrower_action_request_case_id', table_name='borrower_action_request')
    op.drop_table('borrower_action_request')
    op.drop_index('ix_borrower_access_token_case_id', table_name='borrower_access_token')
    op.drop_table('borrower_access_token')
    op.drop_index('ix_communication_log_case_id', table_name='communication_log')
    op.drop_table('communication_log')
