# RecoverIQ — Product and Technical Specification

**AI-powered debt collections platform for banks and NBFCs**
Version 1.0 · 2 December 2026 · Prototype scope (working demo, built to scale)

> **One case. One trail. Full visibility.**

**How to read this document.** Sections 1–3 explain the problem, the users and the RBI rules in plain language. Sections 4–9 define what to build: flows, scoring, modules, data, APIs and configuration. Sections 10–12 cover the stack, the unique implementation ideas and the demo. Section 13 is the regulatory reference with circular numbers and a confidence tag for each fact.

Confidence tags used throughout:
- **[Verified]** read on the RBI website or an official source while preparing this document.
- **[Reported]** found in reputable secondary sources (law firms, financial press). Confirm the final text before quoting it.
- **[Confirm]** stated from general knowledge and not re-checked. Confirm before presenting.

---

## Contents

1. Overview
2. Users, roles and permissions
3. RBI foundation: IRAC, recovery conduct, data rules
4. System flow and architecture
5. Risk model: priority tiers, scoring, prognosis, cure amount
6. Modules and features (M1–M15)
7. Data model and state machines
8. API outline
9. Configuration keys and defaults
10. Technology stack
11. Unique implementation ideas
12. Demo plan, seed data and acceptance tests
13. Regulatory reference (what to verify, with circular numbers)
14. Problem-statement coverage matrix
15. Build order

---

## 1. Overview

### 1.1 The problem

Lenders still chase overdue loans with spreadsheets. Work is allocated by hand, updates arrive late, nobody can prove what a field agent actually did, and customer data is poorly maintained. The result:

- **Slow recovery and high cost-to-collect**, because every defaulter is treated alike and effort goes to the wrong accounts.
- **Accounts slide into "bad loan" (NPA) status** that could have been rescued earlier.
- **Compliance is hard to prove.** When an auditor or a borrower complains, the lender cannot show who contacted whom, when, from where and under which rule.
- **Several people work on one borrower without a shared record.** The agent, the call centre and the manager each see a different version.

### 1.2 The solution

RecoverIQ is a mobile-first platform where every overdue account has **exactly one case**, shared by field agents, managers, executives and automated nudges. It does six things:

1. **Classifies** each account as RBI's IRAC rules require, using fixed rules and no AI.
2. **Scores** each case from 0 to 100 with plain-language reasons, places it in a priority tier, and **predicts** who will slip into the next RBI class soon (prognosis, not just diagnosis).
3. **Routes** high-priority cases to field agents and low-priority cases to digital self-cure.
4. **Proves** every field action with GPS, time, a selfie with the borrower and the borrower's own voice, all in a tamper-evident log.
5. **Confirms** payment only when the payment gateway confirms it. A case is never shown Paid or Closed before that.
6. **Shows** managers and executives one live, role-restricted view of recovery, ageing, cost per recovery and regional sentiment.

### 1.3 Design principles

| # | Principle | What it means in the product |
|---|---|---|
| P1 | One case, one trail | One case per loan account (unique key). Every nudge, call, visit, note, payment and decision is an event on that case. |
| P2 | Rules decide the RBI class; AI only helps prioritise | The class (Standard, SMA, NPA) comes from days past due only. A score or model can never change it. |
| P3 | Paid means confirmed | Status becomes Paid only on a signed gateway confirmation, applied once. |
| P4 | Compliance by construction | The system blocks a nudge, call or visit outside allowed hours or limits, instead of only logging a violation. |
| P5 | Evidence over claims | A visit counts only with GPS, timestamp and selfie. A borrower statement counts with the original audio. |
| P6 | Explain everything | Every score shows reasons. Every override needs a written reason. Every rule change needs approval. |
| P7 | Fair to borrowers and agents | No use of religion, caste, gender or similar attributes. Regional sentiment is never part of a borrower's score. Leaderboards do not reward collection volume alone. |
| P8 | Configuration, not code | Thresholds, hours, weights, caps and legal limits live in configuration, scoped by lender, portfolio and region. |

### 1.4 Glossary (for readers new to banking)

| Term | Meaning |
|---|---|
| EMI | Equated Monthly Instalment: the fixed monthly repayment of a loan. |
| Overdue | Any amount not paid on its due date. |
| DPD | Days Past Due: how many days the oldest unpaid instalment has been overdue. |
| SMA-0 / 1 / 2 | Special Mention Account: early-warning labels for accounts overdue 1–30, 31–60 and 61–90 days. |
| NPA | Non-Performing Asset: a loan overdue beyond 90 days, officially "bad". |
| IRAC | Income Recognition, Asset Classification and Provisioning: the RBI rulebook for when a loan is bad and how much to set aside. |
| Provisioning | Money a lender sets aside from profit against expected loss. |
| Secured / unsecured | Secured loans are backed by collateral (car, house, gold). Unsecured loans, such as personal loans, are not. |
| Collateral, LTV | The asset pledged. LTV (loan-to-value) is loan outstanding divided by the asset's value. |
| Credit bureau / CIC | Credit Information Company (TransUnion CIBIL, Experian, Equifax, CRIF High Mark). It keeps credit history and issues a score from 300 to 900. Higher means lower risk. |
| Credit enquiry | A lender checking a person's credit report. Many in a short time suggests credit hunger. |
| Internal / external rating | A grade for borrower quality, AAA (best) to D (default), on the lender's own scale or from a rating agency. |
| PTP | Promise-to-Pay: a borrower's commitment to pay a stated amount by a stated date. |
| Cheque bounce / NACH return | A payment instruction rejected, usually for insufficient funds. |
| SARFAESI, DRT, IBC, Section 138 | Legal routes to recover dues: seize secured assets without court, tribunal, insolvency process, and cheque-bounce prosecution. |
| DPDP | India's Digital Personal Data Protection Act, 2023. |
| Maker-checker | One person proposes a change and a different person approves it. |

---

## 2. Users, roles and permissions

The problem statement defines four internal roles. The borrower is the fifth party and never logs in.

| Role | Scope | Main purpose |
|---|---|---|
| **Field Agent** | Own assigned cases | Works the prioritised list, calls and visits borrowers, records statements, collects payment. Tele-calling is done here through the call log. |
| **Level-2 Manager** | Team or branch | Allocates and reassigns cases, reviews broken promises, handles escalations and disputes, can override a score with a written reason. |
| **Level-1 Manager** | Region (many branches) | Reads multi-branch performance and city and state sentiment, and proposes configuration changes. |
| **Executive** | Whole portfolio | Reads portfolio recovery, ageing, cost per recovery, NPA trend and the audit trail, and approves configuration changes. |
| **Borrower** | Own loan only, via one-time link plus OTP | Receives nudges, sees the amount due, pays, promises, disputes or asks for a callback. |

### 2.1 Permission matrix

R = read, W = write, A = approve, — = none. "Masked" means partly hidden (see 2.2).

| Capability | Agent | L2 Manager | L1 Manager | Executive | Borrower |
|---|---|---|---|---|---|
| View own worklist and case history | R/W | R | — | — | — |
| View team or branch cases | — | R/W | R (masked) | R (masked) | — |
| Allocate or reassign cases | — | W | W (cross-branch) | — | — |
| Record visit, call, note, promise | W | R | R | R | W (promise only) |
| Start or collect payment | W | R | R | R | W |
| Override a risk score (reason required) | — | W | W | — | — |
| Resolve a dispute | — | W | R | R | raise only |
| Dashboards | own | branch | region | portfolio | — |
| Sentiment view | caution banner only | branch | region and state | all | — |
| Propose configuration change | — | — | W | R | — |
| Approve configuration change | — | — | — | A | — |
| View audit trail | own actions | branch | region | all | — |
| Export legal evidence pack | — | W | R | R | — |

### 2.2 Data masking by role

| Data item | Agent (assigned case) | L2 | L1 | Executive | Borrower page (before OTP) |
|---|---|---|---|---|---|
| Name | Full | Full | Initials | Initials | First name |
| Phone | Full (needed to call) | Full | Last 4 digits | Last 4 digits | Masked |
| Address | Full (needed to visit) | Full | City and pin code | City | None |
| Loan account number | Last 4 digits | Full | Last 4 | Last 4 | Last 4 |
| ID numbers (PAN, Aadhaar) | Never shown | Never shown | Never shown | Never shown | Never shown |
| Bureau score | Band only | Value | Band | Band | None |
| Bank-statement signals | Flags only | Flags | None | None | None |

ID numbers are not stored in the prototype at all. Aadhaar-derived data is never required by the platform.

---

## 3. RBI foundation

### 3.1 Two layers: what RBI sets and what the lender sets

| Layer | Who decides | Examples | In RecoverIQ |
|---|---|---|---|
| **A. Classification and accounting** | RBI (binding) | SMA and NPA tagging, sub-standard, doubtful, loss, provisioning, income recognition, upgrade rules | Strict, rule-based **IRAC engine**. No AI. Not overridable by users. |
| **B. Recovery policy** | The lender's board, within RBI conduct rules | Who to chase first, which channel, reminder timing, when to send a legal notice | Risk score, priority tiers, playbooks. Configurable and approved by maker-checker. |

The Directions also contain a section on **automation of IRAC processes** [Verified: section heading in both the bank and NBFC Directions]. This supports building classification as a day-end automated job.

### 3.2 Classification table

**Source:** *RBI (Commercial Banks – Income Recognition, Asset Classification and Provisioning) Directions, 2025*, RBI/DOR/2025-26/164, 28 Nov 2025 [Verified]; *RBI (NBFCs – Income Recognition, Asset Classification and Provisioning) Directions, 2025*, RBI/DOR/2025-26/356, 28 Nov 2025 [Verified].

| Class | Condition | Source of definition |
|---|---|---|
| Standard | Nothing overdue | General |
| SMA-0 | Overdue 1–30 days | RBI SMA framework [Confirm exact wording] |
| SMA-1 | Overdue 31–60 days | Same |
| SMA-2 | Overdue 61–90 days | Same |
| NPA: Sub-standard | Overdue more than 90 days, and NPA for 12 months or less | [Verified: "remained NPA for a period less than or equal to twelve months"] |
| NPA: Doubtful | Has remained in the sub-standard category for 12 months | [Verified] |
| NPA: Loss | Loss identified by the lender, auditors or RBI inspection, but not fully written off | [Verified] |

Doubtful is commonly split into D1 (up to 1 year), D2 (1–3 years) and D3 (over 3 years) for provisioning [Confirm in Chapter IV of the Directions].

"Overdue" means any amount not paid on the due date fixed by the lender [Verified].

### 3.3 The day-end rule and the DPD formula

