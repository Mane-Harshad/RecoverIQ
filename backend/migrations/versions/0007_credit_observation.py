"""Persist provenance and derived synthetic credit summaries."""
from alembic import op
import sqlalchemy as sa
revision='0007'
down_revision='0006'
branch_labels=None
depends_on=None


def upgrade():
    op.create_table('credit_observation',
        sa.Column('case_id',sa.String(64),sa.ForeignKey('recovery_case.id'),primary_key=True),
        sa.Column('signal_digest',sa.String(64),nullable=False),
        sa.Column('metadata_json',sa.String(),nullable=False),
        sa.Column('actor_id',sa.String(64),sa.ForeignKey('staff.id'),nullable=False),
        sa.Column('updated_at',sa.String(40),nullable=False))


def downgrade():
    op.drop_table('credit_observation')
