"""Store synthetic risk inputs and assessments separately from IRAC."""
from alembic import op
import sqlalchemy as sa
revision='0006'
down_revision='0005'
branch_labels=None
depends_on=None


def upgrade():
    op.create_table('risk_signal',
        sa.Column('case_id',sa.String(64),sa.ForeignKey('recovery_case.id'),primary_key=True),
        sa.Column('inputs_json',sa.String(),nullable=False),
        sa.Column('actor_id',sa.String(64),sa.ForeignKey('staff.id'),nullable=False),
        sa.Column('updated_at',sa.String(40),nullable=False))
    op.create_table('risk_assessment',
        sa.Column('id',sa.String(64),primary_key=True),
        sa.Column('case_id',sa.String(64),sa.ForeignKey('recovery_case.id'),nullable=False),
        sa.Column('snapshot_id',sa.String(64),sa.ForeignKey('irac_snapshot.id'),nullable=False),
        sa.Column('actor_id',sa.String(64),sa.ForeignKey('staff.id'),nullable=False),
        sa.Column('created_at',sa.String(40),nullable=False),
        sa.Column('model_version',sa.String(64),nullable=False),
        sa.Column('result_json',sa.String(),nullable=False))
    op.create_index('ix_risk_assessment_case_id','risk_assessment',['case_id'])


def downgrade():
    op.drop_index('ix_risk_assessment_case_id',table_name='risk_assessment')
    op.drop_table('risk_assessment')
    op.drop_table('risk_signal')
