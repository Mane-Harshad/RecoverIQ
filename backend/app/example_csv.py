"""Generate one synthetic CSV intake example without touching the database."""
import argparse
import csv
import json
from datetime import timedelta
from pathlib import Path
from app.services.cases import latest_day_end


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output',type=Path,default=Path('sample_intake.csv'))
    args=parser.parse_args()
    day=latest_day_end()
    row={
        'account_no':f'CSV-DEMO-{day:%Y%m%d}', 'borrower_ref':f'CSV-B-{day:%Y%m%d}',
        'product_type':'Personal loan', 'is_secured':'false', 'guarantee_flag':'false',
        'city':'Mumbai','state':'Maharashtra','pin_code':'400001','language':'Marathi',
        'instalments':json.dumps([{'sequence':1,'due_date':(day-timedelta(days=46)).isoformat(),'principal_due_paise':100000,'interest_due_paise':1000}]),
    }
    with args.output.open('x',encoding='utf-8-sig',newline='') as stream:
        writer=csv.DictWriter(stream,fieldnames=list(row));writer.writeheader();writer.writerow(row)
    print(f'Synthetic example created: {args.output}')


if __name__=='__main__':main()
