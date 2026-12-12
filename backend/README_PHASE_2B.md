# Phase 2B — Credit & account-behaviour signals

Development-only synthetic implementation of specification M4.1–M4.5, with a source interface for M4.7. No live credit pulls, real statements, or automated collection actions. M4.6 verified borrower consent and provider integrations remain pending. Keep using synthetic accounts only.

## Installation

Stop both servers, back up the existing database and `.env`, then merge the archive into the existing project root. Do not delete `backend`, `.venv`, `.env`, or existing database files. No dependencies or new secrets required.

```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest tests -q
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m app.run_day_end --portfolio demo-bank --actor demo.executive
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Expected: 112 backend tests, migration `0007 (head)`, `/health` ok, `/ready` ready. Do not reseed. The new table preserves existing Phase 2A signals. All tests run in SQLite; live PostgreSQL remains unverified.

## Exercise the API

From a second PowerShell terminal in `backend/`, generate a new synthetic file. The generator refuses to overwrite an existing file; use a different output filename if needed.

```powershell
.\.venv\Scripts\python.exe -m app.example_credit --output sample_credit.json
$base = 'http://127.0.0.1:8000'
$cred = Get-Credential -UserName 'demo.l2' -Message 'RecoverIQ local demo login'
$login = Invoke-RestMethod -Method Post -Uri "$base/auth/login" -ContentType 'application/json' -Body (@{username=$cred.UserName;password=$cred.GetNetworkCredential().Password} | ConvertTo-Json)
$headers = @{Authorization="Bearer $($login.access_token)"}
$cases = Invoke-RestMethod -Uri "$base/cases" -Headers $headers
$case = $cases.items | Where-Object { $_.irac -ne $null } | Select-Object -First 1
if (-not $case) { throw 'No synthetic case found' }
$cid = $case.id
```

Confirm the case is a synthetic case you intend to update; the import replaces that case's entire previous synthetic risk input record (not loan schedules or case details). Do not run on real data.

```powershell
Invoke-RestMethod -Method Put -Uri "$base/cases/$cid/credit/import" -Headers $headers -ContentType 'application/json' -InFile (Resolve-Path .\sample_credit.json).Path
Invoke-RestMethod -Uri "$base/cases/$cid/credit" -Headers $headers | ConvertTo-Json -Depth 10
Invoke-RestMethod -Uri "$base/cases/$cid/risk" -Headers $headers | ConvertTo-Json -Depth 10
Invoke-RestMethod -Method Post -Uri "$base/cases/$cid/risk/assess" -Headers $headers | ConvertTo-Json -Depth 10
Invoke-RestMethod -Method Post -Uri "$base/auth/logout" -Headers $headers
Remove-Variable cred,login,headers
```

The example has five enquiry events within the 90-day window, three returned payments, and a bureau score of 612 (band 600–649). The balance/EMI ratio depends on the case's most recent scheduled instalment on or before the observation date. If no instalment exists, import is rejected. Repeating an identical import returns `unchanged`. The risk endpoint uses the derived fields; assessment history is saved only by the explicit assess call. If IRAC is stale, run day-end first.

## Calculation and data contract

- `PUT /cases/{id}/credit/import`: L1/L2 within existing scope, 128 KiB limit, validation without echoing raw inputs. Request is a full replacement snapshot. `signals` uses the Phase 2A synthetic contract; optional `enquiry_dates` and `statement` derive corresponding fields instead of accepting conflicting manually supplied values. A statement must have exactly 90 distinct consecutive daily closing balance records ending on `signals.observed_on`. All monetary amounts are integer paise. Daily cheque and NACH return counts and other EMI debit counts must be explicit structured data (zero defaults for counts); salary credit is a required boolean. No transaction text, PII, PDF parsing, bank credentials, or free-text uploads. Synthetic normalized daily inputs only.
- Window: observation date plus preceding 89 calendar days inclusive. Multiple enquiries on one date may count separately; no distinct transaction IDs are represented. Derived counts are as-of observations, not continuously recomputed; import refreshed observations for a new window. Raw dated inputs are not retained.
- Monthly balance: mean of daily closing balances per observed month, then mean across observed months (partial months included). Divide by latest scheduled instalment principal + interest. Salary regularity: count missing credits only in complete calendar months when `salary_expected=true`; otherwise unknown. Dip: closing balance below one EMI within the next three days after a salary credit; unknown if no complete window and no positive evidence. These are transparent prototype assumptions, not validated bank analytics.
- `GET /cases/{id}/credit`: source/date/status, bureau band, alerts. L1/L2 also get exact synthetic bureau score, rating grades, enquiry counter and statement summary. Agents/executives get band and general flags only. All records subject to existing case access checks; no-store header. Bureau observations older than 90 days become stale; full signal bundles older than 90 days are stale. No-history is recorded separately, scoring still uses provisional midpoint. Missing values remain missing. Freshness is relative to the latest completed IST day-end.
- `credit_observation` stores only summary/provenance linked by SHA-256 to the active synthetic `risk_signal` payload. Audit logs import source/date/version, not raw transaction values. A manual replacement through the previous risk/signals endpoint invalidates the derived metadata. Old records remain readable as manual/legacy. Identical imports are repeat-safe.
- Synthetic adapter is active; `bureau_api` and `account_aggregator` are disabled adapters and requests return 501 without contacting any provider, even if staff-recorded consent exists. No verified borrower consent is fabricated. Consent is explicitly not applicable to synthetic records. Fixed rating mapping is inherited from Phase 2A; configurable mapping and live credit-data encryption/governance are still pending.
- This increment does not connect the new API to frontend cards; do not confuse the original prototype charts with these derived backend results. Full M4, live provider integration, borrower-verified consent, secure production financial-data storage, PostgreSQL RLS and production testing remain open. Existing risk model recommendations remain advisory.
