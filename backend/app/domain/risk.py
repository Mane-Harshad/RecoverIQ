"""Versioned, deterministic synthetic scoring. No payment or contact actions."""
from datetime import date
from typing import Literal
from decimal import Decimal, ROUND_HALF_UP
from pydantic import BaseModel, Field, ConfigDict, model_validator
from app.domain.irac_extended import NPA_CLASSES

VERSION='synthetic-risk-v1'
WEIGHTS={'overdue':22,'security':14,'product':5,'missed':12,'bureau':12,'rating':8,'enquiries':5,'inactivity':8,'statement':8,'borrower_statement':4,'income':2}
RATINGS={'AAA':0,'AA':10,'A':25,'BBB':40,'BB':55,'B':70,'CCC':85,'CC':95,'C':95,'D':100}
Rating=Literal['AAA','AA','A','BBB','BB','B','CCC','CC','C','D']

class SyntheticSignals(BaseModel):
    model_config=ConfigDict(extra='forbid')
    source:Literal['synthetic']='synthetic'
    observed_on:date
    ltv_percent:int|None=Field(default=None,strict=True,ge=0,le=10000)
    bureau_score:int|None=Field(default=None,strict=True,ge=300,le=900)
    bureau_date:date|None=None
    internal_rating:Rating|None=None
    external_rating:Rating|None=None
    enquiries_90d:int|None=Field(default=None,strict=True,ge=0,le=1000)
    broken_promises:int|None=Field(default=None,strict=True,ge=0,le=1000)
    recent_payment:bool|None=None
    recent_contact:bool|None=None
    bounces_90d:int|None=Field(default=None,strict=True,ge=0,le=1000)
    balance_emi_ratio:float|None=Field(default=None,ge=0,le=10000,allow_inf_nan=False)
    missed_salary_months:int|None=Field(default=None,strict=True,ge=0,le=12)
    post_salary_dip:bool|None=None
    borrower_statement:Literal['refusal','vague','specific_promise','hardship','no_note']|None=None
    income_stability:Literal['regular','variable','unverified']|None=None

    @model_validator(mode='after')
    def validate_dates(self):
        if (self.bureau_score is None)!=(self.bureau_date is None):
            raise ValueError('Bureau score and observation date must be supplied together')
        if self.bureau_date and self.bureau_date>self.observed_on:
            raise ValueError('Bureau date cannot follow signal observation date')
        return self


def bureau_subscore(bureau):
    return None if bureau is None else 0 if bureau>=800 else 10 if bureau>=750 else 30 if bureau>=700 else 55 if bureau>=650 else 75 if bureau>=600 else 95


