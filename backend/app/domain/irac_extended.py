"""Facility-level ordinary term-loan prototype, not regulatory reporting.
Calendar ageing uses observed NPA entry, or lender-confirmed entry supplied with inputs.
Provision estimates require dated reconciled balances, not arrears or guessed collateral.
"""
from dataclasses import dataclass
from datetime import date
from calendar import monthrange
from app.domain.irac import classify_day_end, IracClass

RULE_VERSION = 'term-loan-ageing-v2'
NPA_CLASSES = frozenset(('Sub-standard','Doubtful D1','Doubtful D2','Doubtful D3','Loss'))
CLASSES = ('Standard','SMA-0','SMA-1','SMA-2', 'Sub-standard','Doubtful D1','Doubtful D2','Doubtful D3','Loss')


def add_months(day, months):
    y,m=divmod(day.year*12+day.month-1+months,12)
    return date(y,m+1,min(day.day,monthrange(y,m+1)[1]))


def ageing_months(lender_type, layer):
    if lender_type=='bank': return 12
    if lender_type=='nbfc':
        key=(layer or '').strip().lower().replace('_','-')
        if key in ('base','bl','base layer','nbfc-bl'): return 18
        if key in ('middle','upper','ml','ul','middle layer','upper layer','nbfc-ml','nbfc-ul'): return 12
    return None


@dataclass(frozen=True)
class Ageing:
    current_class: str
    npa_since: date | None
    doubtful_since: date | None
    age_basis: str


def classify_extended(balances, as_of, *, lender_type, layer=None, previous_class='Standard',
                      npa_since=None, age_basis='observed', loss_identified=False, confirmed_npa_since=None):
    if previous_class not in CLASSES: raise ValueError('Unsupported previous class')
    base=classify_day_end(balances,as_of,previous_class=IracClass.SUBSTANDARD if previous_class in NPA_CLASSES else IracClass.STANDARD)
    if previous_class=='Loss' or loss_identified:
        # Loss is a lender/auditor finding, not a time threshold. No automatic write-off/upgrade.
        return base, Ageing('Loss',npa_since or confirmed_npa_since or as_of,None,'lender_loss_finding')
    if base.current_class.value not in NPA_CLASSES:
        return base,Ageing(base.current_class.value,None,None,'not_npa')
    if confirmed_npa_since is not None:
        if confirmed_npa_since>as_of: raise ValueError('NPA start cannot be after snapshot date')
        npa_since=confirmed_npa_since;age_basis='lender_confirmed'
    if npa_since is None:
        npa_since=as_of;age_basis='observed'
    if npa_since>as_of: raise ValueError('NPA start cannot be after snapshot date')
    months=ageing_months(lender_type,layer)
    if months is None:
        return base,Ageing(previous_class if previous_class in NPA_CLASSES else 'Sub-standard',npa_since,None,'layer_unconfirmed')
    # The cited directions use a sub-standard period not exceeding 12/18 months;
    # doubtful starts on the following day for this dated prototype convention.
    from datetime import timedelta
    doubtful_start=add_months(npa_since,months)+timedelta(days=1)
    if as_of<doubtful_start:
        return base,Ageing('Sub-standard',npa_since,None,age_basis)
    stage='Doubtful D1' if as_of<=add_months(doubtful_start,12) else 'Doubtful D2' if as_of<=add_months(doubtful_start,36) else 'Doubtful D3'
    return base,Ageing(stage,npa_since,doubtful_start,age_basis)


def estimate_provision(cls, exposure, security, secured_rate_bps, unsecured_rate_bps):
    """Lender-supplied rates (basis points); round total half-up to integer paise."""
    values=(exposure,security,secured_rate_bps,unsecured_rate_bps)
    if any(type(v) is not int or v<0 for v in values) or security>exposure or max(secured_rate_bps,unsecured_rate_bps)>10000:
        raise ValueError('Invalid reconciled exposure, eligible security or rates')
    if cls=='Loss' and (secured_rate_bps,unsecured_rate_bps)!=(10000,10000):
        raise ValueError('Loss requires a 100% estimate')
    return (security*secured_rate_bps+(exposure-security)*unsecured_rate_bps+5000)//10000
