"""Agent capacity/coverage profiles and allocation decision explanations (M5)."""
from alembic import op
import sqlalchemy as sa

revision = '0009'
down_revision = '0008'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        'agent_profile',
        sa.Column('staff_id', sa.String(64), sa.ForeignKey('staff.id'), primary_key=True),
        sa.Column('pin_codes_json', sa.String(), nullable=False, server_default='[]'),
        sa.Column('eligible_classes_json', sa.String(), nullable=False, server_default='[]'),
        sa.Column('max_open_cases', sa.Integer(), nullable=False, server_default='20'),
        sa.Column('available', sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column('base_lat', sa.Float(), nullable=True),
        sa.Column('base_lon', sa.Float(), nullable=True),
        sa.Column('resolution_rate_bps', sa.Integer(), nullable=False, server_default='5000'),
        sa.Column('updated_at', sa.String(40), nullable=False),
        sa.CheckConstraint('max_open_cases BETWEEN 1 AND 500', name='ck_agent_profile_cap'),
        sa.CheckConstraint('resolution_rate_bps BETWEEN 0 AND 10000', name='ck_agent_profile_rate'),
    )
    op.create_table(
        'case_allocation',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('channel', sa.String(32), nullable=False),
        sa.Column('allocation_mode', sa.String(24), nullable=False),
        sa.Column('agent_id', sa.String(64), sa.ForeignKey('staff.id'), nullable=True),
        sa.Column('previous_agent_id', sa.String(64), sa.ForeignKey('staff.id'), nullable=True),
        sa.Column('reason', sa.String(500), nullable=False),
        sa.Column('distance_km', sa.Float(), nullable=True),
        sa.Column('actor_id', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('created_at', sa.String(40), nullable=False),
        sa.Column('event_sequence', sa.Integer(), nullable=False),
        sa.UniqueConstraint('case_id', 'event_sequence', name='uq_case_allocation_sequence'),
    )
    op.create_index('ix_case_allocation_case_id', 'case_allocation', ['case_id'])
    op.create_index('ix_case_allocation_agent_id', 'case_allocation', ['agent_id'])


def downgrade():
    op.drop_index('ix_case_allocation_agent_id', table_name='case_allocation')
    op.drop_index('ix_case_allocation_case_id', table_name='case_allocation')
    op.drop_table('case_allocation')
    op.drop_table('agent_profile')
