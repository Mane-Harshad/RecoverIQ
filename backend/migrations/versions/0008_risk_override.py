"""Append-only manager override decisions; existing assessments stay unchanged."""
from alembic import op
import sqlalchemy as sa
revision='0008'
down_revision='0007'
branch_labels=None
depends_on=None


def upgrade():
    op.create_table('risk_override',
        sa.Column('id',sa.String(64),primary_key=True),
        sa.Column('case_id',sa.String(64),sa.ForeignKey('recovery_case.id'),nullable=False),
        sa.Column('assessment_id',sa.String(64),sa.ForeignKey('risk_assessment.id'),nullable=False),
        sa.Column('baseline_digest',sa.String(64),nullable=False),
        sa.Column('actor_id',sa.String(64),sa.ForeignKey('staff.id'),nullable=False),
        sa.Column('created_at',sa.String(40),nullable=False),
        sa.Column('event_sequence',sa.Integer(),nullable=False),
        sa.Column('action',sa.String(8),nullable=False),
        sa.Column('score',sa.Integer(),nullable=True),
        sa.Column('tier',sa.Integer(),nullable=True),
        sa.Column('reason',sa.String(500),nullable=False),
        sa.UniqueConstraint('case_id','event_sequence',name='uq_risk_override_sequence'),
        sa.CheckConstraint('score IS NULL OR score BETWEEN 0 AND 100',name='ck_risk_override_score'),
        sa.CheckConstraint('tier IS NULL OR tier BETWEEN 1 AND 3',name='ck_risk_override_tier'),
        sa.CheckConstraint("(action = 'set' AND (score IS NOT NULL OR tier IS NOT NULL)) OR (action = 'clear' AND score IS NULL AND tier IS NULL)",name='ck_risk_override_action'))
    op.create_index('ix_risk_override_case_id','risk_override',['case_id'])


def downgrade():
    op.drop_index('ix_risk_override_case_id',table_name='risk_override')
    op.drop_table('risk_override')
