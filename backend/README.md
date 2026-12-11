# RecoverIQ backend — Phase 1A

Initial data spine and deterministic term-loan classification kernel, based on RecoverIQ_Specification.md v1.0 §§3.3–3.4, M1, M2, 7.2 and 12.3. This patch introduces only `backend/`; it does not modify the Next.js project. The existing website will continue to show its current fixture data until integration.

## 1. Local setup (Windows / PowerShell)

Use Python 3.10 or later. From the RecoverIQ root after extracting the patch:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m pytest -q
```

The test suite uses temporary SQLite files for migration and constraint tests, and no external services or credentials. This is not a substitute for integration tests on PostgreSQL.

Start the API without a database if you want to check the service first:

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

`http://127.0.0.1:8000/health` returns `{"service":"recoveriq","status":"ok"}`. `/ready` returns 503 until the DB is configured and the initial case table exists. Stop the API using Ctrl+C before starting it with database settings below.

## 2. PostgreSQL/PostGIS development database

Docker Desktop with Compose is required for this option. The Compose service binds only to loopback and persists development data in a named volume. Alternatively, use an existing local PostgreSQL instance, with the relevant environment variables below. No Redis service is needed for this phase.

```powershell
Copy-Item .env.example .env
```

Open `backend/.env` and replace `replace-with-local-password` with a unique development-only password. Do not commit `.env`. Then run:

```powershell
docker compose up -d db
docker compose ps
```

Wait until the database is healthy. The application and migration runner read process environment variables (Docker Compose reads `.env` separately). Set the same values in your PowerShell session:

```powershell
$env:POSTGRES_DB = 'recoveriq'
$env:POSTGRES_USER = 'recoveriq'
$env:POSTGRES_PORT = '5432'
$env:POSTGRES_PASSWORD = Read-Host 'Enter the same local database password'
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

If you use a different host or port, set `POSTGRES_HOST` and `POSTGRES_PORT` accordingly. `DATABASE_URL` can be used as an alternative to these individual variables (use the `postgresql+psycopg` driver scheme); if set, it takes precedence. The readiness URL should return `{"status":"ready"}` after the migration.

No frontend requests or application data endpoints are connected in Phase 1A. The initial database is empty. Do not use actual customer data or expose the API to the Internet.

## 3. Scope

- FastAPI health endpoint and limited database readiness check.
- Versioned Alembic migration 0001 and six initial SQLAlchemy tables: portfolio, borrower (identifier only), loan_account, instalment, recovery_case, irac_snapshot.
- Unique portfolio/account number and at most one recovery case per account. Future intake service must create the case in the same transaction and implement idempotent updates.
- Integer paise rather than floating point currency, independent security and guarantee flags, foreign keys and balance constraints.
- Baseline day-end classification: Standard, SMA-0/1/2, initial Sub-standard, independent missed-instalment default flag, partial payment and full arrears clearance checks. Input balances must be as of the requested day-end; this kernel does not reconstruct historical payments.
- Seven boundary vectors from §3.3 and related tests. T2 duplicate CSV upload is NOT completed by uniqueness constraints alone.

## 4. Deferred work and safety boundaries

No account access endpoints, real data, intake service, day-end scheduler, authentication, authorization/RLS, audit chain, payment ledger, live synchronization, provisioning, penalties, NPA ageing/doubtful/loss classification, lender-specific policies or borrower-wide asset classification rules are implemented yet. PII collection is deferred until encryption and role-based masking are in place. The enum deliberately rejects unsupported prior classes. The schema will be extended via further migrations, not replaced. The baseline formula and test vectors are from the specification, not a certification of current RBI compliance; verify the relevant lender-specific RBI Directions before production implementation or use. Term loans only at this stage; revolving and restructured products require separate rules.

## 5. Next increment

Phase 1B: staff authentication, role/tenant boundaries, audit events, idempotent synthetic data intake, shared case APIs and persisted day-end snapshots. Then migrate the existing case screens to backend responses; do not silently fall back to fixtures if the API fails. Build the remaining modules in the specification's §15 order.

## Verification

30 automated tests passed in the authoring environment on Python 3.13 with FastAPI 0.128.2, SQLAlchemy 2.0.50, Alembic 1.18.4, pytest 9.0.2 and httpx 0.28.1. A live PostgreSQL/PostGIS service and the user's Windows environment were not available for testing. Dependency ranges support Python 3.10+; install and run the tests locally to validate your environment.