def score(*,current_class,as_of,product_type,is_secured,guaranteed,missed_emis,signals=None,trend=None,status='Open'):
    """Inputs are already scope-checked. Unknown values are explicitly provisional."""
    s=signals; factors=[]; missing=[]
    def add(key,value,reason):
        if value is None:
            missing.append(key);value=50;reason='Unknown input; provisional midpoint'
        factors.append({'factor':key,'subscore':value,'weight':WEIGHTS[key], 'contribution_hundredths':WEIGHTS[key]*value,'reason':reason})
    overdue=100 if current_class in NPA_CLASSES else {'Standard':0,'SMA-0':30,'SMA-1':60,'SMA-2':85}[current_class]
    add('overdue',max(0,min(100,overdue+(10 if trend=='worsening' else -10 if trend=='improving' else 0))),f'{current_class}; trend {trend or "unavailable"}')
    if trend is None: missing.append('overdue_trend')
    security=100 if not is_secured else None if not s or s.ltv_percent is None else 60 if s.ltv_percent>80 else 30 if s.ltv_percent>=50 else 10
    add('security',max(0,security-(20 if guaranteed else 0)) if security is not None else None,'No collateral' if not is_secured else 'Secured exposure and LTV')
    product=product_type.strip().lower().replace('-',' ')
    groups={100:('personal loan','card','credit card','unsecured business','unsecured business loan'),60:('consumer durable','consumer durable loan','two wheeler','two wheeler loan'),40:('car','car loan'),20:('home','home loan','loan against property','gold','gold loan')}
    add('product',next((k for k,v in groups.items() if product in v),None),'Loan product risk band')
    broken=s.broken_promises if s else None
    if broken is None: missing.append('broken_promises')
    add('missed',min(100,[0,30,60,100][min(3,missed_emis)]+25*(broken or 0)),'Unpaid instalments and recorded broken promises')
    bureau=s.bureau_score if s and s.bureau_date and 0<=(as_of-s.bureau_date).days<=90 else None
    add('bureau',bureau_subscore(bureau),'Bureau risk band')
    ratings=[RATINGS[r] for r in (s.internal_rating,s.external_rating) if r] if s else []
    add('rating',max(ratings) if ratings else None,'Worse available lender or agency rating band')
    n=s.enquiries_90d if s else None
    add('enquiries',None if n is None else 0 if n<=1 else 30 if n==2 else 60 if n<=4 else 100,'Recent credit enquiry band')
    inactivity=None
    if s and s.recent_payment is True: inactivity=0
    elif s and s.recent_payment is False and s.recent_contact is not None: inactivity=50 if s.recent_contact else 100
    add('inactivity',inactivity,'Recent payment and contact activity')
    flags=[]; values=[]
    if s:
        if s.bounces_90d is not None: values.append([0,40,70,100][min(3,s.bounces_90d)])
        else: flags.append('bounces')
        if s.balance_emi_ratio is not None: values.append(0 if s.balance_emi_ratio>=3 else 40 if s.balance_emi_ratio>=1 else 80)
        else: flags.append('balance_ratio')
        if s.missed_salary_months is not None: values.append(0 if s.missed_salary_months==0 else 40 if s.missed_salary_months==1 else 80)
        else: flags.append('salary_months')
        if s.post_salary_dip is not None: values.append(60 if s.post_salary_dip else 0)
        else: flags.append('salary_dip')
    missing.extend('statement_'+f for f in flags)
    add('statement',min(100,max(values)+10*max(0,sum(v>0 for v in values)-1)) if values else None,'Statement behaviour flags')
    add('borrower_statement',{'refusal':80,'vague':50,'specific_promise':20,'hardship':20,'no_note':50}.get(s.borrower_statement) if s else None,'Borrower statement category')
    add('income',{'regular':0,'variable':60,'unverified':100}.get(s.income_stability) if s else None,'Income stability band')
    hundredths=sum(f['contribution_hundredths'] for f in factors)
    number=int((Decimal(hundredths)/100).quantize(Decimal('1'),rounding=ROUND_HALF_UP))
    tier=1 if number>=70 else 2 if number>=40 else 3
    overrides=[]
    if current_class=='SMA-2': tier=min(tier,2);overrides.append('SMA-2: mandatory human review and visit')
    if current_class in NPA_CLASSES: tier=1;overrides.append('NPA: mandatory human review')
    channel={1:'field',2:'digital_first',3:'digital_self_cure'}[tier]
    if current_class=='SMA-2':channel='human_review_and_visit'
    if current_class in NPA_CLASSES:channel='human_review'
    if s and s.borrower_statement=='hardship':channel='hardship_review';overrides.append('Hardship: pressure messaging stopped')
    if status=='Disputed':channel='dispute_pause';overrides.append('Dispute: all nudges paused')
    if status in ('Paid','Closed','Payment Pending') or current_class=='Standard':channel='no_recovery_action';overrides.append('No automatic recovery action for current status')
    return {'model_version':VERSION,'score':number,'score_hundredths':hundredths,'tier':tier,'factors':factors,'reasons':sorted(factors,key=lambda f:-f['contribution_hundredths'])[:5], 'missing_inputs':missing,'provisional':bool(missing),'overrides':overrides,'suggested_channel':channel,'action_enabled':False,'source':'synthetic','irac_class':current_class,'as_of_date':as_of.isoformat()}
