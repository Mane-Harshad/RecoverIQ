# RecoverIQ
### Intelligent, Risk-Led Loan Recovery and NPA Prevention Platform

**RecoverIQ** is a proposed unified recovery management platform for banks, NBFCs, and digital lenders. It combines explainable risk intelligence, automated recovery workflows, offline-first field operations, and auditable decision-making to help financial institutions identify high-risk loan accounts, prioritise recovery actions, and prevent avoidable NPA slippage.

## The Problem

Traditional loan recovery operations often suffer from fragmented case records, delayed updates, and uniform recovery strategies that fail to account for individual borrower risk.

This creates several challenges:

- **Fragmented case management:** Duplicate records, disconnected information, and delayed updates across recovery teams.
- **Inefficient recovery allocation:** Applying similar recovery strategies to borrowers with different repayment risks increases operational costs.
- **Unverified field activity:** Limited evidence of field visits and borrower interactions weakens accountability and audit readiness.
- **Reactive NPA management:** Institutions often intervene after an account has already deteriorated, reducing opportunities for early recovery.
- **Limited operational visibility:** Managers lack a unified view of recovery performance, agent activity, portfolio ageing, and recovery costs.

## Our Solution

RecoverIQ proposes a shared, mobile-first platform that connects the entire loan recovery lifecycle through risk-based decisions and auditable workflows.

Instead of treating every overdue account equally, the platform evaluates repayment risk, classifies account status using deterministic IRAC rules, and recommends suitable recovery actions.

Its approach combines three core capabilities:

1. **Risk Intelligence:** DPD, SMA and NPA classification, explainable risk scoring, default indicators, and predictive slippage analysis.
2. **Field and Digital Recovery:** Offline worklists, GPS-verified visits, multilingual interaction records, digital payment links, promises to pay, and escalation workflows.
3. **Live Operational Visibility:** Recovery analytics, portfolio ageing, cost tracking, agent performance, and role-based dashboards.

The platform is designed around one shared case record per loan account, supported by masked data, consent controls, role-based access, and an auditable activity trail.

## Key Features

### 1. Risk Intelligence and NPA Prevention
- Days Past Due (DPD), SMA, and NPA classification.
- Explainable risk scoring on a 0–100 scale using 11 weighted factors.
- Risk assessment using repayment behaviour, bureau information, collateral, and other case signals.
- Predictive slippage analysis to identify accounts at risk of moving into a worse classification.
- Risk-based recovery prioritisation and workload allocation.

### 2. Intelligent Recovery Workflows
- Three recovery priority tiers based on risk scores:
  - Tier 1: High risk (70–100).
  - Tier 2: Medium risk (40–69).
  - Tier 3: Lower risk (0–39).
- Digital self-cure for suitable lower-risk accounts.
- Field intervention for higher-risk accounts.
- Promise-to-pay tracking, broken-promise escalation, and dispute handling.
- Cure ladder recommendations specifying the repayment amount and deadline needed to prevent further deterioration.

### 3. Offline-First Field Operations
- Offline agent worklists and case history.
- GPS-stamped field visits and multilingual notes.
- Consent-based photo and audio evidence.
- Visit verification using timestamps, geofencing, and manager review.
- Synchronisation of offline events when connectivity returns.

### 4. Digital Borrower Engagement
- SMS, WhatsApp, and email payment links.
- Digital self-service for viewing dues and making payments.
- Promise-to-pay and dispute submission.
- Digital receipts and repayment confirmation.
- Multilingual borrower interactions and respectful contact policies.

### 5. Compliance and Auditability
- Configurable contact policies and quiet hours.
- Shared contact limits across communication channels.
- Dispute-based pauses on recovery nudges.
- Role-scoped authorisation and protected case records.
- Hash-chained audit events for tamper-evident case history.
- Human review for SMA-2 and NPA accounts.

### 6. Analytics and Live Monitoring
- Recovery rate and portfolio ageing.
- Cost per rupee recovered.
- NPA slippage and digital self-cure rates.
- Promise-to-pay fulfilment.
- Verified field activity and agent performance.
- Borrower complaint and policy compliance monitoring.

## What Makes RecoverIQ Different?

RecoverIQ focuses on preventing account deterioration rather than simply managing overdue accounts.

