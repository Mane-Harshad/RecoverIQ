"""Field visits, geofencing, offline idempotent sync, and immutable multilingual notes (M6, M7)."""
from alembic import op
import sqlalchemy as sa

revision = '0012'
down_revision = '0011'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        'field_visit',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('agent_id', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('client_event_id', sa.String(64), nullable=False, unique=True),
        sa.Column('device_time', sa.String(40), nullable=False),
        sa.Column('server_time', sa.String(40), nullable=False),
        sa.Column('lat', sa.Float(), nullable=False),
        sa.Column('lon', sa.Float(), nullable=False),
        sa.Column('distance_km', sa.Float(), nullable=True),
        sa.Column('geofence_verified', sa.String(16), nullable=False),
        sa.Column('consent_selfie', sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column('selfie_ref', sa.String(200), nullable=True),
        sa.Column('recording_intimated', sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column('outcome', sa.String(32), nullable=False),
        sa.Column('third_party_guard_ack', sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column('review_status', sa.String(16), nullable=False, server_default='pending'),
        sa.Column('review_note', sa.String(300), nullable=True),
        sa.Column('evidence_hash', sa.String(64), nullable=False),
        sa.Column('created_at', sa.String(40), nullable=False),
    )
    op.create_index('ix_field_visit_case_id', 'field_visit', ['case_id'])
    op.create_index('ix_field_visit_agent_id', 'field_visit', ['agent_id'])

    op.create_table(
        'borrower_note',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('visit_id', sa.String(64), sa.ForeignKey('field_visit.id'), nullable=True),
        sa.Column('author_id', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('language', sa.String(24), nullable=False),
        sa.Column('original_text', sa.String(1000), nullable=False),
        sa.Column('audio_ref', sa.String(200), nullable=True),
        sa.Column('original_transcript', sa.String(1000), nullable=True),
        sa.Column('translated_text', sa.String(1000), nullable=True),
        sa.Column('reason_tag', sa.String(32), nullable=False),
        sa.Column('sentiment', sa.String(16), nullable=False, server_default='neutral'),
        sa.Column('created_at', sa.String(40), nullable=False),
    )
    op.create_index('ix_borrower_note_case_id', 'borrower_note', ['case_id'])

    op.create_table(
        'borrower_note_version',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('note_id', sa.String(64), sa.ForeignKey('borrower_note.id'), nullable=False),
        sa.Column('version', sa.Integer(), nullable=False),
        sa.Column('edited_text', sa.String(1000), nullable=False),
        sa.Column('editor_id', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('edit_reason', sa.String(300), nullable=False),
        sa.Column('created_at', sa.String(40), nullable=False),
    )
    op.create_index('ix_borrower_note_version_note_id', 'borrower_note_version', ['note_id'])


def downgrade():
    op.drop_index('ix_borrower_note_version_note_id', table_name='borrower_note_version')
    op.drop_table('borrower_note_version')
    op.drop_index('ix_borrower_note_case_id', table_name='borrower_note')
    op.drop_table('borrower_note')
    op.drop_index('ix_field_visit_agent_id', table_name='field_visit')
    op.drop_index('ix_field_visit_case_id', table_name='field_visit')
    op.drop_table('field_visit')
