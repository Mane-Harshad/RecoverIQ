# RecoverIQ — Phase 1C: CSV intake and shared case record

Incremental patch over 1A + 1B. Implements the CSV adapter for M1.1/M1.3, case routing metadata, snapshot-derived case story (partial M1.8) and paginated audit replay (backend part of M12.4). The data contract is based on specification §§2.1–2.2, M1, M12, 7.2, 8 and 12. Existing staff, case, account, snapshot and audit tables are retained. No frontend or UI changes. No new dependencies. Synthetic data only; do not expose the API to the Internet.

## Apply (Windows PowerShell)

Stop the previous backend (Ctrl+C); extract the update into the **existing project root**, replacing only files listed in the ZIP. Back up the existing database before migration. Use the same backend working directory, database configuration and JWT secret as Phase 1B. Do not reset the database or seed new credentials. For SQLite, with the server stopped, back up `recoveriq_dev.db` (if using another name, use that file). For PostgreSQL use your usual database backup procedure.

```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest -q
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Expected: **47 passed**, `0003 (head)`, `/health` and `/ready` HTTP 200. The default tests use temporary SQLite files, not your configured development DB. Migration 0003 creates one optional `case_profile` table; it does not replace existing records. No need to rerun seed. If you opened a new PowerShell session, set the same `DATABASE_URL` (or `POSTGRES_*` values) and `RECOVERIQ_JWT_SECRET` as before. See `README_PHASE_1B.md`. If your local secret is lost, generate a new one; that only invalidates previously issued tokens.

## CSV contract

`POST /intake/upload/csv` takes the **raw UTF-8 CSV body** with `Content-Type: text/csv`; this is not a multipart request. A UTF-8 BOM is accepted. One logical CSV record per loan account, with an `instalments` cell containing a JSON array (escaped using normal CSV quoting). Required columns: `account_no,borrower_ref,product_type,instalments`. Optional columns: `is_secured,guarantee_flag,city,state,pin_code,language`. Boolean values are true/false, amounts are integer paise, due dates are YYYY-MM-DD. The profile's four fields must all be valid if any is supplied. PIN code must be six digits starting 1–9 (format only; not a postal directory lookup). Languages: English, Hindi, Marathi, Kannada, Telugu. City/state are bounded text, not yet validated against a gazetteer. Portfolio, region and branch derive from the authenticated L2 manager, never from arbitrary uploaded scope tags. No names, phone, full addresses, PAN or Aadhaar fields; use only synthetic data. Collateral valuation and full borrower contact/preference data remain future work.

Maximum 200 account records and 1 MiB per CSV; the Python CSV reader also rejects oversized fields. Wrong headers, malformed CSV or excessive size reject the whole upload. Valid records in a syntactically valid CSV are accepted while invalid records receive a downloadable rejection report with 1-based logical data-record numbers (header excluded). Rejection reasons omit raw submitted data. Exact duplicate rows reuse the case; optional metadata can be updated, omitted metadata is retained, and changed borrower or instalment balances are rejected until controlled corrections and a payment ledger exist. The same validation and transaction path serves JSON intake. JSON `profile` object is optional and has keys `city`, `state`, `pin_code`, `language`. A missing/null profile does not delete the stored one. `case_profile` stores case-specific routing metadata only; it is not yet the canonical encrypted borrower contact record.

## Exercise the API

In a second PowerShell terminal from `backend/`, generate the example file (the generator refuses to overwrite a preexisting file):

```powershell
.\.venv\Scripts\python.exe -m app.example_csv --output sample_intake.csv
$body = @{username='demo.l2'; password=(New-Object System.Net.NetworkCredential('',(Read-Host 'demo.l2 password' -AsSecureString))).Password} | ConvertTo-Json
$login = Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:8000/auth/login' -ContentType 'application/json' -Body $body
Remove-Variable body
$headers = @{Authorization = "Bearer $($login.access_token)"}
$batch = Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:8000/intake/upload/csv' -Headers $headers -ContentType 'text/csv' -InFile sample_intake.csv
$batch
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:8000/intake/upload/csv' -Headers $headers -ContentType 'text/csv' -InFile sample_intake.csv
$cases = Invoke-RestMethod -Uri 'http://127.0.0.1:8000/cases' -Headers $headers
$case = $cases.items | Where-Object {$_.account_no -like 'CSV-DEMO-*'} | Select-Object -First 1
Invoke-RestMethod -Uri "http://127.0.0.1:8000/cases/$($case.id)/story" -Headers $headers
Invoke-RestMethod -Uri "http://127.0.0.1:8000/cases/$($case.id)/replay" -Headers $headers | ConvertTo-Json -Depth 10
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:8000/auth/logout' -Headers $headers
Remove-Variable login,headers
```

On a fresh sample, expect `created=1`, then `repeated=1` and no second case. The story uses the stored classification date, DPD, arrears and status; it does not fabricate payment or promise history. The original sample generated for that day has 47 DPD, SMA-1 and INR 1,010.00 arrears. If the example file was used on an earlier day, classification may have changed. L2/executive replay includes chronologically ordered recorded case events, `limit` (1–200), `after_sequence`, and `next_after_sequence` (null at end); it is not a historical state reconstruction or UI animation yet. `GET /cases` and detail now expose the optional profile with role-based masking. L2/assigned agent see all routing metadata, L1 sees city and PIN, executive sees city only. Case scope checks precede story/replay. Rejection report remains `/intake/{batch_id}/rejections`.

## PostgreSQL integration tests (opt-in, not yet run by author)

The existing and new API tests can now run against a local **dedicated disposable test database**. Use the configured PostgreSQL/PostGIS server only after creating a separate test database, e.g. `recoveriq_test`, with a test-only role that can create/drop schemas. Do not use production or your normal development DB. No automatic creation of databases or alteration of the normal data. Set `RECOVERIQ_TEST_POSTGRES_URL` to the dedicated PostgreSQL DSN (SQLAlchemy `postgresql+psycopg` syntax, URL-encode credentials if necessary). Avoid exposing credentials in terminal history or commits. A safe way to enter the full URL:

```powershell
$env:RECOVERIQ_TEST_POSTGRES_URL = (New-Object System.Net.NetworkCredential('',(Read-Host 'Dedicated test database URL' -AsSecureString))).Password
.\.venv\Scripts\python.exe -m pytest tests/test_spine_api.py -q
Remove-Item Env:RECOVERIQ_TEST_POSTGRES_URL
```

The fixture creates a random `riq_test_<uuid>` schema for each API test, sets that connection's search_path to it, migrates and seeds test records, then drops only that schema. The other tests still use SQLite. This checks real PostgreSQL API behavior when run; it does **not** test geographic calculations or RLS. If no test URL is set, the tests use SQLite. PostgreSQL/PostGIS and Windows validation were not available in the authoring environment; do not interpret 47 SQLite passes as PostgreSQL validation. No changes to Compose required.

## Remaining spine scope

Encrypted borrower contact/address fields and consent/preference ledger; PostgreSQL database RLS; real-time cross-device updates; full NPA ageing, provisioning, interest suspense and regulatory/lender policies; reliable day-end scheduling with historical ledger inputs; external audit anchoring; borrower OTP; frontend API integration. This is not a complete M1/M2/M12 implementation or production-ready service. The next increment should validate PostgreSQL and wire authentication and case management into the existing frontend, then address remaining spine functionality before real integrations. Existing rules and classification thresholds are unchanged.
