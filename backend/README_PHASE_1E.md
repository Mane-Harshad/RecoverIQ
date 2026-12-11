# Phase 1E — Contact privacy and preference ledger

This incremental backend-only update requires the complete Phase 1D backend (50 tests, database revision `0003`). It does not change the existing frontend. It implements a first portion of M1.7, M12.6, M12.7 and M12.9 from the RecoverIQ specification, not the entire compliance module.

## Install (Windows PowerShell)

Stop both servers. Back up the existing database and `.env` separately and securely (never commit either). Extract the archive into the **existing project root**, merging the `backend` folder rather than replacing it. From that root:

```powershell
cd backend
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m pytest tests -q
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m app.configure_contact_key
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Expected: 59 tests passed, current revision initially `0003` and finally `0004 (head)`. Do not run the seed again. The key setup requires an existing `.env` and migrated database. It retains a configured key and refuses to generate a replacement if encrypted records already exist. If a key is supplied from the process environment it is retained there (configure your secret manager or persist it securely yourself). Back up the contact key separately from the encrypted database. Loss or unplanned replacement of that key makes the existing encrypted fields unreadable. This local setup is not production key management. No live PostgreSQL/Windows test was performed for this increment.

Health and readiness: `http://127.0.0.1:8000/health` and `/ready`. Readiness verifies database tables, not encryption key availability; contact operations fail closed on a missing or invalid key. Run the key setup even if readiness is already green.

## API contracts

All six endpoints require the existing staff bearer token and case scope. Sensitive reads/writes return `Cache-Control: no-store`. All successful operations log an audit event; contact values and meeting-place text are excluded from audit payloads. Validation errors do not echo raw submitted contact details.

| Method | Path | Roles |
|---|---|---|
| PUT | `/cases/{id}/contact` | L2, own branch |
| GET | `/cases/{id}/contact` | All staff, within scope and role masking |
| PUT | `/cases/{id}/preferences` | Assigned agent, scoped L2 |
| GET | `/cases/{id}/preferences` | Assigned agent, scoped L2 |
| POST | `/cases/{id}/consents` | Assigned agent, scoped L2 |
| GET | `/cases/{id}/consents` | Assigned agent, scoped L2 |

Contact PUT is full replacement: `{"name":"Synthetic Test","phone":"+919000000001","address":"Synthetic Example Road"}`. This is demonstration data only; no outbound contact is triggered. GET returns `{"contact":null}` until populated. Agent/L2 read full contact; L1/executive receive initials, last four phone digits and city; L1 also receives PIN code if recorded. Contact fields are deliberately case-scoped rather than a global borrower record so an update authorized for one case does not silently modify contacts for another branch's case. Cross-case borrower consolidation is deferred. No PAN/Aadhaar fields are accepted.

Preference PUT is a full replacement (not PATCH). Example:

```json
{"language":"Marathi","window_start":"10:00","window_end":"12:00","preferred_place":"Synthetic meeting place","blocked_channels":["call","sms"]}
```

Times are local Asia/Kolkata, optional but supplied as a pair, same-day increasing window; place is encrypted. Languages: English, Hindi, Marathi, Kannada, Telugu. Channels: sms, whatsapp, email, call, visit. Preference language is distinct from the initial intake routing language until the later routing integration. GET returns null until explicitly saved. Missing preferences are not permission to contact.

Consent POST example: `{"purpose":"sms","granted":true,"expires_at":"2027-12-31T00:00:00+05:30"}` (use a future date at test time). Withdraw with `{"purpose":"sms","granted":false}`. Purpose values: sms, whatsapp, email, call_recording, selfie, bureau_pull, statement_pull. A grant needs a future timezone-aware expiry, and revocation has no expiry. Each action appends a record. GET summarizes latest decisions and whether they remain active, with a history count. Audit timeline records the individual actions. These are staff-recorded consent declarations, not independently authenticated borrower consent. No message, visit, call, recording or data pull is authorized or sent by these endpoints. A later centralized compliance gate must enforce preferences, explicit consent, quiet hours, contact limits and dispute holds before any provider integration is enabled.

## Data protection and remaining scope

AES-256-GCM with random 96-bit nonces, separate key from JWT, and associated data binds ciphertext to case and field. Contact name/phone/address and preferred place are encrypted; identifiers, routing metadata, contact window, blocked channels and consent metadata are still ordinary database columns. Local SQLite storage is not fully encrypted at rest. Production TLS, KMS and rotation, encrypted backups, retention/deletion, database-level RLS, borrower OTP/consent proof, external audit anchoring, outbound compliance enforcement and media encryption remain pending. SQLite has limited write concurrency; production PostgreSQL validation remains required. No real borrower data should be loaded into this development environment.

## Optional manual smoke test

With FastAPI running, use PowerShell from any directory. This does not change existing case records, though login and contact view are audited.

```powershell
$credential = Get-Credential -UserName 'demo.l2' -Message 'RecoverIQ local staff login'
$body = @{username=$credential.UserName;password=$credential.GetNetworkCredential().Password} | ConvertTo-Json
$login = Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:8000/auth/login' -ContentType 'application/json' -Body $body
Remove-Variable body,credential
$headers = @{Authorization="Bearer $($login.access_token)"}
$cases = Invoke-RestMethod -Uri 'http://127.0.0.1:8000/cases' -Headers $headers
$id = $cases.items[0].id
Invoke-RestMethod -Uri "http://127.0.0.1:8000/cases/$id/contact" -Headers $headers
Invoke-RestMethod -Uri "http://127.0.0.1:8000/cases/$id/preferences" -Headers $headers
Invoke-RestMethod -Uri "http://127.0.0.1:8000/cases/$id/consents" -Headers $headers
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:8000/auth/logout' -Headers $headers
Remove-Variable login,headers
```

For untouched seeded cases, contact and preferences are null and current consent is empty. This is intentional: there are no invented contact details or granted consents. Automated tests cover the write/read workflows with isolated synthetic data.
