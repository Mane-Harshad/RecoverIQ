"""Maker-checker rules, model governance, fortnightly bureau queue, and retention (M12-M14)."""
from alembic import op
import sqlalchemy as sa

revision = '0013'
down_revision = '0012'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        'rule_config_version',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('portfolio_id', sa.String(64), sa.ForeignKey('portfolio.id'), nullable=False),
        sa.Column('version', sa.Integer(), nullable=False),
        sa.Column('status', sa.String(24), nullable=False),
        sa.Column('config_json', sa.String(), nullable=False),
        sa.Column('impact_summary', sa.String(500), nullable=False),
        sa.Column('proposed_by', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('approved_by', sa.String(64), sa.ForeignKey('staff.id'), nullable=True),
        sa.Column('created_at', sa.String(40), nullable=False),
        sa.Column('approved_at', sa.String(40), nullable=True),
    )
    op.create_index('ix_rule_config_version_portfolio_id', 'rule_config_version', ['portfolio_id'])

    op.create_table(
        'model_version_record',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('portfolio_id', sa.String(64), sa.ForeignKey('portfolio.id'), nullable=False),
        sa.Column('name', sa.String(80), nullable=False),
        sa.Column('role', sa.String(24), nullable=False),
        sa.Column('weights_json', sa.String(), nullable=False),
        sa.Column('lift_top30_pct', sa.Float(), nullable=False, server_default='64.0'),
        sa.Column('drift_status', sa.String(24), nullable=False, server_default='stable'),
        sa.Column('status', sa.String(24), nullable=False),
        sa.Column('proposed_by', sa.String(64), sa.ForeignKey('staff.id'), nullable=False),
        sa.Column('approved_by', sa.String(64), sa.ForeignKey('staff.id'), nullable=True),
        sa.Column('created_at', sa.String(40), nullable=False),
    )
    op.create_index('ix_model_version_record_portfolio_id', 'model_version_record', ['portfolio_id'])

    op.create_table(
        'bureau_update_item',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('case_id', sa.String(64), sa.ForeignKey('recovery_case.id'), nullable=False),
        sa.Column('cutoff_date', sa.Date(), nullable=False),
        sa.Column('current_class', sa.String(32), nullable=False),
        sa.Column('arrears_paise', sa.BigInteger(), nullable=False),
        sa.Column('has_open_bureau_dispute', sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column('status', sa.String(24), nullable=False, server_default='queued'),
        sa.Column('created_at', sa.String(40), nullable=False),
    )
    op.create_index('ix_bureau_update_item_case_id', 'bureau_update_item', ['case_id'])

    op.create_table(
        'retention_policy',
        sa.Column('id', sa.String(64), primary_key=True),
        sa.Column('portfolio_id', sa.String(64), sa.ForeignKey('portfolio.id'), nullable=False),
        sa.Column('data_type', sa.String(40), nullable=False),
        sa.Column('retention_days', sa.Integer(), nullable=False),
        sa.Column('last_run_at', sa.String(40), nullable=True),
        sa.Column('purged_count', sa.Integer(), nullable=False, server_default='0'),
    )
    op.create_index('ix_retention_policy_portfolio_id', 'retention_policy', ['portfolio_id'])


def downgrade():
    op.drop_index('ix_retention_policy_portfolio_id', table_name='retention_policy')
    op.drop_table('retention_policy')
    op.drop_index('ix_bureau_update_item_case_id', table_name='bureau_update_item')
    op.drop_table('bureau_update_item')
    op.drop_index('ix_model_version_record_portfolio_id', table_name='model_version_record')
    op.drop_table('model_version_record')
    op.drop_index('ix_rule_config_version_portfolio_id', table_name='rule_config_version')
    op.drop_table('rule_config_version')
