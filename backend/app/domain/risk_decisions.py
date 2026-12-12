"""Pure hypothetical calculations and constrained manual priority decisions."""
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field, model_validator, field_validator
from app.domain.risk import WEIGHTS, bureau_subscore
from app.domain.irac_extended import NPA_CLASSES


class WhatIf(BaseModel):
    model_config=ConfigDict(extra='forbid')
    factor: str
    subscore: int|None=Field(None,strict=True,ge=0,le=100)
    bureau_score: int|None=Field(None,strict=True,ge=300,le=900)

    @model_validator(mode='after')
    def validate_factor(self):
        if self.factor not in WEIGHTS or (self.subscore is None)==(self.bureau_score is None):
            raise ValueError('Specify one factor and one hypothetical value')
        if self.bureau_score is not None and self.factor!='bureau':
            raise ValueError('Bureau score only applies to bureau factor')
        return self


class OverrideRequest(BaseModel):
    model_config=ConfigDict(extra='forbid')
    action: Literal['set','clear']='set'
    baseline_token: str=Field(pattern=r'^[a-f0-9]{64}$')
    expected_override_id: str|None=Field(pattern=r'^[a-f0-9]{32}$')
    score: int|None=Field(None,strict=True,ge=0,le=100)
    tier: int|None=Field(None,strict=True,ge=1,le=3)
    reason: str=Field(min_length=1,max_length=500)

    @field_validator('reason')
    @classmethod
    def validate_reason(cls,value):
        value=value.strip()
        if not value or any(ord(c)<32 or ord(c)==127 for c in value):
            raise ValueError('A non-blank single-line reason is required')
        return value

    @model_validator(mode='after')
    def validate_action(self):
        if (self.action=='set') != (self.score is not None or self.tier is not None):
            raise ValueError('Set requires score or tier; clear requires neither')
        return self


def priority(result,number,tier=None):
    """Keep class/status/hardship/dispute guards fixed to the actual baseline."""
    floor=1 if result['irac_class'] in NPA_CLASSES else 2 if result['irac_class']=='SMA-2' else 3
    if tier is not None and tier>floor:
        raise ValueError('Requested tier conflicts with mandatory IRAC priority')
    tier=min(floor,tier if tier is not None else 1 if number>=70 else 2 if number>=40 else 3)
    channel=result['suggested_channel']
    if channel in ('field','digital_first','digital_self_cure'):
        channel={1:'field',2:'digital_first',3:'digital_self_cure'}[tier]
    return tier,channel


def simulate(result,body):
    """Replace exactly one factor contribution, without mutating its source."""
    new=body.subscore if body.subscore is not None else bureau_subscore(body.bureau_score)
    factor=next(f for f in result['factors'] if f['factor']==body.factor)
    difference=(new-factor['subscore'])*factor['weight']
    total=result['score_hundredths']+difference
    number=(total+50)//100
    tier,channel=priority(result,number)
    return {'case_id':result['case_id'],'model_version':result['model_version'],'as_of_date':result['as_of_date'],
            'irac_class':result['irac_class'],'factor':body.factor,'original_subscore':factor['subscore'],
            'hypothetical_subscore':new,'weight':factor['weight'],'original_score':result['score'],
            'original_score_hundredths':result['score_hundredths'],'original_tier':result['tier'],
            'hypothetical_score':number,'hypothetical_score_hundredths':total,'hypothetical_tier':tier,
            'delta_hundredths':difference,'suggested_channel':channel,'overrides':result['overrides'],
            'missing_inputs':result['missing_inputs'],'provisional':result['provisional'],
            'preview':True,'action_enabled':False,'persisted':False}
