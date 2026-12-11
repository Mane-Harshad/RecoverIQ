# RecoverIQ — Phase 1B: Auth, Intake and Audit

Incremental update to Phase 1A. Based on specification §§2, 3.3–3.4, M1, M2, M12, 7 and 8. Do not replace the project, your existing .env, or .venv. Extract the archive into the RecoverIQ root. Only backend files are changed; frontend continues to use its existing demo data until the integration increment. Use synthetic data only, and bind the API to loopback.

## Start (Windows PowerShell)

Stop an existing backend with Ctrl+C. From the project root:

```powershell
cd backend
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m pytest -q
```

Expected: **40 passed**. These tests create isolated SQLite databases and run both migrations; they never modify your configured database.

### Choose ONE database option

**A — Existing PostgreSQL/PostGIS:** If you already configured Phase 1A PostgreSQL, reuse the same database and environment values (see README.md §2). Run `docker compose up -d db` if using the supplied Compose service. Ensure `DATABASE_URL`, if defined, points to that same database. Do not use `docker compose down -v` or delete your database. Back up any existing data before migrating.

**B — Local SQLite development:** If PostgreSQL is not set up yet, use a persistent local SQLite file for this incremental API test. This is not production or PostGIS validation. From `backend/`, run:

```powershell
$env:DATABASE_URL = 'sqlite:///./recoveriq_dev.db'
```

Option B does not replace or migrate any existing PostgreSQL database. Keep the same working directory and database URL for each backend command. The SQLite file and JWT secret must never be committed.

### Migrate, seed and launch

Run in the same backend PowerShell session:

```powershell
$env:RECOVERIQ_JWT_SECRET = (.\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_urlsafe(48))")
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m app.seed
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Expected migration revision: `0002 (head)`. The seed creates a synthetic portfolio, eight sample accounts and six scoped staff users. Passwords are generated uniquely and printed **only when a user is created**. Save them securely; do not paste them into chats or commits. Rerunning seed does not reset credentials or overwrite existing schedules. It skips branches that already contain scoped cases. A fresh JWT secret invalidates prior tokens; generating a new secret each local session is appropriate for this development stage. If migrating a previously populated Phase 1A database, old cases have no scope and remain inaccessible until an explicit scope migration is planned; do not reassign them automatically. The usual Phase 1A database is empty.

Check `http://127.0.0.1:8000/health` and `http://127.0.0.1:8000/ready`; both should return HTTP 200. Readiness checks table presence, not full schema correctness.

## Test the actual API (second PowerShell terminal)

Use the generated `demo.l2` credentials. The password is read from a secure prompt and used only for the local HTTP call. Don't paste credentials into command history.

```powershell
$body = @{username='demo.l2'; password=(New-Object System.Net.NetworkCredential('',(Read-Host 'demo.l2 password' -AsSecureString))).Password} | ConvertTo-Json
$login = Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:8000/auth/login' -ContentType 'application/json' -Body $body
Remove-Variable body
$headers = @{Authorization = "Bearer $($login.access_token)"}
Invoke-RestMethod -Uri 'http://127.0.0.1:8000/auth/me' -Headers $headers
$cases = Invoke-RestMethod -Uri 'http://127.0.0.1:8000/cases' -Headers $headers
$cases.items | ConvertTo-Json -Depth 6
$cid = $cases.items[0].id
Invoke-RestMethod -Uri "http://127.0.0.1:8000/cases/$cid/timeline" -Headers $headers | ConvertTo-Json -Depth 8
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:8000/auth/logout' -Headers $headers
Remove-Variable login,headers
```

Expected: role `l2`; four Mumbai cases spanning SMA-0, SMA-1, SMA-2 and Sub-standard as of last completed India day-end (assuming freshly seeded on the same day). The next authenticated request with the logged-out token is rejected. The `demo.agent` user can see only two assigned Mumbai cases; `demo.agent2` starts with no assignments. `demo.l2.other` sees Pune only, `demo.l1` sees the West region, and `demo.executive` sees the whole synthetic portfolio.

## API contract

| Method | Path | Authorization |
|---|---|---|
| POST | /auth/login | Staff credentials; 1-hour JWT, revocable persisted session |
| GET | /auth/me | Signed-in staff |
| POST | /auth/logout | Signed-in staff; revokes current session |
| POST | /intake/upload | L2 only; JSON body `{ "rows": [...] }` |
| GET | /intake/{id}/rejections | Batch owner; downloadable CSV |
| GET | /cases | Scoped, paginated staff access |
| GET | /cases/{id} | Scoped staff access |
| GET | /cases/{id}/timeline | Scoped case events |
| GET | /cases/{id}/irac-history | Scoped snapshots |
| POST | /cases/{id}/assign | L2/L1 within scope; same-branch agent only |
| GET | /audit | Agent own events; L2 branch; L1 region; executive portfolio |
| GET | /audit/verify-chain | Executive only |
| POST | /jobs/day-end/run | Executive only; latest completed day, repeat-safe snapshots |

Request example for `/intake/upload` (replace due date with an overdue date relative to the most recent completed India day-end):

```json
{"rows":[{"account_no":"DEMO-EXTRA-001","borrower_ref":"DEMO-EXTRA-B","product_type":"Personal loan","is_secured":false,"guarantee_flag":false,"instalments":[{"sequence":1,"due_date":"2026-10-01","principal_due_paise":100000,"interest_due_paise":5000,"principal_paid_paise":0,"interest_paid_paise":0}]}]}
```

No actual customer names, contacts, addresses, or identity numbers. Staff portfolio/branch is determined from the database, not caller input. Maximum 200 rows per request; all money fields are integer paise. Input balances must represent the most recent completed day-end. Exact repeat rows reuse existing cases; safe metadata changes update the record, while conflicting borrower or schedule balances are rejected until a controlled correction/payment ledger exists. The upload response reports created/repeated/updated/rejected counts. Invalid rows do not prevent valid rows in the same request from being committed. No CSV upload adapter yet; rejection report is CSV. No non-overdue accounts created by intake. Manual assignment records an event; automatic routing comes later. No cross-branch assignment transfers yet.

## Verification and limits

The schema adds staff, staff_session, case_scope, intake_batch, case_event and audit_head; no Phase 1A schema replacement. API scoping is server-enforced, but PostgreSQL row-level security has NOT yet been implemented. Only account-number masking is implemented because real PII is not collected. Auth has Argon2id hashing, fixed HS256 algorithm, expiry, revocation, and a temporary per-account login lock; production rate limiting, refresh flow, MFA, TLS, CORS/CSRF strategy and session cleanup remain future work. Audit chains are per portfolio with a stored head, hashed canonical content and sequence; they detect direct event changes and tail deletion, not a privileged attacker rewriting both chain and head. No external root anchoring, location metadata, failed-login logging, or read-access audit yet. Successful login/logout, intake, snapshots, assignment and manual day-end runs are logged. The baseline IRAC kernel is unchanged; no scheduler, production provisioning, full NPA classes or lender-specific regulatory validation yet. A live PostgreSQL/PostGIS service and Windows were not available in the authoring environment. The backend is not yet connected to the frontend. Do not expose to real borrower data or public traffic.

Next: PostgreSQL integration validation, CSV intake adapter and remaining case record fields, database RLS, then frontend authentication and cases/IRAC migration. The full M1/M2/M12 modules are not yet complete.
