"""Extend snapshots; store dated provision inputs and day-end run markers."""
from alembic import op
import sqlalchemy as sa
revision='0005'
down_revision='0004'
branch_labels=None
depends_on=None

FIELDS=[('npa_since',sa.Date()),('doubtful_since',sa.Date()),('age_basis',sa.String(32)),('provision_estimate_paise',sa.BigInteger()),('interest_suspense_estimate_paise',sa.BigInteger()),('estimate_status',sa.String(40))]
OLD="current_class IN ('Standard','SMA-0','SMA-1','SMA-2','Sub-standard')"
NEW="current_class IN ('Standard','SMA-0','SMA-1','SMA-2','Sub-standard','Doubtful D1','Doubtful D2','Doubtful D3','Loss')"

def upgrade():
    with op.batch_alter_table('irac_snapshot') as batch:
        batch.drop_constraint('ck_irac_baseline_class',type_='check')
        batch.create_check_constraint('ck_irac_extended_class',NEW)
        for name,typ in FIELDS:batch.add_column(sa.Column(name,typ,nullable=True))
    op.create_table('irac_financial_input',
        sa.Column('case_id',sa.String(64),sa.ForeignKey('recovery_case.id'),primary_key=True),
        sa.Column('as_of_date',sa.Date(),primary_key=True),
        sa.Column('exposure_paise',sa.BigInteger(),nullable=False),sa.Column('eligible_security_paise',sa.BigInteger(),nullable=False),
        sa.Column('secured_rate_bps',sa.Integer(),nullable=False),sa.Column('unsecured_rate_bps',sa.Integer(),nullable=False),
        sa.Column('rate_class',sa.String(32),nullable=False),sa.Column('confirmed_npa_since',sa.Date()),
        sa.Column('loss_finding_ref',sa.String(100)),sa.Column('source_ref',sa.String(100),nullable=False),
        sa.Column('actor_id',sa.String(64),sa.ForeignKey('staff.id'),nullable=False),
        sa.CheckConstraint('exposure_paise >= 0 AND eligible_security_paise >= 0 AND eligible_security_paise <= exposure_paise',name='ck_irac_financial_exposure'),
        sa.CheckConstraint('secured_rate_bps BETWEEN 0 AND 10000 AND unsecured_rate_bps BETWEEN 0 AND 10000',name='ck_irac_financial_rates'))
    op.create_table('day_end_run',sa.Column('portfolio_id',sa.String(64),sa.ForeignKey('portfolio.id'),primary_key=True),
        sa.Column('as_of_date',sa.Date(),primary_key=True),sa.Column('cases_checked',sa.Integer(),nullable=False),
        sa.Column('actor_id',sa.String(64),sa.ForeignKey('staff.id'),nullable=False),sa.Column('trigger',sa.String(16),nullable=False))

def downgrade():
    # Old application cannot represent new classes; refuse destructive downgrade.
    if op.get_bind().execute(sa.text("SELECT count(*) FROM irac_snapshot WHERE current_class IN ('Doubtful D1','Doubtful D2','Doubtful D3','Loss')")).scalar():
        raise RuntimeError('Back up and restore the pre-0005 database instead of downgrading extended classifications')
    op.drop_table('day_end_run');op.drop_table('irac_financial_input')
    with op.batch_alter_table('irac_snapshot') as batch:
        batch.drop_constraint('ck_irac_extended_class',type_='check')
        batch.create_check_constraint('ck_irac_baseline_class',OLD)
        for name,_ in FIELDS:batch.drop_column(name)
