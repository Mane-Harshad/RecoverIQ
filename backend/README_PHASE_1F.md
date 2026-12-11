# Phase 1F — Extended term-loan classification and day-end job

Requires Phase 1E (revision 0004, 59 tests). Extract into the existing project root, **merge** folders and replace matching files. Do not delete `backend`, `.env`, database or `.venv`. Stop both servers and securely back up the database and environment before migration. No new dependencies. From `backend`:

```powershell
.\.venv\Scripts\python.exe -m pytest tests -q
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m app.run_day_end --portfolio demo-bank --actor demo.executive
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Expected: 79 tests, migration 0005 (head), JSON job result containing `cases_checked`, `as_of_date`, `already_completed`. Repeat the job to confirm `already_completed: true`. Existing snapshots for a day are reused without rewriting, including pre-upgrade baseline snapshots. Extended fields first appear on a new snapshot date. No seed or password reset needed. No frontend changes; new fields are returned via existing case and IRAC history APIs, but dedicated extended-class/provision UI and browser testing remain pending.

## Job scheduling

The CLI processes the most recently completed IST calendar day only. Existing data must represent reconciled day-end balances; it does not reconstruct historical balances, replay missed dates, or claim accounting accuracy. Run manually first. Optional: from backend, run `./register_local_day_end.ps1` to register an interactive-user Windows Task Scheduler job at 00:15 IST daily. It uses the existing `.venv` and `.env`, no password stored, requires Windows timezone India Standard Time and a logged-in user, and refuses to overwrite an existing task. No scheduler runs until explicitly registered. Check task history / last run result. To remove: `Unregister-ScheduledTask -TaskName 'RecoverIQ-Local-DayEnd' -Confirm:$false`. The task will not run on a powered-off machine; delayed runs evaluate only the latest completed day. Production must use a dedicated job identity, durable job queue, reconciled ledger, monitored scheduler and PostgreSQL concurrency validation. The local job uses a specified active executive for audit FK attribution, with `trigger: scheduled` marking automated execution; this does not authenticate the executive or imply human approval. The CLI is a privileged local operator tool, not a public endpoint. SQLite local development only; do not run concurrent writes during scheduled processing. PostgreSQL row locking and actual scheduled execution on Windows not tested here.

## Engine scope and source checks

Specification §3.2–3.5 and M2.1–M2.8. Baseline 90-day term-loan thresholds and independent three-missed-EMI flag retained. Calendar ageing: bank and NBFC ML/UL 12 months; NBFC BL 18 months (RBI NBFC directions paragraphs 45–46, 52–56). Prototype boundary convention is sub-standard through the calendar anniversary and doubtful the following day; D1 through its 12-month anniversary, D2 through 36 months, then D3. Verify boundary interpretation and exceptions with the lender before operational use. Unknown NBFC layer is flagged; no estimate calculated for an unconfirmed layer. NPA entry is earliest observed snapshot of the current recorded NPA episode, not necessarily actual historical entry; a dated lender-confirmed entry can be supplied. Never automatically treat an aged account as loss. Loss requires a lender-recorded finding; no automatic write-off or upgrade from loss. Normal NPA cures require all arrears on the facility cleared; **borrower-wide cross-facility rules, special products, non-DPD NPA triggers, restructuring, fraud/security erosion, and source-system completeness remain pending.**

References (RBI 2025 Directions, search results indicate updated 1 October 2026):
- Commercial banks: https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13146
- NBFC: https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12948

The specification explicitly marked its provisioning rates as needing confirmation. Rather than assuming universal rates, this increment requires dated exposure, tangible eligible security and class-specific lender-supplied rates in basis points. This is an indicative arithmetic calculation, not an official regulatory provision or posted accounting entry. Guarantee flags alone never count as security. Standard asset sector rates, exceptional exposures, security eligibility, actual provisioning floors and income-recognition accounting require institutional policy validation. No made-up collateral valuations. The `interest_suspense_estimate_paise` field is the unpaid scheduled overdue interest indicator, not actual accrued-interest reversal, general ledger or posted suspense balance. M2.5/M2.8 remain incomplete. No real borrower data or production finance decisions.

## New API contracts

Both require an executive bearer token, existing portfolio scope. `PUT /cases/{id}/irac-financial-input` is a full dated replacement only before a snapshot exists. Date must be current IST business day or latest completed day; source reference must be an opaque reference, never personal data. Example payload (use current business date and correct class/rates, synthetic example only):

```json
{"as_of_date":"2026-12-12","exposure_paise":100000,"eligible_security_paise":0,"secured_rate_bps":1500,"unsecured_rate_bps":2500,"rate_class":"Sub-standard","source_ref":"DEMO-STATEMENT-1"}
```

Optional `confirmed_npa_since` and `loss_finding_ref`; loss requires 10000 bps for both rates and explicit recorded finding for a new loss classification. Rates for all other classes must be reviewed externally. Existing snapshots cannot be edited using this endpoint. Audit stores opaque reference and input amounts. These are staff-recorded inputs, not maker-checker approval or independent lender verification. Estimates are calculated at next eligible day-end snapshot only. Missing data, mismatch of actual versus rate class, unconfirmed layer or security mismatch yields null, not zero. Aggregate `GET /portfolio/provision-estimate` returns known sum, class totals, estimated and missing case counts for **tracked recovery cases only**, not all loans of an institution. `complete` means every tracked case has an estimate for latest completed date; it does not mean regulatory completeness. No value when no cases have usable estimates. Existing `POST /jobs/day-end/run` continues to require executive authentication; per-date job marker and same-day snapshot reuse prevent repeat processing. `GET /cases/{id}/irac-history` adds dates, age basis, estimate status and financial estimate fields. No payment posting enabled.