SMA and NPA classification is done as part of the **day-end process** for each date, and the classification date reflects the account's status at the day-end of that calendar date [Verified for NBFC Directions; same principle for banks].

**Formula used by the engine**

```
overdue_days(as_of_date) = (as_of_date − oldest_unpaid_due_date) + 1     # evaluated at day-end, only if still unpaid
class = Standard if overdue_days <= 0
        SMA-0    if 1  <= overdue_days <= 30
        SMA-1    if 31 <= overdue_days <= 60
        SMA-2    if 61 <= overdue_days <= 90
        NPA      if overdue_days >= 91
```

**Test vectors** (RBI Illustration I, due date 31 March, never paid) [Confirm exact dates against the Directions]:

| Day-end date | overdue_days | Expected class |
|---|---|---|
| 31 March | 1 | SMA-0 |
| 29 April | 30 | SMA-0 |
| 30 April | 31 | SMA-1 |
| 29 May | 60 | SMA-1 |
| 30 May | 61 | SMA-2 |
| 28 June | 90 | SMA-2 |
| 29 June | 91 | NPA (Sub-standard) |

DPD is measured from the **oldest unpaid instalment**. If several instalments are overdue, paying only the newest does not reduce DPD.

### 3.4 Rules the engine must implement

1. **Upgrade.** An NPA account moves back to Standard only after the borrower clears all overdue principal and interest. The Directions have a dedicated section on upgradation [Verified: section exists; "all arrears cleared" rule [Confirm]].
2. **Income recognition.** Income on an NPA is recognised only when actually received. Income already accrued but unreceived is reversed when the account turns NPA. The Directions have sections on reversal of income and on interest application after NPA classification [Verified: sections exist]. The platform keeps interest on NPA accounts in a separate "suspense" bucket and does not count it as recovered income.
3. **Appropriation of recoveries from NPAs** follows the lender's board-approved policy [Verified: section exists]. Configurable order of appropriation.
4. **Security is tangible security.** For secured versus unsecured, the Directions treat only tangible security properly charged to the lender as security. Guarantees, including State government guarantees, are **not** counted as security [Verified]. An "unsecured exposure" is one where realisable security value is not more than 10% of the exposure at the start [Verified]. The platform therefore keeps **"Secured"** and **"Government or credit guaranteed"** as two separate flags. A guaranteed loan can lower recovery risk but does not become "secured" for provisioning.
5. **Revolving credit (overdraft, cash credit)** has an "out of order" rule: balance above limit for 90 days, or no credits for 90 days, or credits insufficient to cover interest for 90 days [Verified]. The prototype handles term loans. Mention this scope on a slide.
6. **NBFC layers.** The NBFC Directions have separate chapters for Base, Middle and Upper Layer NBFCs, and a glide path to the 90-day NPA norm was reported [Reported]. The platform stores a **lender type and layer** per portfolio and a configurable NPA threshold (default 90 days).
7. **Restructured accounts** follow the separate "Resolution of Stressed Assets" Directions [Verified: NBFC version RBI/DOR/2025-26/357]. Out of scope for the prototype, except that a hardship tag routes a case to manager review.

### 3.5 Provisioning (indicative, configurable)

Provisioning is a finance calculation, not a recovery action. The platform shows an **estimate** so executives can see the cost of slippage. All percentages are configuration values.

| Class | Banks (indicative) | NBFCs (indicative) |
|---|---|---|
| Standard | about 0.40% (sector-specific rates differ) | 0.40%, higher for some riskier exposures [Reported] |
| Sub-standard | 15% of secured portion, 25% of unsecured | 10% |
| Doubtful D1 / D2 / D3 | Secured portion 25% / 40% / 100%; unsecured portion 100% | Secured portion 20% / 30% / 50%; unsecured portion 100% |
| Loss | 100% | 100% |

**[Confirm] every figure in this table against Chapter IV of the relevant Directions before showing it. It was not re-read during preparation.**

### 3.6 Recovery conduct rules the software must enforce

| Rule | Source | Platform behaviour |
|---|---|---|
| No recovery calls or contact before 8:00 AM or after 7:00 PM; no threats, anonymous calls, persistent calling or false statements | RBI circular of 12 Aug 2022 on recovery agents, press release 2022-2023/707 [Verified] | Contact-window gate blocks sends, calls and scheduled visits outside 08:00–19:00. |
| Lenders answer for their recovery agents' conduct; agents carry ID and authorisation | Fair Practices Code and recovery guidance [Reported] | Agent identity card is shown to the borrower in every message and visit record. |
| New recovery-conduct norms: board-approved recovery policy, calls recorded with prior intimation, volume-based incentives barred, all interactions documented, limits on third-party contact, borrower's timing and location preferences respected, borrowers in difficulty identified and guided | Draft norms (Feb 2026); reported to take effect 1 Jan 2027 [Reported: confirm final text] | Call and voice-note recording with intimation flag. Leaderboard built on conduct and resolution, not collection volume. Preference ledger. Hardship tag. Third-party disclosure block. |
| Penal charges must not be compounded or treated as interest | RBI penal-charges instructions of 2023, referred to in the Digital Lending Directions [Reported] | Amount due is always split into principal, interest and penal charges. No interest on charges. |

### 3.7 Data and privacy rules

| Rule | Source | Platform behaviour |
|---|---|---|
| Consent, minimal data collection, data stored in India (offshore processing allowed only if data is deleted and brought back within 24 hours), no biometric data storage unless law permits, no access to phone contacts or call logs | RBI (Digital Lending) Directions, 2025, RBI/2025-26/36, 8 May 2025 [Verified] | All storage in an Indian region. Selfie is stored only as an evidence photo, with **no face-matching or biometric template**. The borrower page never asks for contacts or call logs. |
| Key Fact Statement and grievance redressal for borrowers | Same Directions [Verified] | Borrower page links to the grievance route and shows charges split out. |
| DPDP Rules notified 13 Nov 2025. Rules 1, 2, 17–21 effective immediately. Rule 4 (consent managers) effective 13 Nov 2026. Rules 3, 5–16, 22, 23 effective 13 May 2027 | MeitY notification [Verified across several law-firm sources] | Build to the May 2027 obligations now: consent notice, purpose limitation, security safeguards, breach logging, retention and deletion. |
| Credit information reported to bureaus fortnightly (as of 15th and last day of month, submitted within 7 days) | RBI Master Direction on credit information reporting (Jan 2025); circular DoR.FIN.REC.No.32/2024-25, 8 Aug 2024 [Reported] | A bureau-update queue is produced after each fortnight. |
| Credit-record complaints resolved within 30 days (lender 21 days, bureau 9 days) or ₹100 per day compensation | RBI framework of 26 Oct 2023 [Verified: ₹100 per day after 30 days; 21 and 9 day split [Reported]] | Complaint timer on any dispute that touches bureau data. |

### 3.8 Recovery playbook by class

The playbook is the lender's own policy (Layer B). All timings are configuration. Legal action starts only where the law allows it.

```mermaid
flowchart TD
  S0["Standard: before due date"] -->|"unpaid at day-end of due date"| A0
  A0["SMA-0: 1 to 30 days overdue"] -->|"31st day unpaid"| A1
  A1["SMA-1: 31 to 60 days overdue"] -->|"61st day unpaid"| A2
  A2["SMA-2: 61 to 90 days overdue"] -->|"91st day unpaid"| N1
  N1["NPA Sub-standard: up to 12 months as NPA"] -->|"12 months as NPA"| N2
  N2["NPA Doubtful D1, D2, D3 by age"] -->|"loss identified, not written off"| N3
  N3["NPA Loss"]
  A0 -->|"all arrears paid"| S0
  A1 -->|"all arrears paid"| S0
  A2 -->|"all arrears paid"| S0
  N1 -->|"all arrears paid"| S0
  N2 -->|"all arrears paid"| S0
```

| Class | System actions | Human actions | Legal and accounting |
|---|---|---|---|
| Standard (pre-due) | Reminder nudges at T-3 and T-1 days, sent only to accounts with a high predicted chance of missing (see 11.17). | None. | None. |
| SMA-0 | Nudges with payment link. Call task for Tier 1 and 2. | Agent calls. Visit for Tier 1. | None. |
| SMA-1 | Formal written reminder in the borrower's language. Visit task created. Promise-to-pay requested. | Agent visits the home, office or business, records the statement. | None. |
| SMA-2 | Final notice that non-payment will lead to NPA classification and legal steps. Mandatory visit. Manager review required. Legal pack prepared as draft. | Manager reviews every SMA-2 case. | None yet. No auction or possession notice at this stage. |
| NPA Sub-standard (day 91 onward) | Case flagged NPA. Interest moved to suspense. Bureau update queued. Legal-ready evidence pack generated. | Legal or recovery owner starts the lawful route. | Secured loans: SARFAESI Section 13(2) demand notice gives 60 days to pay. Only after that can the lender take possession, and a sale needs a further 30 days' public notice [Confirm with legal]. Unsecured loans: legal notice, Section 138 where cheques bounced, Lok Adalat, civil suit or DRT by amount. |
| NPA Doubtful | Ageing and provisioning tracked. Reminders continue within conduct rules. | Legal follow-up. | Provision rises with age. Write-off is a board decision, not a software action. |
| NPA Loss | Flagged for write-off review. | Board decision. | 100% provision. |

**Legal forum thresholds (make every one configurable per lender type)**

| Route | Threshold | Confidence |
|---|---|---|
| SARFAESI (secured assets, no court) | Dues of ₹1 lakh or more for banks, housing finance companies and ARCs; for notified NBFCs ₹20 lakh (notification S.O. 652(E), 12 Feb 2021); not available where dues are less than 20% of principal and interest | [Reported] Press and court sources differ on the NBFC figure. Legal team to confirm. |
| Debt Recovery Tribunal | Dues of ₹20 lakh or more (raised from ₹10 lakh in 2018) | [Reported] |
| IBC for corporate debtors | Default of ₹1 crore or more | [Reported] |
| IBC for individuals and personal guarantors | Different, lower thresholds and DRT jurisdiction | [Reported] Out of scope for the prototype |
| NI Act Section 138 (cheque bounce) | Demand notice within 30 days of the bank's return memo, 15 days for the drawer to pay, then complaint within one month | [Confirm] |

Bankruptcy is a court process and is not an IRAC class. Auction or possession is not a pre-NPA action.

---

## 4. System flow and architecture

### 4.1 End-to-end case lifecycle

