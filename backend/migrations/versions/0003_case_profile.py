"""Case routing metadata; existing cases remain intact."""
from alembic import op
import sqlalchemy as sa

revision = '0003'
down_revision = '0002'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table('case_profile',
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), primary_key=True),
        sa.Column('city', sa.String(80), nullable=False),
        sa.Column('state', sa.String(80), nullable=False),
        sa.Column('pin_code', sa.String(6), nullable=False),
        sa.Column('language', sa.String(24), nullable=False))


def downgrade():
    op.drop_table('case_profile')
