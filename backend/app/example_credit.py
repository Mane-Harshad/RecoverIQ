"""Create a synthetic credit import JSON file; never read borrower data."""
import argparse
import json
from datetime import timedelta
from pathlib import Path
from app.services.cases import latest_day_end
from app.domain.credit import CreditImport


def example(day):
    rows=[]
    for i in range(90):
        d=day-timedelta(days=89-i)
        rows.append({'day':d.isoformat(),'closing_balance_paise':180000 if i%15 else 20000,
                     'cheque_returns':int(i==20),'nach_returns':int(i in (40,65)),
                     'salary_credit':d.day==1,'other_emi_debits':int(d.day==10)})
    value={'source':'synthetic','signals':{'observed_on':day.isoformat(),'bureau_score':612,'bureau_date':day.isoformat(),
           'internal_rating':'BB','external_rating':'A'},'enquiry_dates':[(day-timedelta(days=i)).isoformat() for i in (3,12,20,51,89,90)],
           'salary_expected':True,'statement':rows}
    CreditImport.model_validate(value)
    return value


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--output',type=Path,default=Path('sample_credit.json'))
    args=p.parse_args()
    with args.output.open('x',encoding='utf-8') as f:json.dump(example(latest_day_end()),f,indent=2)
    print(f'Synthetic credit import created: {args.output}')


if __name__=='__main__':main()