```mermaid
flowchart TD
  A["Overdue accounts uploaded: CSV or API"] --> B["Validate and de-duplicate: one case per loan account"]
  B --> C["Enrich: bureau score, ratings, enquiries, statement signals"]
  C --> D["Day-end IRAC engine: overdue days and class"]
  C --> E["Risk engine: score 0 to 100, reasons, tier, prognosis"]
  D --> F{"Channel decision"}
  E --> F
  F -->|"Tier 1, or SMA-2, or NPA"| G["Field agent worklist"]
  F -->|"Tier 2"| H["Digital first, escalate on no response"]
  F -->|"Tier 3"| I["Digital self-cure nudges"]
  H --> I
  H -->|"no response in N days"| G
  I --> J{"Borrower acts?"}
  J -->|"pays"| P
  J -->|"promises"| K["Promise-to-pay tracked"]
  J -->|"disputes"| L["Dispute: nudges paused, routed to owner"]
  J -->|"no response"| G
  G --> M["Visit: GPS, time, selfie, voice note"]
  M --> N{"Outcome"}
  N -->|"pays on spot"| P["Payment pending, gateway confirms, paid once"]
  N -->|"promise"| K
  N -->|"hardship"| Q["Hardship tag, manager review"]
  N -->|"refuses or not found"| R["Escalate, next action suggested"]
  K -->|"broken"| R
  P --> S["Re-run overdue days, class and score; write audit event"]
  S --> T["Dashboards and sentiment update live"]
  R --> T
  L --> T
  Q --> T
```

### 4.2 Architecture

```mermaid
flowchart LR
  subgraph Clients
    PWA["Agent app: PWA, offline-first"]
    WEB["Manager and executive dashboards"]
    BP["Borrower self-cure page"]
  end
  subgraph Backend
    API["API service"]
    RULES["IRAC and rules engine"]
    ML["Risk and prognosis service"]
    JOBS["Scheduler: day-end job, nudges, bureau queue"]
    WS["Live updates: WebSocket"]
    AUD["Audit service: hash-chained log"]
  end
  subgraph Data
    PG[("PostgreSQL with PostGIS")]
    RD[("Redis: cache and queues")]
    OBJ[("Encrypted object storage: audio, selfies")]
  end
  subgraph External
    GW["Payment gateway: test mode"]
    MSG["SMS, WhatsApp, email providers"]
    STT["Speech-to-text: Indian languages"]
    DATA["Bureau and statement data: simulated, or Account Aggregator"]
  end
  PWA --> API
  WEB --> API
  BP --> API
  API --> RULES
  API --> ML
  API --> AUD
  API --> PG
  API --> RD
  API --> OBJ
  JOBS --> RULES
  JOBS --> MSG
  API --> GW
  GW -->|"signed webhook"| API
  API --> STT
  API --> DATA
  API --> WS
  WS --> WEB
  WS --> PWA
```

---

## 5. Risk model

### 5.1 Priority tiers

Priority answers one question: **which accounts does the lender stand to lose most on, and so should reach first?**

| Tier | Meaning | Typical profile | Default route |
|---|---|---|---|
| **Tier 1: High priority** | Highest chance of loss | No collateral (unsecured), personal loans, no recent payment or contact activity, poorly rated accounts (low internal and external rating), low bureau score, frequent credit enquiries, bank-statement alerts | Field agent |
| **Tier 2: Medium priority** | Real risk but some cushion | Partial collateral, mid bureau score, a recent broken promise, mixed signals | Digital first, escalate to call or visit if no response |
| **Tier 3: Lower priority** | Lowest chance of loss | Salaried borrower, loan backed by collateral, government-guaranteed loan, high bureau score, good rating | Digital self-cure |

Tiers come from the score bands below, plus hard rules (5.4).

### 5.2 Signals (flags) and how each is read

| # | Signal | Source | Raises risk when | Lowers risk when |
|---|---|---|---|---|
| 1 | Overdue days and trend | IRAC engine | High and rising | Falling |
| 2 | Collateral / security (secured or not, LTV) | Loan record | No collateral, or LTV high | Tangible collateral with low LTV |
| 3 | Government or credit guarantee (separate from "secured") | Loan record | Absent | Present |
| 4 | Product type | Loan record | Personal loan, card, unsecured business loan | Home, gold, vehicle loan |
| 5 | Missed EMIs and broken promises | Case history | More of either | None |
| 6 | **Credit bureau score (CIBIL or other bureau, 300–900)** | Bureau pull with consent | Low score | High score |
| 7 | **Internal credit rating, AAA to D, on the lender's scale** | Lender's rating system | BB and below, "D" highest | AAA to A |
| 8 | **External rating** (agency rating, mainly for MSME and corporate) | Rating agency data | Poor grade | Good grade |
| 9 | **Credit enquiries in the last 90 days** | Bureau report | Many (credit hunger) | Few |
| 10 | Account inactivity and no response | Contact ledger | No payment, no contact | Recent payments |
| 11 | **Bank-statement behaviour** | Statement summary | Cheque or NACH bounces, very low balances, irregular salary credit | Stable salary, healthy balances |
| 12 | Income type | Application data | No verified income | Salaried with regular credits |
| 13 | Borrower's own statement | Notes and voice | Refusal, vague answer | Specific promise with a date |

Bureau, enquiry and statement data come in three ways, all behind one interface:
- **Prototype:** synthetic data generated by the demo toolkit (M15).
- **Real deployment, bureau:** a consented pull by the lender.
- **Real deployment, statements:** the Account Aggregator framework (consent-based, RBI-regulated NBFC-AA).

### 5.3 Score computation

```
risk_score = Σ ( weight_i × subscore_i / 100 )     # each subscore 0–100, weights sum to 100
```

| Factor | Weight | Subscore rules (0 = no risk, 100 = maximum) |
|---|---|---|
| Overdue days and trend | 22 | SMA-0: 30. SMA-1: 60. SMA-2: 85. NPA: 100. Add 10 if worsening over 15 days, subtract 10 if improving (limits 0–100). |
| Security / collateral | 14 | No collateral: 100. LTV above 80%: 60. LTV 50–80%: 30. LTV below 50%: 10. If guaranteed, subtract 20 (floor 0). |
| Product type | 5 | Personal loan, card, unsecured business: 100. Consumer durable, two-wheeler: 60. Car: 40. Home, loan against property, gold: 20. |
| Missed EMIs and broken promises | 12 | Missed EMIs: 0 → 0, 1 → 30, 2 → 60, 3 or more → 100. Add 25 for each broken promise. Cap 100. |
| Bureau score | 12 | 800 and above: 0. 750–799: 10. 700–749: 30. 650–699: 55. 600–649: 75. 300–599: 95. No history: 50. Missing or older than 90 days: 50 and a "data stale" flag. |
| Internal rating (use the worse of internal and external where both exist) | 8 | AAA: 0. AA: 10. A: 25. BBB: 40. BB: 55. B: 70. CCC: 85. CC or C: 95. D: 100. Scale mapping is configurable. |
| Credit enquiries (90 days) | 5 | 0–1: 0. 2: 30. 3–4: 60. 5 or more: 100. |
| Inactivity | 8 | No payment and no successful contact in 30 days: 100. No payment but contact made: 50. Recent payment: 0. |
| Bank-statement behaviour | 8 | Highest of: bounces in 90 days (1: 40, 2: 70, 3 or more: 100); average monthly balance as a multiple of EMI (3× or more: 0, 1–3×: 40, below 1×: 80); missed salary months (1: 40, 2 or more: 80); balance near zero right after salary (60). Add 10 for each extra flag. Cap 100. |
| Borrower's statement | 4 | Refusal or abusive: 80. Vague, no date: 50. Specific promise with date: 20. Hardship with evidence: 20 (also tagged hardship). No note: 50. |
| Income stability | 2 | Salaried with regular credits: 0. Self-employed, variable: 60. No verified income: 100. |

**Score bands**

| Score | Tier | Default channel |
|---|---|---|
| 70–100 | Tier 1: High | Field agent |
| 40–69 | Tier 2: Medium | Digital first, then call or visit if no response within N days |
| 0–39 | Tier 3: Lower | Digital self-cure |

Weights, band edges and the rating map are all configuration. The model starts rule-based so every number can be explained. A trained model (5.5) can later adjust the subscores, never the IRAC class.

**Reason codes.** The top 3–5 contributing factors are stored and shown in plain words, for example: "No collateral (+14)", "Bureau score 612 (+9)", "Broken promise on 14 Nov (+6)".

**Fairness rule.** The score never uses religion, caste, gender, marital status, native place or similar attributes. Regional sentiment is never an input to an individual's score.

### 5.4 Hard rules that override the score

| Rule | Effect |
|---|---|
| Class is SMA-2 | Tier at least 2, human visit mandatory, manager review required |
| Class is NPA | Tier 1, legal-ready pack generated |
| Open dispute | All nudges paused until resolved |
| Hardship tag | Manager review. Pressure messaging stops. Case guided to the lender's relief options per policy. |
| Borrower marked do-not-contact on a channel | That channel blocked |
| Outside contact window or over contact cap | Action blocked and logged |

### 5.5 Prognosis: predicting the next class

For each case, compute **probability of moving to the next class within 15 days** and **days to next class**.

- **Prototype method:** a transparent model. Start from a base roll rate per class (set from the synthetic generator), then multiply by risk-score band and recent behaviour (missed promise, no contact, recent partial payment).
- **Later method:** a gradient-boosted model trained on historical outcomes, with SHAP values for reasons. Tested on a held-out period before approval (see M13).
- **Outputs:** shown as "78% chance of reaching SMA-2 within 15 days, in 9 days if no payment", and rolled up into the executive forecast of NPA slippage and provision impact.

### 5.6 Cure amount: what to pay, by when, to avoid the next class

DPD runs from the oldest unpaid instalment, and payment is applied to the oldest due first (the order is configurable per lender policy).

```
Given unpaid instalments sorted oldest → newest: d1, d2, ... dn (due dates), each with amount a_i (plus penal charges p_i)
Target = date by which the borrower must act (today + 0..N)
For next_class_threshold T (30, 60, 90 days):
   find the smallest k such that, after clearing instalments 1..k, the oldest remaining unpaid due date
   gives overdue_days(target_date) < T
cure_amount = Σ (a_i + p_i) for i = 1..k
cure_by_date = latest date on which paying cure_amount still prevents the next class
to_standard = Σ over all unpaid instalments
```

Displayed on the agent's case card and the borrower page, for example: "Pay ₹8,400 by 12 Dec to stay in SMA-0. Pay ₹16,800 to clear all arrears."

---

## 6. Modules and features

Each feature row shows **who uses it** in brackets. "Doc" shows the problem-statement requirement it satisfies. Features marked **(new approach)** are unique ways of delivering a required feature (see Section 11).

### M1. Case Intake and Single Case Record
**Doc:** Case Intake, Streamlined Recovery Execution. **Purpose:** load overdue accounts with exactly one case each and keep one shared record.