| Innovation | What makes it valuable |
|---|---|
| **Independent IRAC Classification** | Regulatory classification is determined through deterministic rules, independently of AI predictions. |
| **Predictive Slippage** | Forecasts the possibility of an account moving into a worse risk classification, supporting earlier intervention. |
| **Actionable Cure Ladder** | Identifies the repayment amount and deadline required to prevent further account deterioration. |
| **Explainable Risk Intelligence** | Provides transparent risk factors, reason codes, and what-if analysis instead of relying on unexplained scores. |
| **Cross-Channel Compliance Gate** | Enforces shared contact limits, quiet hours, and dispute-related communication pauses. |
| **Tamper-Evident Field Evidence** | Combines GPS-stamped, consented evidence with hash-chained records for traceable recovery activity. |

### Beyond Conventional Recovery Management

The key distinction is the connection between risk assessment and the next recovery action.

RecoverIQ does not stop at identifying a high-risk account. It aims to determine:

- Why the account is considered high risk.
- Whether the account is likely to deteriorate further.
- What repayment action could prevent that deterioration.
- Whether digital recovery or field intervention is more appropriate.
- Whether the action complies with contact and consent policies.
- Whether the resulting activity can be verified and audited.

## Technical Architecture

RecoverIQ follows a layered architecture designed for modularity, security, and reliable data synchronisation.

| Layer | Proposed technologies and responsibilities |
|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| API and Backend | Python, FastAPI, Celery / scheduled jobs |
| Database and Geospatial Data | PostgreSQL, PostGIS |
| Caching and Queues | Redis |
| Offline Functionality | Progressive Web App, Service Workers, IndexedDB |
| Maps and Visualisation | Leaflet, OpenStreetMap, Recharts / ECharts |
| Risk Intelligence | Weighted scoring; XGBoost and SHAP as future ML capabilities |
| Speech and NLP | Indic speech-to-text, language lexicon / IndicBERT |
| Payments | Razorpay / Cashfree gateway APIs |
| Security and Audit | JWT, OTP, Row-Level Security, TLS, AES-256, hash-chained events |
| Storage and Deployment | Encrypted object storage, Docker, Indian-region cloud infrastructure |

**Architecture principle:** Regulatory classification remains deterministic, while predictive intelligence supports risk assessment and recovery prioritisation. AI does not independently determine regulatory classification.

## End-to-End Workflow

1. **Account Intake:** Import overdue accounts through CSV or API.
2. **Validation:** Validate and deduplicate records, maintaining one case per loan account.
3. **Case Enrichment:** Gather repayment, bureau, collateral, and behavioural signals.
4. **Classification and Scoring:** Determine DPD / IRAC status and calculate an explainable risk score.
5. **Recovery Prioritisation:** Assign accounts to suitable digital or field recovery workflows.
6. **Recovery Execution:** Track payments, promises, field visits, disputes, and escalations.
7. **Verification:** Confirm payments and preserve evidence of recovery activity.
8. **Monitoring and Learning:** Analyse outcomes and support manager-approved improvements to scoring and next-action decisions.

## Stakeholders

RecoverIQ is designed around four role-based workflows:

- **Recovery Agents:** Access assigned cases, record interactions, log field visits, and initiate recovery actions.
- **Borrowers:** View outstanding dues, make payments, submit promises or disputes, and access digital receipts.
- **Managers (L1 / L2):** Allocate cases, monitor agent performance, review evidence, and handle escalations.
- **Executives:** Monitor portfolio recovery, NPA risk, operational costs, trends, and policy or model changes.

## Expected Impact

RecoverIQ aims to improve recovery operations through measurable indicators:

| Performance Indicator | Intended Outcome |
|---|---|
| Collection rate | Increase |
| Cost per rupee recovered | Decrease |
| NPA slippage rate | Decrease |
| Digital self-cure rate | Increase |
| Promise-to-pay fulfilment | Increase |
| Verified field activity | Increase |
| Borrower complaint rate | Decrease |
| Policy compliance rate | Increase |

It also promotes borrower dignity through multilingual access, hardship support, transparent repayment information, and respectful communication. Offline workflows and digital receipts can reduce unnecessary field journeys and paperwork.

## Project Vision

The long-term vision of RecoverIQ is to move loan recovery from a fragmented, reactive process to a **preventive, explainable, and evidence-driven system**.

By connecting regulatory classification, risk intelligence, recovery execution, borrower engagement, and auditability in one platform, RecoverIQ aims to help financial institutions make better recovery decisions while maintaining operational accountability and borrower fairness.

---

**RecoverIQ — Recover Smarter. Prevent Slippage. Build Trust.**
