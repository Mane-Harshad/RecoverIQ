# Phase 2C — Synthetic what-if analysis and governed manager decisions

Implements M3.4 and M3.5 from RecoverIQ_Specification.md. Requires the cumulative Phase 2B backend (revision 0007). Merge these files; do not delete the existing backend directory or reset the database. No new dependencies. Back up the database and .env first. Use synthetic data only.

From `backend` in PowerShell:

```powershell
.\.venv\Scripts\python.exe -m pytest tests -q
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m app.run_day_end --portfolio demo-bank --actor demo.executive
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Expected schema revision: 0008. Health and readiness: GET /health and /ready. No reseeding, password reset, or key regeneration. No frontend changes.

## Optional API smoke test

In another PowerShell terminal, use the existing L2 username and password. The prompt avoids embedding credentials in command history. The selected case is synthetic; setting and clearing the override creates permanent audit and decision records. Use a non-Standard, open case for the override test. The script stops on request errors. If an override already exists, choose another case rather than overwriting it unintentionally.

```powershell
$ErrorActionPreference = 'Stop'
$base = 'http://127.0.0.1:8000'
$cred = Get-Credential -UserName 'demo.l2' -Message 'Existing RecoverIQ demo staff password'
$login = Invoke-RestMethod -Method Post -Uri "$base/auth/login" -ContentType 'application/json' -Body (@{username=$cred.UserName;password=$cred.GetNetworkCredential().Password} | ConvertTo-Json)
$headers = @{Authorization="Bearer $($login.access_token)"}
$cases = (Invoke-RestMethod -Uri "$base/cases" -Headers $headers).items
$cases | Select-Object id,account_no,status,@{Name='class';Expression={$_.irac.current_class}}
$cid = Read-Host 'Enter a synthetic open overdue case ID'
$path = "$base/cases/$cid/risk"
$original = Invoke-RestMethod -Uri $path -Headers $headers
$original | Select-Object score,tier,effective_score,effective_tier,override_status
$preview = Invoke-RestMethod -Method Post -Uri "$path/what-if" -Headers $headers -ContentType 'application/json' -Body (@{factor='bureau';bureau_score=750} | ConvertTo-Json)
$preview | Select-Object original_score,hypothetical_score,original_tier,hypothetical_tier,persisted
if ($original.override_status -in @('active','stale')) { throw 'Existing override: choose another case' }
if ($original.suggested_channel -eq 'no_recovery_action') { throw 'Choose an open overdue case' }
$decision = @{baseline_token=$original.baseline_token;expected_override_id=$original.latest_override_id;score=85;reason='Synthetic Phase 2C smoke test'}
$changed = Invoke-RestMethod -Method Post -Uri "$path/override" -Headers $headers -ContentType 'application/json' -Body ($decision | ConvertTo-Json)
$changed | Select-Object score,tier,effective_score,effective_tier,override_status
$clear = @{action='clear';baseline_token=$changed.baseline_token;expected_override_id=$changed.latest_override_id;reason='Synthetic test finished'}
Invoke-RestMethod -Method Post -Uri "$path/override" -Headers $headers -ContentType 'application/json' -Body ($clear | ConvertTo-Json) | Select-Object score,tier,effective_score,effective_tier,override_status
(Invoke-RestMethod -Uri "$path/overrides" -Headers $headers).items
Invoke-RestMethod -Method Post -Uri "$base/auth/logout" -Headers $headers
```

## API contracts

* GET `/cases/{id}/risk`: original `score`, `score_hundredths`, `tier`, `suggested_channel`, reasons and factor contributions remain unchanged. New `effective_score`, `effective_score_hundredths`, `effective_tier`, `effective_suggested_channel`, `override_status` and `override` fields describe the current decision. Managers get a baseline token and latest override identifier. `POST /risk/assess` under the case also returns these fields, but persists only the original calculated result.
* POST `/cases/{id}/risk/what-if` (alias `/cases/{id}/whatif`): L2 only. One of eleven factor keys (`overdue`, `security`, `product`, `missed`, `bureau`, `rating`, `enquiries`, `inactivity`, `statement`, `borrower_statement`, `income`), plus either integer `subscore` 0–100 or (only for `bureau`) integer `bureau_score` 300–900. Substitutes one contribution; original missing-data flags and actual IRAC/status safeguards stay unchanged. A hypothetical overdue subscore is not a payment or classification change. No writes or audit events. Returns score delta in hundredths, before/after scores and tiers, and `persisted:false`.
* POST `/cases/{id}/risk/override` (alias `/cases/{id}/score/override`): L1/L2 in scope. `action` defaults to `set`; `score` 0–100, `tier` 1–3, or both. A score-only override recalculates tier subject to the actual classification; a tier-only override preserves the original score. Explicit tiers violating regulatory priority floors are rejected. `reason` is a nonblank single line of at most 500 characters. Required `baseline_token` and `expected_override_id` (null if no prior decision) come from current GET risk. Outdated tokens or decision identifiers return 409; refresh before retrying. To clear, send `action:clear`, the two current identifiers and a reason, with neither score nor tier. Every set/clear appends a decision linked to a preserved calculated assessment and audit event. Agents/executives cannot set or clear.
* GET `/cases/{id}/risk/overrides`: scoped, paginated decision history. Full reasons and actor IDs are manager-only; ordinary risk history remains original calculated assessments. Queue ranks by effective tier, effective score in hundredths, overdue days, and ID.

## Deliberate limits

* Only synthetic data. Do not enter names, phone numbers, account numbers, or real financial details in override reasons; reasons are stored as text in the database and restricted in the API. The audit payload contains a reason digest, not its full text. The existing chain verification checks audit events, not independently the referenced override table. Production database controls, encryption/retention and external audit anchoring remain pending.
* A decision is effective only when its latest recorded baseline matches current calculated data, status and signal revision. A new day-end snapshot or changed signal revision makes it stale; current calculated values are used. It is not a permanent expiry ledger; if an identical baseline returns, it can become active again. Clear or replace a stale decision explicitly if needed.
* No regulatory class changes, actual payment changes, communication, field allocation, or external credit actions. Mandatory SMA-2/NPA priority, dispute pause, hardship review and no-action conditions remain in force as recommendations. Central compliance execution is still pending. No maker-checker approval for individual override is specified in M3.4; policy configuration governance is separate and pending.
* SQLite local tests and opt-in PostgreSQL test configuration. Live PostgreSQL/concurrent writer validation and frontend controls remain pending; prototype only. The original risk scoring model and fixed weights remain unchanged.