| ID | Feature | Behaviour |
|---|---|---|
| M1.1 | Bulk upload | CSV or API upload of overdue accounts with loan type, collateral, EMI schedule, due dates, pin code, city, state, language, product, region and portfolio tags. [L2 Manager] |
| M1.2 | One case per account | Loan account number plus portfolio is a unique key. A repeat row updates the existing case and never creates a second. [System] |
| M1.3 | Validation and rejection report | Bad rows (missing due date, invalid pin code, negative amount) are rejected with a reason and downloadable. [L2 Manager] |
| M1.4 | Overdue age at intake | Overdue days and class are computed on load from the oldest unpaid instalment. [System] |
| M1.5 | Single shared case record | Agent, manager and executive read the same record, so status is identical in every session and on every device. [All] |
| M1.6 | Case timeline | Every nudge, call, visit, note, payment, promise and decision appears in time order, with who and where. [All] |
| M1.7 | Preference ledger | Borrower's language, preferred contact time and place, do-not-contact channels and consents live on the case. (new approach) [Agent, L2] |
| M1.8 | Plain-language case story | A short auto-generated paragraph: "Loan 4417 is 47 days overdue (SMA-1). Last paid on 3 Oct. Promised ₹5,000 on 20 Nov, not received." [All] |

**Done when:** uploading the same file twice produces zero duplicates; a rejected-rows file lists reasons; two users on different devices see the same status within two seconds.

### M2. IRAC Classification and Provisioning Engine
**Doc:** Default Classification, Compliance. **Purpose:** classify exactly as RBI requires.

| ID | Feature | Behaviour |
|---|---|---|
| M2.1 | Day-end classification job | Every night, recompute overdue days and class for every case using the formula in 3.3 and store a snapshot. [System] |
| M2.2 | NPA sub-classes | Track sub-standard, doubtful (D1, D2, D3) and loss by time spent as NPA. [Executive] |
| M2.3 | Default flag | A borrower is flagged "default" after a configurable number of missed EMIs. Default is 3 missed monthly EMIs. It is shown beside the RBI class and never replaces it. [L1 proposes, Executive approves] |
| M2.4 | Upgrade rule | An NPA returns to Standard only when all arrears are cleared. [System] |
| M2.5 | Interest suspense | On NPA, accrued unrealised interest is reversed into suspense and further interest is held there. [System] |
| M2.6 | Provision estimate | Estimated provision per class and portfolio, with lender-type tables from 3.5. [Executive] |
| M2.7 | Classification history | Every class change is a snapshot with the date, overdue days and rule version used. [Audit] |
| M2.8 | Lender-type settings | Bank or NBFC layer, NPA threshold, appropriation order, all configurable per portfolio. [Executive] |

**Done when:** the seven test vectors in 3.3 pass; a partial payment that leaves the oldest instalment unpaid does not change class; full payment of all arrears on an NPA returns it to Standard.

### M3. Risk Scoring, Priority Tiers and Prognosis
**Doc:** Risk Scoring, Learning Loop (input side). **Purpose:** rank the work queue and explain why.

| ID | Feature | Behaviour |
|---|---|---|
| M3.1 | Score with reasons | 0–100 score and the top 3–5 reasons in plain words (5.3). [Agent, L2] |
| M3.2 | Priority tiers | Tier 1, 2 and 3 as in 5.1, with signal chips such as "No collateral", "Bureau 612", "5 enquiries in 90 days". [Agent, L2] |
| M3.3 | Ranked work queue | Worklists sorted by tier, then score, then overdue days. [Agent] |
| M3.4 | Manager override | A manager can change a score or tier only by writing a reason. The original score stays visible. [L2, L1] |
| M3.5 | What-if panel | Shows how the score would change if one factor changed (for example bureau score above 700). (new approach) [L2] |
| M3.6 | Prognosis | Probability and days to the next class (5.5). (new approach) [L2, Executive] |
| M3.7 | Cure ladder | Exact amount and date to avoid the next class and to return to Standard (5.6). (new approach) [Agent, Borrower] |
| M3.8 | Next-best action | Suggests channel, time of day, language and tone for each case, with the reason. [Agent, L2] |

**Done when:** every case has a score, tier and at least three reasons; an override without a reason is rejected; changing a weight in configuration changes scores after approval and a re-run.

### M4. Credit and Account-Behaviour Signals
**Doc:** supports Risk Scoring. **Purpose:** bring bureau, rating, enquiry and statement data into the case.

| ID | Feature | Behaviour |
|---|---|---|
| M4.1 | Bureau score and band | Stores the bureau score (300–900), its date and source, and shows a band. Marks "stale" after 90 days. [System, Agent: band only] |
| M4.2 | Enquiry counter | Counts credit enquiries in the last 90 days. [System] |
| M4.3 | Internal and external rating | Stores the AAA-to-D grade from the lender and the agency grade where available, with a configurable scale. [System] |
| M4.4 | Statement analyser | From a statement (Account Aggregator feed, upload, or synthetic data) computes: cheque or NACH returns in 90 days, average monthly balance versus EMI, salary credit regularity, balance dip after salary, number of other EMIs debited. [System] |
| M4.5 | Statement alerts | Raises plain flags such as "3 returned payments in 90 days" or "Balance falls below one EMI right after salary". [L2, Agent: flags only] |
| M4.6 | Consent record | Logs consent and purpose for every data pull, with expiry. [System] |
| M4.7 | Data source switch | One interface with three back-ends: synthetic, bureau API, Account Aggregator. [System] |

**Done when:** every signal shows source, date and consent; stale data lowers confidence and is flagged; statement alerts appear on the case card within seconds of upload.

### M5. Channel Decision and Allocation
**Doc:** Channel Decision, Case Allocation. **Purpose:** send each case to the right channel and the right person.

| ID | Feature | Behaviour |
|---|---|---|
| M5.1 | Channel rule | Tier 1 goes to field. Tier 3 goes to digital. Tier 2 goes digital first and escalates after N days without a response. [System] |
| M5.2 | Hard overrides | SMA-2 and NPA always get a human. Open dispute pauses nudges. [System] |
| M5.3 | Allocation by pin code and DPD bucket | Cases go to agents covering the borrower's pin code and trained for the class. [System, L2] |
| M5.4 | Allocation by proximity, performance and risk | Within a pin-code group, distance (PostGIS), recent resolution rate and tier decide the order. [System] |
| M5.5 | Workload balancing and caps | Each agent has a maximum open-case count. The allocator spreads load and warns when a team is over capacity. [L2] |
| M5.6 | Reassignment | Manual or automatic reassignment on leave, overload or under-performance, with the history kept. [L2, L1] |
| M5.7 | Allocation explanation | Each assignment states why: "Pin 400053, SMA-1, 2.1 km away, capacity 14 of 20". (new approach) [L2] |

**Done when:** no agent exceeds the cap; every assignment has a stored reason; reassigning a case moves it on the agent's phone without losing notes.

### M6. Agent Mobile App (PWA)
**Doc:** Agent Mobile App, Offline Capability. **Purpose:** everything an agent needs in the field, working with weak signal.

| ID | Feature | Behaviour |
|---|---|---|
| M6.1 | Prioritised worklist | Today's cases sorted by tier, with distance and a route map. [Agent] |
| M6.2 | Case card | Plain-language story, cure ladder, reason chips, history, preferences, region caution banner. [Agent] |
| M6.3 | Call log | One-tap call, then log outcome and notes. Prior intimation about recording is shown before the call if recording is on. [Agent] |
| M6.4 | Visit log | Planned, started, completed, borrower not found, address wrong. [Agent] |
| M6.5 | Pre-visit brief | Language, past statements, promised dates, hostility flag, preferred time. (new approach) [Agent] |
| M6.6 | Offline mode | Worklist and history cached on the device. Visits, notes, photos and audio are queued and synced when signal returns. [Agent] |
| M6.7 | Safe sync | Events carry device time and a unique ID, and replay in order on the server. Duplicates are ignored. A payment is never marked Paid offline. (new approach) [Agent, System] |
| M6.8 | Third-party disclosure guard | A reminder and a "borrower not available" outcome so debt details are never discussed with neighbours or others. [Agent] |

**Done when:** with airplane mode on, an agent can open cases, record a visit with note and photo, then regain signal and see everything appear once, in order, on the manager's screen.

### M7. Field Evidence and Borrower Notes
**Doc:** Visit & Location Tracking, Borrower Note Capture. **Purpose:** prove visits and capture the borrower's own words.

| ID | Feature | Behaviour |
|---|---|---|
| M7.1 | Check-in with GPS and time | Location and server-checked time are stamped on check-in. [Agent] |
| M7.2 | Address check | Distance from the borrower's address is computed. Beyond the configured radius, the visit is marked "unverified" for manager review. [Agent, L2] |
| M7.3 | Selfie with borrower | A selfie taken with the borrower at check-in, after a consent tick. Stored as a photo only, with no face matching. [Agent] |
| M7.4 | Typed note | The borrower's reason for non-payment, promised date and circumstances in the borrower's words. [Agent] |
| M7.5 | Voice note | The agent records the borrower's statement in the borrower's language. Stored: original audio, transcript, translation, language, timestamp. Used especially when the borrower cannot read or write English. [Agent] |
| M7.6 | Recording intimation | The app asks the agent to tell the borrower the statement is being recorded, and records that this was done. (new approach) [Agent] |
| M7.7 | Multilingual speech-to-text | Transcribes Indian languages. Low-confidence words are highlighted for the agent to correct. [Agent] |
| M7.8 | Immutable originals | The original audio and first transcript are never changed. Edits create a new version with who, when and why. (new approach) [Agent, Audit] |
| M7.9 | Reason tags | Job loss, medical, dispute, will pay on date, refuses, not found. A hardship tag sends the case to manager review. [Agent, L2] |
| M7.10 | Visit evidence pack | Check-in, address distance, selfie, audio and notes bundled into one verifiable record. (new approach) [L2, Executive] |

**Done when:** a visit cannot be completed without check-in and selfie; an audio note stays playable after an edit to the transcript; an out-of-radius visit appears in the manager's review list.

### M8. Digital Self-Cure and Communication
**Doc:** Digital Nudges. **Purpose:** resolve lower-risk cases without a visit.

