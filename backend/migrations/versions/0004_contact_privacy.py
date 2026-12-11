"""Add case-scoped encrypted contacts, preferences and consent records."""
from alembic import op
import sqlalchemy as sa
revision = '0004'
down_revision = '0003'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table('case_contact',
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), primary_key=True),
        sa.Column('name_cipher', sa.String(), nullable=False),
        sa.Column('phone_cipher', sa.String(), nullable=False),
        sa.Column('address_cipher', sa.String(), nullable=False))
    op.create_table('contact_preference',
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), primary_key=True),
        sa.Column('language', sa.String(24), nullable=False),
        sa.Column('window_start', sa.String(5)), sa.Column('window_end', sa.String(5)),
        sa.Column('place_cipher', sa.String()), sa.Column('blocked_channels_json', sa.String(), nullable=False),
        sa.Column('updated_at', sa.String(40), nullable=False))
    op.create_table('consent_record',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('purpose', sa.String(40), nullable=False), sa.Column('granted', sa.Boolean(), nullable=False),
        sa.Column('recorded_at', sa.String(40), nullable=False), sa.Column('expires_at', sa.String(40)),
        sa.Column('actor_id', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('event_sequence', sa.Integer(), nullable=False))
    op.create_index('ix_consent_record_case_id', 'consent_record', ['case_id'])


def downgrade():
    op.drop_index('ix_consent_record_case_id', table_name='consent_record')
    op.drop_table('consent_record')
    op.drop_table('contact_preference')
    op.drop_table('case_contact')
