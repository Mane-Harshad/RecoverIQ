# Phase 1D — Connected staff workspace

Apply after Phase 1C (`0003`). This package changes the existing frontend and adds persistent local backend environment support. It does not modify the database schema or reset any data. The previous prototype remains available only in an explicitly selected prototype mode, for synthetic demo use. Do not use prototype mode for real borrower information.

## Setup (Windows PowerShell)

1. Stop both running development servers. Back up the existing database. Extract this incremental package into the project root, alongside `app/`, `components/`, `lib/`, and `backend/`. Replace the corresponding files only. Do not delete the database, `.venv`, `.env` or `node_modules`.
2. From the project root:

```powershell
cd backend
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m pytest -q
```

Expected: 50 passed (dependency warnings may appear).

3. Persist local configuration. For the existing `backend/recoveriq_dev.db` database used in Phase 1B/C:

```powershell
.\.venv\Scripts\python.exe -m app.configure_local
```

This command only creates `backend/.env` when it does not already exist and the original SQLite file exists. It refuses a conflicting `DATABASE_URL`. It preserves the current JWT signing secret if set, or generates a fresh local one if absent. A newly generated signing secret invalidates old tokens, not account passwords. No values are printed. For an existing `.env`, inspect it locally and ensure it contains the correct `DATABASE_URL` and a `RECOVERIQ_JWT_SECRET` of at least 32 bytes. If using PostgreSQL, keep your existing credentials and configure the same database; do not switch to SQLite. Explicit PowerShell environment variables override `.env`. Do not commit `.env` or share secrets. The backend `.gitignore` covers local DB and secret files; if they were already tracked, remove them from Git's index without deleting the local files before committing. Keep all data synthetic.

4. Check the migration state (this release adds no migrations):

```powershell
.\.venv\Scripts\python.exe -m alembic current
```

Expected: `0003 (head)`. Do not seed again.

5. Start FastAPI:

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Check `http://127.0.0.1:8000/health` and `/ready`. In a second terminal opened at the project root:

```powershell
$env:NEXT_PUBLIC_RECOVERIQ_MODE = 'live'
npx tsc --noEmit --incremental false
node --test tests/live-api-bridge.test.cjs
npm run dev
```

Expected: TypeScript exits without errors and 5 bridge tests pass. No new npm dependencies. Open `http://localhost:3000/login` (or the port Next prints). Use the staff username/password created by Phase 1B, e.g. `demo.l2`, not the old browser-local demo emails. Do not use old hardcoded prototype passwords.

## Verify actual flows

- Sign in as `demo.l2`: see the Mumbai branch cases, real DPD and scheduled arrears. Search, filter and export the scoped data. Open a case, confirm its story, classification history and audit timeline.
- Sign out. Sign in as `demo.agent`: only assigned cases should appear and account numbers are masked. A manager case ID outside the agent's assignments should return not found when opened directly.
- Sign in as `demo.l2.other`: Pune scope only. L1 and executive roles have the backend-authorized regional/portfolio scope respectively.
- Sign in as L2 and use Case intake. Generate a sample in the backend terminal (separate terminal, inside backend): `.\.venv\Scripts\python.exe -m app.example_csv --output sample_intake.csv`. If that file exists already, choose a different filename. Upload it, view the result, re-upload and confirm repeated rather than duplicate cases. Download the rejection report if needed.
- Sign in as executive to verify audit chain on Audit trail; IRAC monitor displays stored classifications and snapshot dates. The classification job remains manually callable through the backend API; this increment does not schedule it.
- Refresh or open a new tab to verify session restoration. Logout revokes the backend session. Restart both servers; the database configuration should persist via `.env`.

## Architecture and scope

The Next.js API route at `/api/recoveriq/...` is a fixed allowlist bridge to FastAPI. Only the server holds the bearer token in an HttpOnly cookie, with SameSite=Lax, Secure on HTTPS, bounded expiry, same-origin checks for writes, no-store responses, and no client-provided Authorization forwarding. FastAPI still enforces roles and record scopes. The bridge defaults to `http://127.0.0.1:8000`; for a different trusted backend set `RECOVERIQ_API_URL` in the Next server environment (not `NEXT_PUBLIC_`). Keep FastAPI bound to loopback for local development. Production HTTPS, proxy trust, deployment security and PostgreSQL testing are separate tasks.

Connected mode is the default. The existing shell, typography and styles are reused. Live views contain only the data and operations supported by the Phase 1C API. Existing mock analytics, allocation, payment, field-execution, borrower, registration and configuration screens are not exposed as live features; staff sidebar hides unmigrated modules and direct staff routes display a not-connected notice. Borrower/admin/registration prototype routes redirect to login in connected mode. The original prototype components are retained. To preview them intentionally, stop Next, set `$env:NEXT_PUBLIC_RECOVERIQ_MODE = 'prototype'`, and restart `npm run dev`; to return, set it to `live` and restart. For production builds set the chosen mode before building. Prototype login is separate from the connected session. Never enter live credentials or real data in prototype mode.

Phase 1D does not finish the full specification. The shared case record, snapshot history, baseline case summary, CSV upload and audit reads are wired; remaining M1/M2/M12 capabilities, real-time synchronization (two-second acceptance target), full risk intelligence, additional roles/services, PostgreSQL RLS, encrypted borrower PII, and all other modules are pending. The case list loads scoped pages from the backend for this local development increment; scalable server-side filters and aggregate endpoints remain to be added. Browser-based end-to-end verification and production build verification remain pending.

## Validation performed for this package

- 50/50 backend tests passed against isolated SQLite databases.
- 5/5 Next API route handler tests passed using real NextRequest/NextResponse with stubbed upstream calls.
- TypeScript no-emit type check passed on the combined project using the supplied dependencies.
- Separate smoke test against an actual local FastAPI process and isolated migrated SQLite DB passed: login, session lookup, scoped reads, masked agent account numbers, unauthorized case denial, case story, and logout revocation.
- Full browser rendering/Next build and PostgreSQL/PostGIS were not tested here. The supplied archive contains Windows-native Next.js dependencies; use the above Windows workflow to validate visuals and interactions.