| ID | Feature | Behaviour |
|---|---|---|
| M8.1 | Nudges on SMS, WhatsApp, email | Template-based messages in the borrower's language with a secure payment link and the agent or lender identity. [Borrower] |
| M8.2 | Contact budget | One shared counter across all channels (SMS, WhatsApp, email, call, visit), so total contact per day and per month is capped. (new approach) [System] |
| M8.3 | Quiet hours | No contact outside 08:00–19:00, with optional blocked days. The send is blocked and logged, not just flagged. [System] |
| M8.4 | Stage-aware templates | Wording changes by class: friendly reminder, formal reminder, final notice. No threats or false statements. [System] |
| M8.5 | Pre-due nudges only where useful | Reminders before the due date go only to accounts with a high predicted chance of missing. (new approach) [System] |
| M8.6 | Borrower page (no login) | Opened from a one-time link and OTP. Shows masked loan details, amount split into principal, interest and penal charges, the cure amount, and Pay, Promise, Callback and Dispute buttons. [Borrower] |
| M8.7 | Language and preference | Page and messages follow the borrower's language and preferred time. [Borrower] |
| M8.8 | Delivery tracking | Sent, delivered, opened, link clicked, paid. Feeds the learning loop. [System] |

**Done when:** a message scheduled for 10 PM is refused with a visible reason; the sixth message in a day is refused; the page shows nothing sensitive before OTP.

### M9. Payments and Reconciliation
**Doc:** Payment Collection, Payment Confirmation. **Purpose:** collect and confirm money correctly.

| ID | Feature | Behaviour |
|---|---|---|
| M9.1 | Collection modes | UPI QR, payment link, net banking, card, through a gateway. Agents use QR or link on the spot. [Agent, Borrower] |
| M9.2 | Instant digital receipt | Sent to the borrower's phone and email immediately after confirmation. [Borrower] |
| M9.3 | Pending status | A started payment shows Pending. It is never Paid. [All] |
| M9.4 | Confirmation by signed webhook | Paid is set only after the gateway's signed confirmation is verified. [System] |
| M9.5 | No double posting | Each payment has an idempotency key and gateway payment ID. The same confirmation posted twice has no second effect. [System] |
| M9.6 | Payment order | Payment applies to the oldest due first, or in the configured order, then DPD, class, score and cure ladder are recomputed. (new approach) [System] |
| M9.7 | Closed only when cleared | A case closes only when all arrears are cleared and confirmed. [System] |
| M9.8 | Reconciliation report | Matches gateway settlements to case postings and flags differences. [L2] |
| M9.9 | Cash handling | Cash is not the default. If a lender allows it, it is recorded as Pending until deposited and reconciled, with a receipt. [Agent, L2] |

**Done when:** replaying the same webhook ten times posts once; marking Paid by any API call without a verified webhook is refused; a refunded or failed payment returns the case to its prior state with an audit event.

### M10. Promise-to-Pay, Disputes and Escalation
**Doc:** Promise-to-Pay & Escalation. **Purpose:** track commitments and route problems.

