# Phase 2A — Synthetic risk intelligence foundation

This increment implements the versioned baseline of specification §5.1–5.4 and M3.1–M3.3. It is for synthetic data and supervised demonstrations only. It does not access a credit bureau, send communications, assign cases, change the IRAC class, execute recovery actions, or make production credit decisions.

## Install

1. Stop frontend and backend servers. Securely back up the existing database and `.env`.
2. Merge this archive into the existing project root, replacing matching source files. Do not delete `backend`, `.venv`, `.env`, or your database.
3. From `backend/`, run ` .\.venv\Scripts\python.exe -m pytest tests -q` (96 passed in isolated SQLite during development).
4. Run ` .\.venv\Scripts\python.exe -m alembic upgrade head`, then ` .\.venv\Scripts\python.exe -m alembic current` (0006 head).
5. Start ` .\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000`. Check `/health` and `/ready`. If a case's IRAC snapshot is out of date, run the existing `app.run_day_end` command before assessing it.

No additional dependencies, environment variables, password reset or reseeding are required. Existing frontend is unchanged.

## API verification (PowerShell, backend running)

Use a separate terminal. Enter the saved password at the prompt. Keep credentials and tokens local.

```powershell
$base = 'http://127.0.0.1:8000'
$cred = Get-Credential -UserName 'demo.l2' -Message 'RecoverIQ local demo login'
$login = Invoke-RestMethod -Method Post -Uri "$base/auth/login" -ContentType 'application/json' -Body (@{username=$cred.UserName;password=$cred.GetNetworkCredential().Password} | ConvertTo-Json)
$headers = @{Authorization="Bearer $($login.access_token)"}
$cases = Invoke-RestMethod -Uri "$base/cases" -Headers $headers
$case = $cases.items | Where-Object { $_.irac -ne $null } | Select-Object -First 1
if (-not $case) { throw 'No case with an IRAC snapshot available' }
$cid = $case.id
# Use an existing synthetic case only. PUT replaces its synthetic signal record.
$day = $case.irac.as_of_date
$signals = @{source='synthetic';observed_on=$day;bureau_score=612;bureau_date=$day;internal_rating='BB';enquiries_90d=5;broken_promises=1;recent_payment=$false;recent_contact=$false;bounces_90d=2;balance_emi_ratio=0.5;missed_salary_months=1;post_salary_dip=$true;borrower_statement='vague';income_stability='variable'}
Invoke-RestMethod -Method Put -Uri "$base/cases/$cid/risk/signals" -Headers $headers -ContentType 'application/json' -Body ($signals | ConvertTo-Json)
Invoke-RestMethod -Uri "$base/cases/$cid/risk" -Headers $headers | ConvertTo-Json -Depth 8
Invoke-RestMethod -Method Post -Uri "$base/cases/$cid/risk/assess" -Headers $headers | ConvertTo-Json -Depth 8
Invoke-RestMethod -Uri "$base/cases/$cid/risk/history" -Headers $headers | ConvertTo-Json -Depth 8
Invoke-RestMethod -Uri "$base/risk/queue" -Headers $headers | ConvertTo-Json -Depth 8
Invoke-RestMethod -Method Post -Uri "$base/auth/logout" -Headers $headers
Remove-Variable cred,login,headers
```

If the risk endpoint returns 409 with a stale IRAC snapshot, run day-end (see Phase 1F) and fetch the case again. A missing snapshot is not a zero score. Do not use these commands on real borrower data.

## Details and limitations

- Model version `synthetic-risk-v1`; fixed eleven-factor weights from §5.3. Integer hundredths for contributions; round half-up to integer score, then apply band thresholds. Unknown factors use provisional midpoint 50; missing broken-promise data leaves the existing missed-instalment contribution unchanged and is flagged. Missing history leaves trend unavailable (no adjustment). Missing statement components are flagged; available components alone drive the statement score. Unknown product types are provisional, not silently mapped.
- Bureau score observations older than 90 days are stale. The synthetic signal bundle also expires after 90 days. Exact 15-day historical IRAC snapshot is required for trend. Payments/promises/statement data are not yet connected to actual transaction ledgers.
- Case access uses existing server-side scope. L1/L2 can replace synthetic inputs and store assessments. Assessment history stores calculated factor breakdowns, not full historical input payloads. Agents and executives get summarized reasons, not the full factors. Audit records contain metadata, score and tier, not raw bureau values. Raw synthetic inputs are stored in the database without separate field encryption; do not enter real credit information.
- Queue sorts by tier, unrounded score, DPD and case ID, with scoped pagination; max 1000 cases per synchronous queue. Excludes closed/paid/payment-pending/disputed cases, skips missing or stale IRAC snapshots with an unavailable count. Hardship cases are flagged for review. All results carry `action_enabled=false`.
- Regulatory overrides affect suggested tier/channel only, never classification. Dispute/hardship flags are advisory at this stage; there is no actual compliance gate or outbound dispatch. Legal file creation pending. Full provenance, configurable policy approval, overrides, what-if, prognosis, cure ladder, signal adapters, contact consent and capacity-aware allocation remain future increments. Live PostgreSQL, database RLS and production security are unvalidated. Downgrading revision 0006 removes risk tables; prefer a backup restoration if needed.
