"""Synthetic credit adapter and deterministic daily-statement summaries.
Never accept real statements or make external requests in this development phase.
"""
from collections import defaultdict
from datetime import date, timedelta
from decimal import Decimal
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field, model_validator
from app.domain.risk import SyntheticSignals

VERSION = 'synthetic-credit-v1'

class DailyStatement(BaseModel):
    model_config = ConfigDict(extra='forbid')
    day: date
    closing_balance_paise: int = Field(strict=True, ge=0, le=10**12)
    cheque_returns: int = Field(default=0, strict=True, ge=0, le=100)
    nach_returns: int = Field(default=0, strict=True, ge=0, le=100)
    salary_credit: bool = Field(strict=True)
    other_emi_debits: int = Field(default=0, strict=True, ge=0, le=100)

class CreditImport(BaseModel):
    model_config = ConfigDict(extra='forbid')
    source: Literal['synthetic','bureau_api','account_aggregator'] = 'synthetic'
    signals: SyntheticSignals
    enquiry_dates: list[date] | None = Field(default=None, max_length=1000)
    statement: list[DailyStatement] | None = Field(default=None, max_length=90)
    salary_expected: bool | None = Field(default=None, strict=True)
    bureau_no_history: bool = Field(default=False, strict=True)

    @model_validator(mode='after')
    def consistent(self):
        s=self.signals
        if self.bureau_no_history and s.bureau_score is not None:
            raise ValueError('No-history and a score are mutually exclusive')
        if self.enquiry_dates is not None:
            if s.enquiries_90d is not None or any(d>s.observed_on for d in self.enquiry_dates):
                raise ValueError('Supply dated enquiries only, not a conflicting counter or future date')
        if self.statement is None and self.salary_expected is not None:
            raise ValueError('Salary expectation requires a statement')
        if self.statement is not None:
            if any(getattr(s,k) is not None for k in ('bounces_90d','balance_emi_ratio','missed_salary_months','post_salary_dip')):
                raise ValueError('Do not mix manually supplied and derived statement fields')
            expected={s.observed_on-timedelta(days=i) for i in range(90)}
            if len(self.statement)!=90 or {r.day for r in self.statement}!=expected:
                raise ValueError('Exactly 90 consecutive unique daily records ending at observed_on are required')
        return self


def bureau_band(score):
    if score is None: return None
    for lower, upper in ((800,900),(750,799),(700,749),(650,699),(600,649),(300,599)):
        if lower<=score<=upper:return f'{lower}–{upper}'
    raise ValueError('Invalid bureau score')


def analyse_statement(rows, emi_paise, salary_expected):
    if emi_paise<=0:raise ValueError('Positive scheduled EMI required')
    rows=sorted(rows,key=lambda r:r.day)
    month_rows=defaultdict(list)
    for row in rows:month_rows[(row.day.year,row.day.month)].append(row)
    # Equal weight per observed calendar month; include partial months for balance only.
    monthly=[Decimal(sum(r.closing_balance_paise for r in rs))/len(rs) for rs in month_rows.values()]
    average=sum(monthly)/len(monthly)
    ratio=average/emi_paise
    full=[]
    for (year,month),rs in month_rows.items():
        import calendar
        if len(rs)==calendar.monthrange(year,month)[1]:full.append(rs)
    missed=sum(not any(r.salary_credit for r in rs) for rs in full) if salary_expected and full else None
    # A dip is a closing balance below one EMI within three days after a salary credit.
    # Unknown if no complete post-credit window and no positive dip evidence.
    credit_indexes=[i for i,r in enumerate(rows) if r.salary_credit]
    dip=any(r.closing_balance_paise<emi_paise for i in credit_indexes for r in rows[i+1:i+4])
    dip_known=dip or (bool(credit_indexes) and all(i+3<len(rows) for i in credit_indexes))
    cheque=sum(r.cheque_returns for r in rows);nach=sum(r.nach_returns for r in rows)
    total=cheque+nach
    # The existing risk contract caps counts/ratios; reject out-of-domain results rather than truncate silently.
    if total>1000 or ratio>10000:raise ValueError('Statement summary exceeds scoring input bounds')
    return {'window_start':rows[0].day.isoformat(),'window_end':rows[-1].day.isoformat(),
            'cheque_returns_90d':cheque,'nach_returns_90d':nach,'bounces_90d':total,
            'average_monthly_balance_paise':int(average.quantize(Decimal('1'))),
            'emi_paise':emi_paise,'balance_emi_ratio':float(ratio),
            'full_calendar_months':len(full),'missed_salary_months':missed,
            'post_salary_dip':dip if dip_known else None,
            'other_emi_debits_90d':sum(r.other_emi_debits for r in rows)}


class SyntheticAdapter:
    def derive(self, request, emi_paise=None):
        s=request.signals.model_dump()
        if request.enquiry_dates is not None:
            start=request.signals.observed_on-timedelta(days=89)
            s['enquiries_90d']=sum(start<=d<=request.signals.observed_on for d in request.enquiry_dates)
        summary=None
        if request.statement is not None:
            if emi_paise is None:raise ValueError('No dated repayment instalment available')
            summary=analyse_statement(request.statement,emi_paise,request.salary_expected)
            s.update({k:summary[k] for k in ('bounces_90d','balance_emi_ratio','missed_salary_months','post_salary_dip')})
        return SyntheticSignals.model_validate(s), {
            'adapter_version':VERSION,'source':'synthetic','consent':{'required':False,'status':'not_applicable_synthetic'},
            'bureau_no_history':request.bureau_no_history,
            'enquiry_method':'dated_events' if request.enquiry_dates is not None else 'manual_or_missing',
            'statement_method':'daily_summary' if summary else 'manual_or_missing', 'statement_summary':summary}


class DisabledAdapter:
    def derive(self, request, emi_paise=None):
        raise NotImplementedError('External data pulls are disabled')


def adapter_for(source):
    return {'synthetic':SyntheticAdapter,'bureau_api':DisabledAdapter,'account_aggregator':DisabledAdapter}[source]()


def alerts_for(s):
    flags=[]
    if s.bounces_90d:flags.append('Returned payments in the last 90 days')
    if s.balance_emi_ratio is not None and s.balance_emi_ratio<1:flags.append('Average monthly balance below one EMI')
    if s.missed_salary_months:flags.append('Expected salary credits missing in complete months')
    if s.post_salary_dip:flags.append('Balance falls below one EMI after salary credit')
    if s.enquiries_90d is not None and s.enquiries_90d>=5:flags.append('Five or more credit enquiries in the last 90 days')
    return flags