| ID | Feature | Behaviour |
|---|---|---|
| M10.1 | Promise capture | Date, amount and channel, entered by the agent or on the borrower page. [Agent, Borrower] |
| M10.2 | Promise status | Open, kept (only when payment is confirmed), broken (no confirmed payment by the date). [System] |
| M10.3 | Auto-flag on broken promise | The case is flagged, the score rises, and the next action is suggested. [System] |
| M10.4 | Escalation | Repeated broken promises create a manager task with a due time. [L2] |
| M10.5 | Dispute intake | "Not my loan", "wrong amount", "already paid", "harassment", with attachments. Nudges pause. [Borrower, Agent] |
| M10.6 | Dispute routing | Each dispute type goes to its owner (billing to branch manager, conduct to the regional manager, credit-record issues to the lender's bureau-correction owner). [L2, L1] |
| M10.7 | Dispute timers | SLA clock on every dispute. Bureau-related disputes carry the 30-day complaint timer. [System] |
| M10.8 | Hardship route | A hardship tag stops pressure messaging and sends the case to a manager who guides the borrower to the lender's available options per policy. [L2] |

**Done when:** a promise with no confirmed payment turns Broken on the next day-end; a dispute raised on the borrower page stops all messages within one minute and appears in the right owner's queue.

### M11. Dashboards, Leaderboard and Region Sentiment
**Doc:** Dashboards, Agent Motivation, City & State Sentiment View. **Purpose:** one live view per role.

| ID | Feature | Behaviour |
|---|---|---|
| M11.1 | Role dashboards | Collection rate, ageing by class, cost per recovery, agent performance, live field activity, each limited to the role's scope. [All managers, Executive] |
| M11.2 | Live field map | Check-ins of the day on a map, with verified and unverified visits. [L2, L1] |
| M11.3 | Cost per recovery | (Agent time cost + travel + messaging + other) ÷ amount recovered. Rates are configurable. [Executive] |
| M11.4 | Slippage forecast | Expected NPA slippage in the next 30 days and the provision it would trigger. (new approach) [Executive] |
| M11.5 | Prevented-slippage metric | Accounts that were predicted to roll over and were cured in time, with the provision avoided. (new approach) [Executive] |
| M11.6 | Agent progress view and leaderboard | Based only on real, verified data. Ranks conduct and resolution quality (verified visits, kept promises, complaints, compliance) along with confirmed recoveries. No fabricated entries, and collection volume alone is never the score. (new approach) [Agent] |
| M11.7 | Sentiment per borrower | Positive, neutral or negative label from each borrower note, with the reason tag. [L2] |
| M11.8 | City and state sentiment view | Notes roll up by city and by state into a repayment-mood label. A region is labelled only after a minimum number of notes. (new approach) [L1, Executive] |
| M11.9 | Region caution for agents | Regions with hostile sentiment show a caution banner and gentler talking points to agents. Never used against a borrower. [Agent] |
| M11.10 | Drill-down | From any number to the cases behind it, always within the viewer's permission. [Managers] |

**Done when:** a manager sees only their scope; the leaderboard has no row without underlying events; a region with too few notes shows "not enough data".

### M12. Compliance, Security, Privacy and Audit
**Doc:** Compliance + Audit, Security + Privacy, Simple Permissions. **Purpose:** log everything and enforce the rules.

| ID | Feature | Behaviour |
|---|---|---|
| M12.1 | Compliance gate | A single rule layer every outbound contact passes: contact window, frequency, consent, do-not-contact, dispute pause, class-appropriate template. Blocks and explains. [System] |
| M12.2 | Audit trail | Every action logs who, what, when, from where, on which case and under which rule version. [Executive, Audit] |
| M12.3 | Hash chain | Each entry includes the hash of the previous one. A daily root hash is shown on the dashboard. Any edit breaks the chain and is detected. (new approach) [Executive] |
| M12.4 | Case replay | A manager plays the life of a case as a timeline. (new approach) [L2, Executive] |
| M12.5 | Role-based access | Least privilege per 2.1, enforced in the database as well as the API. [All] |
| M12.6 | Masked data | Masking per 2.2. [All] |
| M12.7 | Encryption | In transit and at rest, with field-level encryption for contact and address data, and separate keys for audio and photos. [System] |
| M12.8 | Retention and deletion | Configurable retention by data type with scheduled deletion and a deletion log. [Executive] |
| M12.9 | Consent register | Consent, purpose, date and expiry for messaging, recording, selfie and data pulls. [System] |
| M12.10 | Conduct metrics | Blocked off-hours attempts, complaint rate, unverified visits, recording-intimation rate. [L1, Executive] |
| M12.11 | Legal-ready case file | At NPA the system assembles notices sent, delivery records, visit packs, borrower statements and payment history into one exportable file. (new approach) [L2, Executive] |
| M12.12 | Bureau update queue | After each fortnight cut-off (15th and month-end), prepares the list of changed accounts and flags credit-record corrections due. [L2] |

**Done when:** editing any audit row directly in the database makes the chain check fail; an agent cannot open another agent's case; a message to a do-not-contact channel never leaves.

### M13. Learning Loop and Model Governance
**Doc:** Learning Loop. **Purpose:** improve scoring from outcomes, under manager control.

| ID | Feature | Behaviour |
|---|---|---|
| M13.1 | Outcome capture | Paid after nudge, paid after visit, broken promise, dispute, no response, rolled to next class. [System] |
| M13.2 | Weight and model suggestions | Compares predicted with actual outcomes and proposes weight changes or a retrained model. [System] |
| M13.3 | Champion and challenger | The live version runs beside a proposed version on the same cases and the results are compared. (new approach) [L1, Executive] |
| M13.4 | Lift evidence | Shows "the top 30% of the ranked queue captured X% of recoveries" compared with random order. (new approach) [Executive] |
| M13.5 | Manager approval | A new weight set or model goes live only after approval and is versioned. [Executive] |
| M13.6 | Drift monitor | Warns when score distribution or outcomes shift. [L1] |
| M13.7 | Next-best-action learning | Learns which channel, time and tone work per segment from delivery and payment outcomes. [System] |

**Done when:** a proposed change shows its before and after on historic cases and cannot go live without approval; every score stores the version that produced it.

### M14. Configuration and Maker–Checker
**Doc:** supports the "configurable" requirements (default rule, thresholds). **Purpose:** change rules safely.

| ID | Feature | Behaviour |
|---|---|---|
| M14.1 | Rule library | All thresholds, weights, caps, windows, templates and legal limits in one place, scoped by lender, portfolio and region. [L1, Executive] |
| M14.2 | Proposal and approval | A Level-1 Manager proposes, an Executive approves, with before-and-after impact on a sample. [L1, Executive] |
| M14.3 | Versioning | Each change is versioned with effective date. Past classifications keep the version they used. [Audit] |
| M14.4 | Rollback | Revert to a prior version in one step with an audit event. [Executive] |
| M14.5 | Scale-out by configuration | A new region or portfolio is created by configuration and a data load, not by code. [L1] |

### M15. Demo and Simulation Toolkit (prototype only)
**Purpose:** let judges use the product without waiting for real time or real data.

| ID | Feature | Behaviour |
|---|---|---|
| M15.1 | Synthetic data generator | Creates accounts, EMI schedules, bureau scores, ratings, enquiries and statements with realistic distributions. All data is fictional. [Demo] |
| M15.2 | Time machine | Moves the system date forward and runs the day-end job so cases visibly move through classes. Marked "Demo only". [Demo] |
| M15.3 | Role switcher | One-click login for each role with its seeded data. [Demo] |
| M15.4 | Gateway and messaging simulators | Test-mode gateway and a message inbox that shows what the borrower would receive, with delivery events. [Demo] |
| M15.5 | Break-it buttons | Try an off-hours send, a duplicate webhook, an edit to the audit log, an out-of-radius check-in. Each is refused visibly. [Demo] |
| M15.6 | Scale test | Generates 1,000,000 synthetic cases and times the day-end job, to support the pilot-to-scale story. [Demo] |

---

## 7. Data model and state machines

### 7.1 Entity relationships

```mermaid
erDiagram
  PORTFOLIO ||--o{ LOAN_ACCOUNT : contains
  BORROWER ||--o{ LOAN_ACCOUNT : holds
  LOAN_ACCOUNT ||--|| CASE : "has exactly one"
  LOAN_ACCOUNT ||--o{ INSTALMENT : schedules
  LOAN_ACCOUNT ||--o{ COLLATERAL : "secured by"
  LOAN_ACCOUNT ||--o{ STATEMENT_SUMMARY : analysed
  BORROWER ||--o{ BUREAU_PULL : has
  CASE ||--o{ CASE_EVENT : logs
  CASE ||--o{ IRAC_SNAPSHOT : classified
  CASE ||--o{ RISK_SCORE : scored
  RISK_SCORE ||--o{ RISK_REASON : explained
  CASE ||--o{ ASSIGNMENT : allocated
  USER ||--o{ ASSIGNMENT : receives
  CASE ||--o{ CONTACT_ATTEMPT : reaches
  CASE ||--o{ VISIT : visited
  VISIT ||--o{ EVIDENCE_FILE : proves
  CASE ||--o{ BORROWER_NOTE : records
  CASE ||--o{ PROMISE : tracks
  CASE ||--o{ PAYMENT : receives
  CASE ||--o{ DISPUTE : raises
```

### 7.2 Entities and key fields

| Entity | Key fields |
|---|---|
| portfolio | id, lender_name, lender_type (bank, NBFC), nbfc_layer, region_tags, config_scope |
| borrower | id, name, phone (encrypted), address (encrypted), pin_code, city, state, language, contact_preferences, consents, do_not_contact_channels |
| loan_account | id, account_no, portfolio_id, borrower_id, product_type, sanctioned_amount, outstanding, emi_amount, tenure, interest_rate, is_secured, guarantee_flag, internal_rating, external_rating, income_type |
| collateral | id, loan_account_id, type, value, valuation_date, ltv |
| instalment | id, loan_account_id, due_date, principal_due, interest_due, penal_due, paid_amount, paid_date, status |
| case | id, loan_account_id (unique), status, current_class, overdue_days, tier, score, default_flag, assigned_agent_id, region, portfolio |
| case_event | id, case_id, type, actor, timestamp, payload, rule_version, location, prev_hash, hash |
| irac_snapshot | id, case_id, as_of_date, overdue_days, class, sub_class, rule_version, provision_estimate |
| risk_score | id, case_id, as_of, score, tier, model_version, prognosis_probability, days_to_next_class |
| risk_reason | id, risk_score_id, code, contribution, plain_text |
| bureau_pull | id, borrower_id, bureau, score, enquiries_90d, pulled_at, consent_id |
| statement_summary | id, loan_account_id, period, bounces_90d, avg_balance, avg_balance_to_emi, salary_regularity, flags |
| assignment | id, case_id, agent_id, reason, assigned_at, ended_at |
| contact_attempt | id, case_id, channel, template_id, scheduled_for, sent_at, status, blocked_reason, delivery_events |
| visit | id, case_id, agent_id, check_in_at, lat, lng, distance_to_address_m, verified, outcome, selfie_file_id |
| evidence_file | id, visit_id, kind (selfie, audio), storage_key, content_hash, created_at |
| borrower_note | id, case_id, author, text, audio_file_id, language, transcript, translation, sentiment, reason_tag, version, created_at |
| promise | id, case_id, promised_amount, promised_date, status, source |
| payment | id, case_id, amount, mode, idempotency_key, gateway_payment_id, status (pending, paid, failed, refunded), confirmed_at |
| dispute | id, case_id, type, owner_id, status, opened_at, due_at |
| config_rule | id, key, value, scope, version, effective_from, status |
| config_change_request | id, rule_id, proposed_by, approved_by, before, after, status |
| sentiment_aggregate | id, level (city, state), name, period, notes_count, positive_share, label |

### 7.3 Case status machine

```mermaid
stateDiagram-v2
  [*] --> Open
  Open --> Active: assigned or first nudge sent
  Active --> PromiseMade: promise recorded
  PromiseMade --> Active: promise broken
  Active --> PaymentPending: payment started
  PromiseMade --> PaymentPending: payment started
  PaymentPending --> Paid: gateway confirms
  PaymentPending --> Active: payment failed or expired
  Paid --> Closed: all arrears cleared
  Paid --> Active: arrears remain
  Active --> Disputed: dispute raised
  Disputed --> Active: dispute resolved
  Active --> LegalHandoff: NPA and legal step approved
  Closed --> [*]
```

### 7.4 Agent visit flow

```mermaid
sequenceDiagram
  participant A as Field agent app
  participant S as Server
  participant B as Borrower
  A->>A: Open case card and pre-visit brief
  A->>S: Check in: GPS, time (queued if offline)
  S->>S: Compute distance to address, mark verified or unverified
  A->>B: Introduce, show ID, ask consent for selfie and recording
  A->>A: Selfie with borrower
  A->>B: Record statement in borrower's language
  A->>S: Upload audio, transcript, tags, outcome
  alt Borrower pays now
    A->>S: Start payment, show QR
    S-->>A: Pending, then Paid after gateway confirmation
  else Borrower promises
    A->>S: Record promise: date and amount
  else Hardship
    A->>S: Tag hardship, manager review created
  end
  S->>S: Recompute class, score, cure ladder; audit event
  S-->>A: Updated case card
```

### 7.5 Payment confirmation flow

```mermaid
sequenceDiagram
  participant P as Borrower or agent
  participant API as RecoverIQ API
  participant GW as Payment gateway
  P->>API: Start payment: case, amount, idempotency key
  API->>GW: Create order or UPI link
  API-->>P: Status Pending, link or QR
  P->>GW: Pays
  GW->>API: Signed webhook: payment ID, status
  API->>API: Verify signature, check idempotency, post once
  API-->>P: Receipt, status Paid
  API->>API: Recompute class, score, cure ladder; write audit event
```

---

## 8. API outline

All endpoints require authentication, role checks and audit logging. Responses never include fields masked for the caller's role.

| Group | Endpoint | Purpose |
|---|---|---|
| Auth | POST /auth/login, POST /auth/otp/verify, POST /auth/logout | Staff login and borrower OTP |
| Intake | POST /intake/upload, GET /intake/{id}/rejections | Bulk load and rejection report |
| Cases | GET /cases, GET /cases/{id}, GET /cases/{id}/timeline, GET /cases/{id}/story | List, detail, timeline, plain-language story |
| IRAC | POST /jobs/day-end/run, GET /cases/{id}/irac-history, GET /portfolio/provision-estimate | Classification job and history |
| Risk | GET /cases/{id}/score, POST /cases/{id}/score/override, POST /cases/{id}/whatif, GET /cases/{id}/cure-ladder | Score, override, what-if, cure ladder |
| Signals | POST /signals/bureau, POST /signals/statement, GET /cases/{id}/signals | Bureau, rating, enquiry, statement data |
| Allocation | POST /allocation/run, POST /cases/{id}/assign, POST /cases/{id}/reassign, GET /agents/{id}/workload | Allocation and balancing |
| Agent app | GET /agent/worklist, POST /visits/check-in, POST /visits/{id}/evidence, POST /visits/{id}/complete, POST /calls | Field work |
| Notes | POST /cases/{id}/notes, POST /notes/{id}/audio, GET /notes/{id}/versions | Notes and voice |
| Sync | POST /sync/events | Replay queued offline events in order |
| Comms | POST /comms/schedule, GET /comms/{id}, POST /comms/preview | Nudges through the compliance gate |
| Borrower | GET /b/{token}, POST /b/{token}/otp, POST /b/{token}/promise, POST /b/{token}/dispute, POST /b/{token}/callback | Borrower page |
| Payments | POST /payments, POST /webhooks/gateway, GET /payments/{id}, GET /reconciliation | Payment and confirmation |
| Promises | GET /promises, POST /promises, POST /promises/{id}/escalate | Promise tracking |
| Disputes | POST /disputes, PATCH /disputes/{id}, GET /disputes | Dispute handling |
| Dashboards | GET /dash/{role}/kpis, GET /dash/sentiment, GET /dash/forecast, GET /dash/leaderboard, GET /dash/field-map | Role dashboards |
| Audit | GET /audit, GET /audit/verify-chain, GET /cases/{id}/replay, GET /cases/{id}/legal-file | Audit, chain check, replay, legal file |
| Config | GET /config, POST /config/proposals, POST /config/proposals/{id}/approve, POST /config/rollback | Maker-checker |
| Models | GET /models, POST /models/challenger, POST /models/{id}/approve, GET /models/lift | Governance |
| Demo | POST /demo/seed, POST /demo/time-machine, POST /demo/scale-test | Prototype only |

---

## 9. Configuration keys and defaults

```json
{
  "contact": {
    "window_start": "08:00",
    "window_end": "19:00",
    "blocked_days": [],
    "max_messages_per_day": 2,
    "max_contacts_per_month": 12,
    "channels_enabled": ["sms", "whatsapp", "email", "call", "visit"]
  },
  "irac": {
    "npa_threshold_days": 90,
    "sma_bands": { "sma0": [1, 30], "sma1": [31, 60], "sma2": [61, 90] },
    "default_missed_emis": 3,
    "payment_appropriation_order": ["oldest_due_first"],
    "lender_type": "bank",
    "nbfc_layer": null
  },
  "score": {
    "weights": {
      "overdue": 22, "security": 14, "product": 5, "missed_promises": 12,
      "bureau": 12, "rating": 8, "enquiries": 5, "inactivity": 8,
      "statement": 8, "borrower_statement": 4, "income": 2
    },
    "tier_bands": { "tier1_min": 70, "tier2_min": 40 },
    "bureau_stale_days": 90,
    "enquiry_window_days": 90,
    "rating_scale": { "AAA": 0, "AA": 10, "A": 25, "BBB": 40, "BB": 55, "B": 70, "CCC": 85, "CC": 95, "C": 95, "D": 100 }
  },
  "channel": {
    "tier2_escalate_after_days": 7,
    "sma2_requires_visit": true,
    "sma2_requires_manager_review": true
  },
  "visit": {
    "geofence_radius_m": 150,
    "selfie_required": true,
    "audio_required_when_language_not_english": true
  },
  "sentiment": {
    "min_notes_for_region_label": 20,
    "positive_threshold": 0.55,
    "negative_threshold": 0.40
  },
  "legal_thresholds": {
    "sarfaesi_min_dues": { "bank": 100000, "nbfc_notified": 2000000 },
    "drt_min_dues": 2000000,
    "ibc_corporate_min_default": 10000000
  },
  "provision_rates": { "to_be_confirmed_against_current_directions": true },
  "retention_days": { "audio": 730, "selfie": 730, "case_events": 3650 },
  "cost_per_recovery": { "agent_cost_per_hour": 0, "travel_cost_per_km": 0, "message_cost": 0 }
}
```

Values marked with zero or "to be confirmed" are filled with the lender's own figures. Legal thresholds must be confirmed with counsel.

---

## 10. Technology stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | Next.js (React) with TypeScript and Tailwind CSS | One codebase for dashboards, borrower page and agent app. |
| Agent app | Progressive Web App with a service worker, IndexedDB and background sync | Installs on any phone, works offline, no store approval needed. |
| Maps and location | Leaflet with OpenStreetMap, browser Geolocation API | No licence cost. Distance and geofence math in PostGIS. |
| Charts | Recharts or Apache ECharts | Fast dashboards and heatmaps. |
| Backend | FastAPI (Python) | Same language as the scoring code. Typed, quick to build. |
| Database | PostgreSQL with PostGIS | Strong constraints (one case per account), row-level security, geo queries. |
| Cache and queues | Redis | Contact-budget counters, job queues, rate limits. |
| Jobs | Celery, or a cron-driven worker | Day-end job, nudges, retries, bureau queue. |
| Live updates | WebSocket or server-sent events | Manager screens update as soon as an agent records a payment. |
| Scoring and prognosis | Rule-based scorer; scikit-learn or XGBoost for the later model; SHAP for reasons | Transparent first, accurate later. |
| Speech-to-text | Bhashini, AI4Bharat IndicWhisper or Sarvam; Whisper as fallback | Indian-language coverage. |
| Sentiment | IndicBERT or XLM-R, or a lexicon for the prototype | Multilingual notes. |
| Messaging | SMS, WhatsApp and email providers (for example Twilio, Gupshup, MSG91; SES or SendGrid for email). SMS needs DLT registration in India and WhatsApp needs approved templates, so the demo uses sandbox or simulated delivery. | Real channels with a safe demo path. |
| Payments | Razorpay or Cashfree in test mode, with signed webhooks | UPI QR and links, verified confirmations. |
| Auth and access | JWT with role claims, OTP for borrowers, PostgreSQL row-level security | Access enforced in the data layer too. |
| Audit | Append-only table with hash chaining, daily root hash | Tamper-evident. |
| Storage | S3-compatible encrypted storage for audio and photos | Large files stay out of the database. |
| Security | TLS, AES-256 at rest, field-level encryption for personal data, secrets in a vault | Matches privacy and security requirements. |
| Hosting | Docker containers in an Indian cloud region (for example AWS Mumbai) | Keeps data in India. |
| CI | GitHub Actions with tests for IRAC vectors and payment idempotency | Protects the rules that must never break. |
| Data | Synthetic generator written in Python | No real customer data anywhere. |

---

## 11. Unique implementation ideas

These are different ways of delivering the required features, aimed at making the product more trustworthy, more explainable and more useful than a standard build. Users are shown in brackets.

1. **Two-layer design, enforced in code.** IRAC classification lives in its own service with its own tests and no dependency on the scoring model. Nothing can write to the class field except the day-end job. (Executive, L1, Audit)
2. **Day-end process with RBI test vectors and a time machine.** The engine reproduces RBI's own illustration (3.3) and the demo can jump days to show SMA-0 to NPA live. (All, Judges)
3. **Cure ladder.** Each case shows "pay this much by this date to avoid the next class" and "pay this to return to Standard", computed from the oldest-due-first rule. It turns a technical rule into an action a borrower or agent can use. (Agent, Borrower)
4. **Payment appropriation simulator.** Before taking payment, the agent sees how it will be applied and what DPD and class will result. (Agent, L2)
5. **Slippage forecast and prevented-slippage metric.** The executive sees expected NPA slippage in 30 days and the provision it would cost, and later sees how much slippage was prevented. This answers "the bank should not lose anything" with a number. (Executive)
6. **Compliance gate with a visible reason.** One layer decides whether any contact may go out. Blocked attempts are listed with the rule that blocked them. (System, L1, Executive)
7. **Shared contact budget across channels.** The daily and monthly cap counts SMS, WhatsApp, email, calls and visits together, so a borrower is never contacted persistently through different channels. (System)
8. **Recording with intimation.** Voice notes and calls prompt the agent to inform the borrower, and the intimation is logged. This supports the reported requirement for prior intimation of recording and also makes the voice evidence stronger. (Agent, L2)
9. **Visit evidence pack.** GPS, address distance, selfie, audio, transcript and notes are bundled and hashed together so a manager or a court can see one verified record per visit. (Agent, L2)
10. **Legal-ready case file at NPA.** Notices sent, delivery records, visit packs, borrower statements and payment history are assembled into one exportable file, because SARFAESI, DRT and Section 138 routes all depend on proof of notice and conduct. (L2, Executive)
11. **Hash-chained audit with a daily root.** Each log entry includes the hash of the previous one and a daily root hash is displayed, so any edit is detectable. A "verify chain" button makes this demonstrable. (Executive)
12. **Case replay.** A manager plays a case's whole life on a timeline, which makes "one case, one trail" visible in a demo. (L2, Executive)
13. **Score what-if panel.** A manager changes one factor (for example "bureau score above 700") and sees how the score and tier would change. This makes the model explainable to non-technical users. (L2)
14. **Champion–challenger with lift evidence.** A proposed model or weight set runs alongside the live one on the same cases. The manager sees "top 30% of the queue captured X% of recoveries" before approving. (L1, Executive)
15. **Offline-first event sync.** The phone keeps an ordered log of events with unique IDs. The server replays them once, so duplicates and out-of-order uploads do no harm. A payment is never shown as Paid offline. (Agent, System)
16. **Preference ledger.** Language, preferred time and place, consents and do-not-contact channels live on the case and drive nudges and visits. This follows the reported requirement to respect timing and location preferences. (Agent, Borrower)
17. **Targeted pre-due reminders.** Reminders before the due date go only to accounts with a high predicted chance of missing. This cuts message volume and borrower irritation, and prevents SMA-0 slippage where it matters. (System)
18. **Conduct-aware leaderboard.** Agents are ranked on verified visits, kept promises, complaint rate, compliance and confirmed recoveries together, never on collection volume alone. This follows the reported bar on volume-based incentives. (Agent)
19. **Fair regional sentiment.** A region is labelled only after a minimum number of notes, sentiment fades with age, and it affects only agent safety banners and talking points, never any borrower's score. (L1, Executive, Agent)
20. **Pre-visit brief.** A one-screen brief with language, past statements, promised dates, hostility flag and preferred time, so the agent walks in informed. (Agent)
21. **Bureau hygiene queue.** The system prepares fortnightly bureau updates and tracks the 21-day lender window on any credit-record complaint. (L2)
22. **Maker–checker on rules.** A threshold, weight or window change is proposed by one role and approved by another, with before-and-after impact. (L1, Executive)
23. **Scale proof, not just a slide.** A scale-test button generates one million synthetic cases and times the day-end job, and a new region or portfolio goes live through configuration. (Executive, Judges)

### 11.1 Points that are easy to miss

- Penal charges are shown separately and never compounded.
- Payment is applied oldest-due-first, otherwise DPD is wrong.
- Government guarantee is not "security" for provisioning; keep two flags.
- Do not run face matching on selfies, since RBI's digital lending rules restrict biometric storage.
- Do not request phone contacts, call logs or other device data from the borrower.
- Never discuss a debt with neighbours or other third parties.
- All data and processing stay in India.
- The default flag and the NPA class are different things. Show both.
- SMA tags exist for every class transition, so keep history for audit.
- A visit that is outside the address radius is "unverified", not "false". Managers decide.
- Revolving credit follows a different overdue rule; state your scope.
- A borrower who cannot read or write English must still be able to give and verify a statement; keep original audio.

---

## 12. Demo plan, seed data and acceptance tests

### 12.1 Seed data

| Item | Specification |
|---|---|
| Cases | About 300 fictional cases |
| Class mix | Standard (pre-due) 60, SMA-0 90, SMA-1 60, SMA-2 40, NPA 50 (some in doubtful ageing) |
| Products | Personal loan, two-wheeler, car, home, small business, gold |
| Geography | Maharashtra (Mumbai, Pune, Nagpur), Karnataka (Bengaluru), Telangana (Hyderabad), each with several pin codes |
| Languages | English, Hindi, Marathi, Kannada, Telugu |
| Signals | Bureau scores 300–900 with some "no history"; ratings AAA to D; enquiries 0–8; statements with bounces and low balances for a portion |
| Staff | 12 agents, 3 Level-2 managers, 2 Level-1 managers, 1 executive |
| Region sentiment | At least one hostile city and one positive city, with enough notes to show labels |

All names, numbers and addresses are fictional.

### 12.2 Demo script (judge-facing, about 8 minutes)

1. **Upload** the seed file. Show duplicates rejected and every case scored with reasons.
2. **Ranked queue.** Show Tier 1 cases at the top with signal chips (no collateral, bureau 612, 5 enquiries) and a Tier 3 salaried, collateral-backed case getting a digital nudge.
3. **Day-end and time machine.** Jump ten days. Show a case move SMA-0 → SMA-1 and the playbook action appear. Jump to day 91 on one case and show NPA, interest suspense and the legal-ready file.
4. **Agent app.** Open a Tier 1 case. Show cure ladder, brief and caution banner. Check in with GPS, take the selfie, record a voice note in Hindi or Marathi, and show the transcript and translation.
5. **Payment.** Generate QR. Show Pending, then Paid after the simulated webhook. Replay the webhook and show no double posting. Show the manager and executive screens updating live.
6. **Break it.** Try a 10 PM nudge, a sixth message, an out-of-radius check-in and an audit edit. Each is refused visibly. Run "verify chain".
7. **Executive view.** Show collection rate, ageing, cost per recovery, slippage forecast, prevented slippage, region sentiment map and the conduct metrics.
8. **Scale and governance.** Run the scale test. Show a rule change going through maker-checker.

### 12.3 Acceptance tests

| # | Test | Expected |
|---|---|---|
| T1 | RBI test vectors from 3.3 | All seven match |
| T2 | Upload same file twice | Zero duplicate cases |
| T3 | Partial payment leaving oldest instalment unpaid | Class unchanged |
| T4 | Clear all arrears on an NPA | Returns to Standard |
| T5 | Duplicate gateway webhook | Posted once |
| T6 | Mark Paid without verified webhook | Refused |
| T7 | Nudge at 22:00 | Blocked and logged with reason |
| T8 | Sixth message in a day | Blocked |
| T9 | Dispute raised | Nudges pause within one minute |
| T10 | Visit without check-in or selfie | Cannot complete |
| T11 | Check-in outside radius | Marked unverified, in manager queue |
| T12 | Edit audit row in database | Chain verification fails |
| T13 | Agent opens another agent's case | Denied |
| T14 | Airplane-mode visit, then reconnect | Appears once, in order |
| T15 | Score override without reason | Rejected |
| T16 | Rule change without approval | Not applied |
| T17 | Region with fewer than the minimum notes | "Not enough data" |
| T18 | Leaderboard row without underlying events | Cannot exist |
| T19 | Government-guaranteed unsecured loan | Not treated as secured for provisioning |
| T20 | Selfie upload | Stored as photo, no face template created |

---

## 13. Regulatory reference

Check each item on rbi.org.in or the official gazette before presenting. Quote circular numbers on a slide.

| # | Item | Instrument and reference | What it says (short) | How RecoverIQ uses it | Status |
|---|---|---|---|---|---|
| 1 | IRAC for commercial banks | RBI (Commercial Banks – Income Recognition, Asset Classification and Provisioning) Directions, 2025. RBI/DOR/2025-26/164, DOR.STR.REC.83./21.04.048/2025-26, 28 Nov 2025 (RBI lists later updates in 2026) | Defines standard, sub-standard, doubtful and loss assets, day-end SMA and NPA tagging, upgrade, provisioning, income recognition and reversal, automation of IRAC. | M2 engine and tests. | [Verified] on RBI site. Provisioning percentages: [Confirm]. |
| 2 | IRAC for NBFCs | RBI (Non-Banking Financial Companies – Income Recognition, Asset Classification and Provisioning) Directions, 2025. RBI/DOR/2025-26/356, DOR.STR.REC.No.275/21.04.048/2025-26, 28 Nov 2025 | Same framework for NBFCs with separate chapters for Base, Middle and Upper Layer, and a glide path to the 90-day NPA norm. | Lender-type and layer setting; configurable NPA threshold. | [Verified] on RBI site. Layer-wise dates: [Reported], confirm. |
| 3 | Resolution of stressed assets | RBI (NBFCs – Resolution of Stressed Assets) Directions, 2025. RBI/DOR/2025-26/357, DOR.STR.REC.276/21.04.048/2025-26, 28 Nov 2025. A matching Directions exists for commercial banks. | Early identification of stress and restructuring norms. | Out of scope except the hardship route. | [Verified] on RBI site. |
| 4 | NBFC scale-based regulation | RBI (NBFCs – Registration, Exemptions and Framework for Scale Based Regulation) Directions, 2025. RBI/DOR/2025-26/339, DOR.FIN.REC.No.258/03.10.119/2025-26, 28 Nov 2025 | Defines NBFC layers. | Layer field on the portfolio. | [Verified] on RBI site. |
| 5 | Recovery agents and conduct | RBI circular "Outsourcing of Financial Services – Responsibilities of Regulated Entities Employing Recovery Agents", 12 Aug 2022 (press release 2022-2023/707) | No intimidation, no threatening or anonymous calls, no persistent calling, no false statements, no calls before 8 AM or after 7 PM. | Compliance gate (M12.1), quiet hours (M8.3). | [Verified]. |
| 6 | New recovery-conduct norms | RBI draft norms (reported Feb 2026), reported to take effect 1 Jan 2027 | Board-approved recovery policy, recorded calls with prior intimation, no volume-based incentives, documented interactions, limits on third-party contact, respect for borrower's timing and location, help for borrowers in difficulty. | Recording intimation, conduct-aware leaderboard, preference ledger, hardship route. | [Reported]. Confirm final text and date. |
| 7 | Penal charges | RBI instructions on penal charges in loan accounts (2023), referred to in the Digital Lending Directions | Penal charges are not compounded and are disclosed separately. | Amount split in every view and message. | [Reported]. Look up the circular number. |
| 8 | Digital lending | RBI (Digital Lending) Directions, 2025. RBI/2025-26/36, DOR.STR.REC.19/21.04.07.001/2025-26, 8 May 2025 (circular index lists DOR.STR.REC.19/21.07.001/2025-26) | Key Fact Statement, consent, data minimisation, data stored in India, no biometric storage, no access to phone contacts, grievance redressal, cooling-off. | Data residency, no face matching, borrower page content, consent register. | [Verified] number as listed on RBI site: RBI/2025-26/36 and DOR.STR.REC.19/21.07.001/2025-26. |
| 9 | Credit information reporting | RBI Master Direction on reporting of credit information (Jan 2025); circular DoR.FIN.REC.No.32/2024-25, 8 Aug 2024 for fortnightly reporting | Lenders report to all credit bureaus as of the 15th and the last day of each month, within 7 days. | Bureau update queue (M12.12). | [Reported]. Look up the master direction number. |
| 10 | Credit-record complaints | RBI framework for compensation for delayed updation or rectification of credit information, 26 Oct 2023 | Complaints resolved in 30 days (lender 21, bureau 9) or ₹100 per day compensation. | Dispute timers (M10.7). | [Verified] ₹100 and 30 days. 21 and 9 day split [Reported]. |
| 11 | SARFAESI | SARFAESI Act, 2002; notification S.O. 652(E) of 12 Feb 2021 for notified NBFCs | Enforcement of security without court. Section 13(2) notice gives 60 days. Minimum dues ₹1 lakh for banks, housing finance companies and ARCs; ₹20 lakh for notified NBFCs. Not available if dues are below 20% of principal and interest. | Legal playbook and thresholds (3.8). | [Reported]. Sources differ on the NBFC limit. Confirm with counsel. |
| 12 | Debt Recovery Tribunal | Recovery of Debts and Bankruptcy Act, 1993, Section 1(4) | Applications for dues of ₹20 lakh or more (raised from ₹10 lakh in 2018). | Legal forum choice. | [Reported]. |
| 13 | Insolvency | Insolvency and Bankruptcy Code, 2016 | Corporate debtor default of ₹1 crore or more. Individuals and personal guarantors follow a separate part with DRT jurisdiction. | Legal forum choice for corporate cases. | [Reported]. |
| 14 | Cheque dishonour | Negotiable Instruments Act, 1881, Section 138 | Demand notice within 30 days of return memo, 15 days to pay, then complaint within one month. | Legal playbook for unsecured loans with bounced cheques. | [Confirm]. |
| 15 | Data protection | Digital Personal Data Protection Act, 2023 and Rules, 2025 (notified 13 Nov 2025) | Consent, purpose limitation, security safeguards and breach reporting. Rules 1, 2, 17–21 effective now; Rule 4 effective 13 Nov 2026; Rules 3, 5–16, 22, 23 effective 13 May 2027. | Consent register, retention, masking, breach logging. | [Verified] across several law-firm summaries. |
| 16 | Account Aggregator | RBI (NBFC – Account Aggregator) Directions, 2025 | Consent-based, regulated sharing of financial data. | Statement signals source in a real deployment (M4.7). | [Reported]. Look up the number. |

**Items not confirmed while preparing this document** and to be checked first: provisioning percentages and D1–D3 bands; the exact SMA wording and upgrade condition in the Directions; NBFC layer-wise NPA transition dates; the penal-charges circular number; Section 138 time limits; the final text and effective date of the new recovery-conduct norms.

---

## 14. Problem-statement coverage matrix

| Requirement in the problem statement | Where it is delivered |
|---|---|
| Case Intake: load overdue accounts including age; exactly one case per account | M1.1, M1.2, M1.4 |
| Risk Scoring: dynamic score with reasons; ranked queue | M3.1–M3.3, Section 5 |
| Channel Decision: high risk to field, low risk to digital | M5.1, M5.2 |
| Allocation by proximity, performance, risk, pin code and DPD bucket; reassignment; workload balance | M5.3–M5.6 |
| Agent Mobile App: worklist, case history, call and visit logs, offline sync | M6.1–M6.7 |
| Visit and Location Tracking: time and GPS stamp at check-in | M7.1–M7.3 |
| Digital Nudges: SMS, WhatsApp, email with secure payment links; frequency caps; quiet hours | M8.1–M8.4 |
| Payment Collection: on-the-spot or link; instant digital receipt | M9.1, M9.2 |
| Payment Confirmation: paid only after gateway confirms; no duplicate posting | M9.3–M9.5, M9.7 |
| Promise-to-Pay and Escalation: track promises, flag broken ones, route disputes | M10.1–M10.7 |
| Manager and Executive Dashboards: collection rate, ageing, cost per recovery, agent performance, live field activity | M11.1–M11.3 |
| Offline Capability | M6.6, M6.7 |
| Simple Permissions: Agent, Level-2, Level-1, Executive with masked data | Section 2, M12.5, M12.6 |
| Audit and Compliance: every action logged; contact-time and fair-practice rules | M12.1–M12.4 |
| Default Classification: more missed EMIs flagged as default; configurable | M2.3, M14 |
| City and State Sentiment View | M11.7–M11.9 |
| Borrower Note Capture: typed or voice, multilingual, saved with timestamp | M7.4–M7.8 |
| Agent Motivation: leaderboard and progress view with no fabricated rankings | M11.6 |
| Learning Loop: outcomes feed scores and next-best actions; explainable; manager review | M13 |
| Security and Privacy: least privilege, encryption, masking, retention | M12.5–M12.9 |
| Single shared case record; never paid or closed until payment confirms | M1.5, M9.3, M9.4, M9.7 |
| Mobile-first, auditable, compliance-aware, scalable from pilot to multi-region | PWA, M12, M14.5, M15.6 |
| Expected outcome: working prototype with a credible path from pilot to scale | Section 12, M15 |

---

## 15. Build order

| Phase | Build | Why first |
|---|---|---|
| 1. Spine | Data model, M1 intake and single case, M2 IRAC engine with the seven test vectors, M12 audit trail and roles, seed data | Everything else depends on one case, one class and one trail. |
| 2. Decide | M3 scoring with reasons and tiers, M4 signals (synthetic), M5 channel and allocation | Produces the ranked queue and routing. |
| 3. Act | M6 agent app with offline, M7 visit evidence and voice notes, M8 nudges and borrower page | The visible field and digital flows. |
| 4. Money | M9 payments with webhook confirmation, M10 promises and disputes | Trust-critical behaviour. |
| 5. See | M11 dashboards, sentiment, leaderboard; prognosis, cure ladder, forecast | Executive value and demo impact. |
| 6. Govern | M13 learning loop, M14 maker-checker, compliance gate polish, legal-ready file | Differentiators. |
| 7. Prove | M15 time machine, break-it buttons, scale test, acceptance tests T1–T20 | Makes the demo self-explanatory and credible. |

---

*End of document.*
