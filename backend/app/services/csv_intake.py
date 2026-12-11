"""Bounded CSV adapter: one record per account, with JSON instalment schedule.
No file is persisted, and no raw submitted values are returned in errors.
"""
import csv
import io
import json
from fastapi import HTTPException, Request

MAX_BYTES = 1024 * 1024
MAX_ROWS = 200
REQUIRED = {'account_no','borrower_ref','product_type','instalments'}
OPTIONAL = {'is_secured','guarantee_flag','city','state','pin_code','language'}
PROFILE = ('city','state','pin_code','language')


async def read_csv_body(request: Request):
    if request.headers.get('content-type','').split(';',1)[0].strip().lower() != 'text/csv':
        raise HTTPException(415,'Use Content-Type: text/csv')
    data=bytearray()
    async for chunk in request.stream():
        if len(data)+len(chunk)>MAX_BYTES:raise HTTPException(413,'CSV exceeds 1 MiB')
        data.extend(chunk)
    return parse_csv(bytes(data))


def parse_csv(data: bytes):
    if len(data)>MAX_BYTES:raise HTTPException(413,'CSV exceeds 1 MiB')
    try:
        reader=csv.DictReader(io.StringIO(data.decode('utf-8-sig'),newline=''),strict=True)
        fields=reader.fieldnames or []
        if len(fields)!=len(set(fields)) or not REQUIRED.issubset(fields) or set(fields)-REQUIRED-OPTIONAL:
            raise HTTPException(422,'Invalid CSV header; use the documented columns')
        rows=[]; errors={}
        for index,record in enumerate(reader,1):
            if index>MAX_ROWS:raise HTTPException(413,'Maximum 200 account records per upload')
            rows.append({})
            if None in record or any(v is None for v in record.values()):
                errors[index]='Incorrect number of CSV fields';continue
            try:
                row={k:record[k] for k in ('account_no','borrower_ref','product_type')}
                row['instalments']=json.loads(record['instalments'])
                for k in ('is_secured','guarantee_flag'):
                    value=record.get(k,'').strip().lower()
                    if value:
                        if value not in ('true','false'):raise ValueError('Boolean must be true or false')
                        row[k]=value=='true'
                if any(record.get(k,'').strip() for k in PROFILE):
                    row['profile']={k:record.get(k,'') for k in PROFILE}
                rows[-1]=row
            except (ValueError,RecursionError):errors[index]='Invalid instalment JSON or boolean field'
        if not rows:raise HTTPException(422,'CSV must contain at least one account record')
        return rows,errors
    except (UnicodeDecodeError,csv.Error):
        raise HTTPException(422,'Malformed CSV or invalid UTF-8') from None
