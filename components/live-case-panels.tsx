'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  CreditCard,
  Lock,
  Scale,
  ShieldCheck,
  Sliders,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  assessCaseRisk,
  importCaseCredit,
  overrideCaseRisk,
  recordCaseConsent,
  saveCaseContact,
  saveCasePreferences,
  saveCaseSignals,
  saveIracFinancialInput,
  whatIfCaseRisk,
  type ConsentsView,
  type ContactView,
  type CreditView,
  type GuidanceView,
  type LiveCase,
  type LiveStaff,
  type PreferencesView,
  type RiskOverrideRecord,
  type RiskView,
  type Snapshot,
  type WhatIfResult,
} from '@/lib/live-api';

const currency = (paise: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paise / 100);

const errMsg = (e: unknown) => (e instanceof Error ? e.message : 'Request failed');

const FACTOR_OPTIONS = [
  'overdue',
  'security',
  'product',
  'missed',
  'bureau',
  'rating',
  'enquiries',
  'inactivity',
  'statement',
  'borrower_statement',
  'income',
];

const LANGUAGES = ['English', 'Hindi', 'Marathi', 'Kannada', 'Telugu'] as const;
const CHANNELS = ['sms', 'whatsapp', 'email', 'call', 'visit'] as const;
const CONSENT_PURPOSES = ['sms', 'whatsapp', 'email', 'call_recording', 'selfie', 'bureau_pull', 'statement_pull'] as const;

export function GuidancePanels({ guidance }: { guidance: GuidanceView }) {
  const { prognosis, cure_ladder, next_best_action } = guidance;
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      <section className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold flex items-center gap-1.5 text-[14px]">
            <Sparkles size={15} className="text-royal" /> Slippage prognosis
          </h2>
          <span className="text-[11px] text-text3">M3.6</span>
        </div>
        <p className="text-[13px] font-semibold mb-2">{prognosis.summary}</p>
        <div className="grid grid-cols-2 gap-2 text-[12px] mb-3 rounded-lg bg-surface2 p-2.5">
          <div>
            <div className="text-text3 text-[11px]">Next class</div>
            <div className="font-bold">{prognosis.next_class ?? 'Already NPA'}</div>
          </div>
          <div>
            <div className="text-text3 text-[11px]">Days to next</div>
            <div className="font-bold num">{prognosis.days_to_next_class ?? '—'}</div>
          </div>
          <div>
            <div className="text-text3 text-[11px]">15-day risk</div>
            <div className="font-bold num">
              {prognosis.probability_15d === null ? '—' : `${prognosis.probability_15d}%`}
            </div>
          </div>
          <div>
            <div className="text-text3 text-[11px]">Roll risk</div>
            <div className="font-bold num">{prognosis.roll_risk_percent}%</div>
          </div>
        </div>
        <ul className="space-y-1 text-[11.5px] text-text3 list-disc pl-4">
          {prognosis.factors.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </section>

      <section className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold flex items-center gap-1.5 text-[14px]">
            <Scale size={15} className="text-royal" /> Cure ladder
          </h2>
          <span className="text-[11px] text-text3">M3.7 · Oldest due first</span>
        </div>
        <p className="text-[13px] font-semibold mb-3">{cure_ladder.summary}</p>
        <div className="space-y-2">
          {cure_ladder.steps.map((step, idx) => (
            <div key={idx} className="rounded-lg border border-line p-2.5 text-[12px]">
              <div className="flex items-center justify-between font-bold">
                <span>{step.goal}</span>
                <span className="num text-royal">{currency(step.amount_paise)}</span>
              </div>
              <div className="text-[11px] text-text3 mt-1 flex flex-wrap justify-between gap-2">
                <span>Due by: {step.due_by_date}</span>
                <span>
                  Principal {currency(step.split.principal_paise)} · Interest {currency(step.split.interest_paise)} · Penal{' '}
                  {currency(step.split.penal_paise)}
                </span>
              </div>
            </div>
          ))}
          {!cure_ladder.steps.length && <p className="text-[12px] text-text3">No arrears pending.</p>}
        </div>
      </section>

      <section className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold flex items-center gap-1.5 text-[14px]">
            <CheckCircle2 size={15} className="text-royal" /> Next-best action
          </h2>
          <span className="text-[11px] text-text3">M3.8 · Advisory</span>
        </div>
        <p className="text-[13px] font-semibold mb-2">{next_best_action.reason}</p>
        <dl className="grid grid-cols-2 gap-2 text-[12px] mb-3 rounded-lg bg-surface2 p-2.5">
          <div>
            <dt className="text-text3 text-[11px]">Channel</dt>
            <dd className="font-bold uppercase">{next_best_action.channel}</dd>
          </div>
          <div>
            <dt className="text-text3 text-[11px]">Tone</dt>
            <dd className="font-bold">{next_best_action.tone.replaceAll('_', ' ')}</dd>
          </div>
          <div>
            <dt className="text-text3 text-[11px]">Language</dt>
            <dd className="font-bold">{next_best_action.language}</dd>
          </div>
          <div>
            <dt className="text-text3 text-[11px]">Window</dt>
            <dd className="font-bold">{next_best_action.best_time_window}</dd>
          </div>
        </dl>
        <ul className="space-y-1 text-[11.5px] text-text3 list-disc pl-4">
          {next_best_action.compliance_notes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function RiskAndDecisionsPanel({
  caseId,
  staff,
  risk,
  riskHistory,
  overrides,
  latestAsOf,
  onRefresh,
}: {
  caseId: string;
  staff: LiveStaff;
  risk: RiskView;
  riskHistory: Array<RiskView & { created_at: string }>;
  overrides: RiskOverrideRecord[];
  latestAsOf: string;
  onRefresh: () => void;
}) {
  const isManager = staff.role === 'l1' || staff.role === 'l2';
  const isL2 = staff.role === 'l2';

  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  // What-if state (L2)
  const [wiFactor, setWiFactor] = useState('bureau');
  const [wiMode, setWiMode] = useState<'bureau_score' | 'subscore'>('bureau_score');
  const [wiValue, setWiValue] = useState('750');
  const [wiResult, setWiResult] = useState<WhatIfResult | null>(null);

  // Override state (L1/L2)
  const [ovScore, setOvScore] = useState(String(risk.effective_score));
  const [ovTier, setOvTier] = useState(String(risk.effective_tier));
  const [ovReason, setOvReason] = useState('');

  // Synthetic signals form (L1/L2)
  const [sigBureau, setSigBureau] = useState('612');
  const [sigRating, setSigRating] = useState('BB');
  const [sigEnq, setSigEnq] = useState('3');
  const [sigBroken, setSigBroken] = useState('1');
  const [sigBounces, setSigBounces] = useState('1');
  const [sigStmt, setSigStmt] = useState<'vague' | 'refusal' | 'specific_promise' | 'hardship' | 'no_note'>('vague');
  const [sigIncome, setSigIncome] = useState<'regular' | 'variable' | 'unverified'>('variable');

  async function runAction(fn: () => Promise<void>) {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await fn();
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      {(notice || error) && (
        <div role={error ? 'alert' : 'status'} className="card p-3 text-[12.5px]">
          {error ? <span className="text-red-600 font-semibold">{error}</span> : notice}
        </div>
      )}

      <section className="card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-bold flex items-center gap-1.5">
              <Brain size={16} className="text-royal" /> Risk assessment ({risk.model_version})
            </h2>
            <p className="text-[12px] text-text3">
              Calculated: <b>{risk.score}</b>/100 (Tier {risk.tier}) · Effective: <b>{risk.effective_score}</b>/100 (Tier{' '}
              {risk.effective_tier}) · Channel: <b>{risk.effective_suggested_channel}</b> · Override:{' '}
              <b>{risk.override_status}</b>
            </p>
          </div>
          {isManager && (
            <button
              type="button"
              className="btn btn-primary"
              disabled={busy}
              onClick={() =>
                runAction(async () => {
                  const res = await assessCaseRisk(caseId);
                  setNotice(res.unchanged ? 'Assessment snapshot already up to date.' : `Saved snapshot ${res.assessment_id}.`);
                  onRefresh();
                })
              }
            >
              Save assessment snapshot
            </button>
          )}
        </div>

        {risk.provisional && (
          <p className="text-[12px] mb-3 rounded-lg bg-surface2 p-2.5 flex items-center gap-2">
            <AlertTriangle size={14} /> Provisional score — missing or stale inputs: {risk.missing_inputs.join(', ')}
          </p>
        )}

        {risk.overrides.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {risk.overrides.map((o, i) => (
              <span key={i} className="rounded-full border border-line bg-surface2 px-2.5 py-0.5 text-[11px] font-semibold">
                {o}
              </span>
            ))}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-surface2 text-text3">
              <tr>
                <th className="p-2.5">Factor</th>
                <th className="p-2.5">Reason</th>
                {risk.factors && <th className="p-2.5 num">Subscore</th>}
                {risk.factors && <th className="p-2.5 num">Weight</th>}
                <th className="p-2.5 num">Contribution</th>
              </tr>
            </thead>
            <tbody>
              {(risk.factors ?? risk.reasons).map((f) => (
                <tr key={f.factor} className="border-t border-line">
                  <td className="p-2.5 font-semibold">{f.factor}</td>
                  <td className="p-2.5">{f.reason}</td>
                  {risk.factors && <td className="p-2.5 num">{f.subscore}</td>}
                  {risk.factors && <td className="p-2.5 num">{f.weight}%</td>}
                  <td className="p-2.5 num">{(f.contribution_hundredths / 100).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {isL2 && (
          <section className="card p-4">
            <h3 className="font-bold flex items-center gap-1.5 mb-2">
              <Sliders size={15} className="text-royal" /> What-if simulator (read-only)
            </h3>
            <form
              className="space-y-3 text-[12.5px]"
              onSubmit={(e) => {
                e.preventDefault();
                runAction(async () => {
                  const num = Number(wiValue);
                  const payload =
                    wiFactor === 'bureau' && wiMode === 'bureau_score'
                      ? { factor: 'bureau', bureau_score: num }
                      : { factor: wiFactor, subscore: num };
                  const res = await whatIfCaseRisk(caseId, payload);
                  setWiResult(res);
                });
              }}
            >
              <div className="grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="text-text3 block mb-1">Factor</span>
                  <select
                    className="select w-full"
                    value={wiFactor}
                    onChange={(e) => {
                      const next = e.target.value;
                      setWiFactor(next);
                      if (next !== 'bureau') setWiMode('subscore');
                    }}
                  >
                    {FACTOR_OPTIONS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </label>
                {wiFactor === 'bureau' ? (
                  <label className="block">
                    <span className="text-text3 block mb-1">Input type</span>
                    <select
                      className="select w-full"
                      value={wiMode}
                      onChange={(e) => setWiMode(e.target.value as 'bureau_score' | 'subscore')}
                    >
                      <option value="bureau_score">Bureau score (300–900)</option>
                      <option value="subscore">Subscore (0–100)</option>
                    </select>
                  </label>
                ) : (
                  <div className="flex items-end text-[11px] text-text3 pb-2">Subscore range: 0–100</div>
                )}
              </div>
              <label className="block">
                <span className="text-text3 block mb-1">Hypothetical value</span>
                <input
                  type="number"
                  className="input w-full"
                  min={wiFactor === 'bureau' && wiMode === 'bureau_score' ? 300 : 0}
                  max={wiFactor === 'bureau' && wiMode === 'bureau_score' ? 900 : 100}
                  value={wiValue}
                  onChange={(e) => setWiValue(e.target.value)}
                  required
                />
              </label>
              <button disabled={busy} className="btn btn-secondary">
                Run simulation
              </button>
            </form>
            {wiResult && (
              <div className="mt-3 rounded-lg bg-surface2 p-3 text-[12px] space-y-1">
                <div>
                  Score: <b>{wiResult.original_score}</b> → <b>{wiResult.hypothetical_score}</b> (delta{' '}
                  {(wiResult.delta_hundredths / 100).toFixed(2)})
                </div>
                <div>
                  Tier: <b>{wiResult.original_tier}</b> → <b>{wiResult.hypothetical_tier}</b> · Channel:{' '}
                  <b>{wiResult.suggested_channel}</b>
                </div>
                <div className="text-text3">Not persisted ({String(wiResult.persisted)}).</div>
              </div>
            )}
          </section>
        )}

        {isManager && (
          <section className="card p-4">
            <h3 className="font-bold flex items-center gap-1.5 mb-2">
              <ShieldCheck size={15} className="text-royal" /> Manager score / tier override
            </h3>
            <form
              className="space-y-3 text-[12.5px]"
              onSubmit={(e) => {
                e.preventDefault();
                if (!risk.baseline_token) return;
                runAction(async () => {
                  await overrideCaseRisk(caseId, {
                    action: 'set',
                    baseline_token: risk.baseline_token!,
                    expected_override_id: risk.latest_override_id ?? null,
                    score: ovScore.trim() === '' ? null : Number(ovScore),
                    tier: ovTier.trim() === '' ? null : Number(ovTier),
                    reason: ovReason.trim(),
                  });
                  setOvReason('');
                  setNotice('Manager override recorded.');
                  onRefresh();
                });
              }}
            >
              <div className="grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="text-text3 block mb-1">Override score (0–100)</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    className="input w-full"
                    value={ovScore}
                    onChange={(e) => setOvScore(e.target.value)}
                  />
                </label>
                <label className="block">
                  <span className="text-text3 block mb-1">Override tier (1–3)</span>
                  <select className="select w-full" value={ovTier} onChange={(e) => setOvTier(e.target.value)}>
                    <option value="">Auto from score</option>
                    <option value="1">Tier 1 (High)</option>
                    <option value="2">Tier 2 (Medium)</option>
                    <option value="3">Tier 3 (Low)</option>
                  </select>
                </label>
              </div>
              <label className="block">
                <span className="text-text3 block mb-1">Written reason (required)</span>
                <input
                  type="text"
                  maxLength={500}
                  required
                  className="input w-full"
                  placeholder="Single-line governance reason"
                  value={ovReason}
                  onChange={(e) => setOvReason(e.target.value)}
                />
              </label>
              <div className="flex flex-wrap gap-2">
                <button disabled={busy || !ovReason.trim()} className="btn btn-primary">
                  Apply override
                </button>
                {risk.override_status === 'active' && risk.baseline_token && (
                  <button
                    type="button"
                    disabled={busy || !ovReason.trim()}
                    className="btn btn-secondary"
                    onClick={() =>
                      runAction(async () => {
                        await overrideCaseRisk(caseId, {
                          action: 'clear',
                          baseline_token: risk.baseline_token!,
                          expected_override_id: risk.latest_override_id ?? null,
                          reason: ovReason.trim(),
                        });
                        setOvReason('');
                        setNotice('Active override cleared.');
                        onRefresh();
                      })
                    }
                  >
                    Clear override
                  </button>
                )}
              </div>
            </form>
          </section>
        )}
      </div>

      {isManager && (
        <section className="card p-4">
          <h3 className="font-bold mb-2">Update synthetic risk signals</h3>
          <form
            className="grid gap-2 md:grid-cols-4 text-[12px]"
            onSubmit={(e) => {
              e.preventDefault();
              runAction(async () => {
                const payload = {
                  source: 'synthetic',
                  observed_on: latestAsOf,
                  bureau_score: Number(sigBureau),
                  bureau_date: latestAsOf,
                  internal_rating: sigRating,
                  enquiries_90d: Number(sigEnq),
                  broken_promises: Number(sigBroken),
                  bounces_90d: Number(sigBounces),
                  recent_payment: false,
                  recent_contact: false,
                  borrower_statement: sigStmt,
                  income_stability: sigIncome,
                };
                const r = await saveCaseSignals(caseId, payload);
                setNotice(`Synthetic signals ${r.status} for ${latestAsOf}.`);
                onRefresh();
              });
            }}
          >
            <label>
              <span className="text-text3 block mb-1">Bureau (300–900)</span>
              <input type="number" min={300} max={900} className="input w-full" value={sigBureau} onChange={(e) => setSigBureau(e.target.value)} />
            </label>
            <label>
              <span className="text-text3 block mb-1">Internal rating</span>
              <select className="select w-full" value={sigRating} onChange={(e) => setSigRating(e.target.value)}>
                {['AAA', 'AA', 'A', 'BBB', 'BB', 'B', 'CCC', 'CC', 'C', 'D'].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="text-text3 block mb-1">90d enquiries</span>
              <input type="number" min={0} max={1000} className="input w-full" value={sigEnq} onChange={(e) => setSigEnq(e.target.value)} />
            </label>
            <label>
              <span className="text-text3 block mb-1">Broken promises</span>
              <input type="number" min={0} max={1000} className="input w-full" value={sigBroken} onChange={(e) => setSigBroken(e.target.value)} />
            </label>
            <label>
              <span className="text-text3 block mb-1">90d bounces</span>
              <input type="number" min={0} max={1000} className="input w-full" value={sigBounces} onChange={(e) => setSigBounces(e.target.value)} />
            </label>
            <label>
              <span className="text-text3 block mb-1">Borrower statement</span>
              <select className="select w-full" value={sigStmt} onChange={(e) => setSigStmt(e.target.value as typeof sigStmt)}>
                {['vague', 'refusal', 'specific_promise', 'hardship', 'no_note'].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="text-text3 block mb-1">Income stability</span>
              <select className="select w-full" value={sigIncome} onChange={(e) => setSigIncome(e.target.value as typeof sigIncome)}>
                {['regular', 'variable', 'unverified'].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <div className="flex items-end">
              <button disabled={busy} className="btn btn-primary w-full">
                Save signals
              </button>
            </div>
          </form>
        </section>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card p-4">
          <h3 className="font-bold mb-2">Override history</h3>
          {overrides.length ? (
            <div className="divide-y divide-line text-[12px]">
              {overrides.map((o) => (
                <div key={o.id} className="py-2">
                  <div className="font-semibold">
                    {o.action.toUpperCase()} · score {o.score ?? '—'} · tier {o.tier ?? '—'}
                  </div>
                  {o.reason && <div>{o.reason}</div>}
                  <div className="text-[11px] text-text3">
                    {o.created_at} {o.actor_id && `· ${o.actor_id}`}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[12px] text-text3">No manager overrides recorded.</p>
          )}
        </section>

        <section className="card p-4">
          <h3 className="font-bold mb-2">Saved risk assessment history</h3>
          {riskHistory.length ? (
            <div className="divide-y divide-line text-[12px]">
              {riskHistory.map((h, i) => (
                <div key={h.assessment_id ?? i} className="py-2">
                  <div className="font-semibold">
                    Score {h.score} (Tier {h.tier}) · {h.irac_class}
                  </div>
                  <div className="text-[11px] text-text3">
                    {h.as_of_date} · {h.model_version} · saved {h.created_at}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[12px] text-text3">No persisted risk assessments yet.</p>
          )}
        </section>
      </div>
    </div>
  );
}

export function CreditPanel({
  caseId,
  staff,
  credit,
  latestAsOf,
  onRefresh,
}: {
  caseId: string;
  staff: LiveStaff;
  credit: CreditView;
  latestAsOf: string;
  onRefresh: () => void;
}) {
  const isManager = staff.role === 'l1' || staff.role === 'l2';
  const [payloadText, setPayloadText] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function loadTemplate() {
    const sample = {
      source: 'synthetic',
      signals: {
        source: 'synthetic',
        observed_on: latestAsOf,
        bureau_score: 612,
        bureau_date: latestAsOf,
        internal_rating: 'BB',
        enquiries_90d: 4,
        bounces_90d: 2,
        balance_emi_ratio: 0.75,
        missed_salary_months: 1,
        post_salary_dip: true,
        recent_payment: false,
        recent_contact: false,
        borrower_statement: 'vague',
        income_stability: 'variable',
      },
    };
    setPayloadText(JSON.stringify(sample, null, 2));
  }

  return (
    <div className="space-y-4">
      <section className="card p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold flex items-center gap-1.5">
            <CreditCard size={16} className="text-royal" /> Credit & statement signals (Phase 2B)
          </h2>
          <span className="text-[11px] text-text3">Status: {credit.status}</span>
        </div>

        <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[12px] mb-3">
          <div>
            <dt className="text-text3">Bureau band</dt>
            <dd className="font-bold">{credit.bureau?.band ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-text3">Bureau status</dt>
            <dd className="font-bold">{credit.bureau?.status ?? 'missing'}</dd>
          </div>
          {credit.bureau?.score !== undefined && (
            <div>
              <dt className="text-text3">Synthetic score</dt>
              <dd className="font-bold num">{credit.bureau.score ?? '—'}</dd>
            </div>
          )}
          {credit.enquiries_90d !== undefined && (
            <div>
              <dt className="text-text3">90d enquiries</dt>
              <dd className="font-bold num">{credit.enquiries_90d ?? '—'}</dd>
            </div>
          )}
        </dl>

        <div className="space-y-1">
          <div className="text-[12px] font-semibold">Statement & bureau alerts</div>
          {credit.alerts.length ? (
            <ul className="list-disc pl-5 text-[12px] text-text3">
              {credit.alerts.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[12px] text-text3">No active alerts recorded.</p>
          )}
        </div>
      </section>

      {isManager && (
        <section className="card p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold">Import synthetic credit JSON</h3>
            <button type="button" className="btn btn-secondary" onClick={loadTemplate}>
              Load synthetic template
            </button>
          </div>
          <textarea
            rows={10}
            className="input w-full font-mono text-[11.5px]"
            placeholder='{"source":"synthetic","signals":{"observed_on":"YYYY-MM-DD",...}}'
            value={payloadText}
            onChange={(e) => setPayloadText(e.target.value)}
          />
          {error && <p role="alert" className="text-[12px] text-red-600">{error}</p>}
          {message && <p role="status" className="text-[12px]">{message}</p>}
          <button
            type="button"
            disabled={busy || !payloadText.trim()}
            className="btn btn-primary"
            onClick={async () => {
              setBusy(true);
              setError('');
              setMessage('');
              try {
                const parsed = JSON.parse(payloadText);
                const res = await importCaseCredit(caseId, parsed);
                setMessage(`Credit import status: ${res.status}`);
                onRefresh();
              } catch (e) {
                setError(errMsg(e));
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy ? 'Importing…' : 'Import credit snapshot'}
          </button>
        </section>
      )}
    </div>
  );
}

export function PrivacyAndConsentPanel({
  caseId,
  staff,
  contactData,
  prefData,
  consentData,
  onRefresh,
}: {
  caseId: string;
  staff: LiveStaff;
  contactData: ContactView;
  prefData: PreferencesView | null;
  consentData: ConsentsView | null;
  onRefresh: () => void;
}) {
  const isL2 = staff.role === 'l2';
  const canPrefConsent = staff.role === 'l2' || staff.role === 'agent';

  const [name, setName] = useState(contactData.contact?.name ?? '');
  const [phone, setPhone] = useState(contactData.contact?.phone ?? '+919000000001');
  const [address, setAddress] = useState(contactData.contact?.address ?? '');

  const [language, setLanguage] = useState(prefData?.preferences?.language ?? 'English');
  const [windowStart, setWindowStart] = useState(prefData?.preferences?.window_start ?? '09:00');
  const [windowEnd, setWindowEnd] = useState(prefData?.preferences?.window_end ?? '18:00');
  const [preferredPlace, setPreferredPlace] = useState(prefData?.preferences?.preferred_place ?? '');
  const [blocked, setBlocked] = useState<string[]>(prefData?.preferences?.blocked_channels ?? []);

  const [purpose, setPurpose] = useState<string>('whatsapp');
  const [granted, setGranted] = useState(true);
  const [expiresAt, setExpiresAt] = useState('2027-12-31T00:00:00+05:30');

  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  return (
    <div className="space-y-4">
      {(notice || error) && (
        <div role={error ? 'alert' : 'status'} className="card p-3 text-[12.5px]">
          {error ? <span className="text-red-600 font-semibold">{error}</span> : notice}
        </div>
      )}

      <section className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold flex items-center gap-1.5">
            <Lock size={15} className="text-royal" /> Encrypted borrower contact (Phase 1E)
          </h2>
          <span className="text-[11px] text-text3">
            {staff.role === 'l2' || staff.role === 'agent' ? 'Full access (audit logged)' : 'Role-masked view'}
          </span>
        </div>
        {contactData.contact ? (
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[12px] mb-3">
            <div>
              <dt className="text-text3">Name</dt>
              <dd className="font-semibold">{contactData.contact.name}</dd>
            </div>
            <div>
              <dt className="text-text3">Phone</dt>
              <dd className="font-semibold num">{contactData.contact.phone}</dd>
            </div>
            {contactData.contact.address !== undefined && (
              <div className="col-span-2">
                <dt className="text-text3">Address</dt>
                <dd className="font-semibold">{contactData.contact.address}</dd>
              </div>
            )}
            {contactData.contact.city !== undefined && (
              <div>
                <dt className="text-text3">City</dt>
                <dd className="font-semibold">{contactData.contact.city ?? '—'}</dd>
              </div>
            )}
          </dl>
        ) : (
          <p className="text-[12px] text-text3 mb-3">No contact record saved yet.</p>
        )}

        {isL2 && (
          <form
            className="grid gap-2 md:grid-cols-4 text-[12px] border-t border-line pt-3"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setError('');
              setNotice('');
              try {
                await saveCaseContact(caseId, { name, phone, address });
                setNotice('Encrypted contact saved.');
                onRefresh();
              } catch (err) {
                setError(errMsg(err));
              } finally {
                setBusy(false);
              }
            }}
          >
            <input className="input" required placeholder="Synthetic name" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="input" required placeholder="+919000000001" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <input className="input" required placeholder="Synthetic address" value={address} onChange={(e) => setAddress(e.target.value)} />
            <button disabled={busy} className="btn btn-primary">
              Save contact
            </button>
          </form>
        )}
      </section>

      {canPrefConsent ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <section className="card p-4">
            <h3 className="font-bold mb-2">Contact preferences (IST)</h3>
            <form
              className="space-y-3 text-[12px]"
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                setError('');
                setNotice('');
                try {
                  await saveCasePreferences(caseId, {
                    language,
                    window_start: windowStart || null,
                    window_end: windowEnd || null,
                    preferred_place: preferredPlace.trim() || null,
                    blocked_channels: blocked,
                  });
                  setNotice('Contact preferences updated.');
                  onRefresh();
                } catch (err) {
                  setError(errMsg(err));
                } finally {
                  setBusy(false);
                }
              }}
            >
              <div className="grid grid-cols-3 gap-2">
                <label>
                  <span className="text-text3 block mb-1">Language</span>
                  <select className="select w-full" value={language} onChange={(e) => setLanguage(e.target.value)}>
                    {LANGUAGES.map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="text-text3 block mb-1">Window start</span>
                  <input className="input w-full" value={windowStart} onChange={(e) => setWindowStart(e.target.value)} placeholder="09:00" />
                </label>
                <label>
                  <span className="text-text3 block mb-1">Window end</span>
                  <input className="input w-full" value={windowEnd} onChange={(e) => setWindowEnd(e.target.value)} placeholder="18:00" />
                </label>
              </div>
              <label className="block">
                <span className="text-text3 block mb-1">Preferred meeting place (encrypted)</span>
                <input className="input w-full" value={preferredPlace} onChange={(e) => setPreferredPlace(e.target.value)} placeholder="Optional synthetic place" />
              </label>
              <div>
                <span className="text-text3 block mb-1">Blocked channels</span>
                <div className="flex flex-wrap gap-3">
                  {CHANNELS.map((ch) => (
                    <label key={ch} className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={blocked.includes(ch)}
                        onChange={(e) =>
                          setBlocked((prev) => (e.target.checked ? [...prev, ch] : prev.filter((item) => item !== ch)))
                        }
                      />
                      {ch}
                    </label>
                  ))}
                </div>
              </div>
              <button disabled={busy} className="btn btn-primary">
                Save preferences
              </button>
            </form>
          </section>

          <section className="card p-4">
            <h3 className="font-bold flex items-center gap-1.5 mb-2">
              <UserCheck size={15} className="text-royal" /> Consent ledger ({consentData?.history_count ?? 0} events)
            </h3>
            <div className="mb-3 space-y-1.5 text-[12px]">
              {consentData && Object.keys(consentData.current).length > 0 ? (
                Object.entries(consentData.current).map(([p, info]) => (
                  <div key={p} className="flex items-center justify-between rounded border border-line px-2.5 py-1.5">
                    <span className="font-semibold">{p}</span>
                    <span>
                      {info.active ? 'Active' : info.granted ? 'Expired' : 'Revoked'}
                      {info.expires_at ? ` · exp ${info.expires_at.slice(0, 10)}` : ''}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-text3">No consents recorded yet.</p>
              )}
            </div>
            <form
              className="space-y-2 border-t border-line pt-3 text-[12px]"
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                setError('');
                setNotice('');
                try {
                  await recordCaseConsent(caseId, {
                    purpose,
                    granted,
                    expires_at: granted ? expiresAt : null,
                  });
                  setNotice('Consent event recorded.');
                  onRefresh();
                } catch (err) {
                  setError(errMsg(err));
                } finally {
                  setBusy(false);
                }
              }}
            >
              <div className="grid grid-cols-2 gap-2">
                <select className="select" value={purpose} onChange={(e) => setPurpose(e.target.value)}>
                  {CONSENT_PURPOSES.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
                <select className="select" value={granted ? 'grant' : 'revoke'} onChange={(e) => setGranted(e.target.value === 'grant')}>
                  <option value="grant">Grant consent</option>
                  <option value="revoke">Revoke consent</option>
                </select>
              </div>
              {granted && (
                <input
                  className="input w-full"
                  value={expiresAt}
                  onChange={(e) => setExpiresAt(e.target.value)}
                  placeholder="2027-12-31T00:00:00+05:30"
                  required
                />
              )}
              <button disabled={busy} className="btn btn-secondary">
                Record consent event
              </button>
            </form>
          </section>
        </div>
      ) : (
        <section className="card p-4 text-[12px] text-text3">
          Contact preferences and consent ledger details are scoped to assigned agents and Level-2 managers.
        </section>
      )}
    </div>
  );
}

export function IracFinancialPanel({
  caseRecord,
  staff,
  history,
  onRefresh,
}: {
  caseRecord: LiveCase;
  staff: LiveStaff;
  history: Snapshot[];
  onRefresh: () => void;
}) {
  const isExec = staff.role === 'executive';
  const latestClass = caseRecord.irac?.current_class ?? 'SMA-0';
  const [asOfDate, setAsOfDate] = useState(caseRecord.irac?.as_of_date ?? '');
  const [exposure, setExposure] = useState(String(caseRecord.irac?.arrears_paise ?? 100000));
  const [security, setSecurity] = useState('0');
  const [secRate, setSecRate] = useState('1500');
  const [unsecRate, setUnsecRate] = useState('2500');
  const [rateClass, setRateClass] = useState(latestClass);
  const [sourceRef, setSourceRef] = useState('DEMO-STATEMENT-1');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  return (
    <div className="space-y-4">
      <section className="card p-4">
        <h2 className="font-bold mb-2">Extended IRAC & provision history (Phase 1F)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-surface2 text-text3">
              <tr>
                <th className="p-2.5">Date</th>
                <th className="p-2.5">Class</th>
                <th className="p-2.5 num">DPD</th>
                <th className="p-2.5 num">Arrears</th>
                <th className="p-2.5">NPA / Doubtful since</th>
                <th className="p-2.5 num">Provision est.</th>
                <th className="p-2.5 num">Int. suspense est.</th>
                <th className="p-2.5">Estimate status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h, i) => (
                <tr key={h.as_of_date + i} className="border-t border-line">
                  <td className="p-2.5">{h.as_of_date}</td>
                  <td className="p-2.5 font-semibold">{h.current_class}</td>
                  <td className="p-2.5 num">{h.overdue_days}</td>
                  <td className="p-2.5 num">{currency(h.arrears_paise)}</td>
                  <td className="p-2.5 text-[11px]">
                    {h.npa_since ?? '—'} {h.doubtful_since ? `/ D: ${h.doubtful_since}` : ''}
                    {h.age_basis ? ` (${h.age_basis})` : ''}
                  </td>
                  <td className="p-2.5 num">
                    {h.provision_estimate_paise != null ? currency(h.provision_estimate_paise) : '—'}
                  </td>
                  <td className="p-2.5 num">
                    {h.interest_suspense_estimate_paise != null ? currency(h.interest_suspense_estimate_paise) : '—'}
                  </td>
                  <td className="p-2.5 text-[11px]">{h.estimate_status ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {isExec && (
        <section className="card p-4">
          <h3 className="font-bold mb-1">Record financial input for next snapshot (Executive)</h3>
          <p className="text-[12px] text-text3 mb-3">
            Enter dated exposure, eligible tangible security, and bps rates for a date that does not yet have a snapshot.
          </p>
          <form
            className="grid gap-2 md:grid-cols-4 text-[12px]"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setError('');
              setNotice('');
              try {
                const res = await saveIracFinancialInput(caseRecord.id, {
                  as_of_date: asOfDate,
                  exposure_paise: Number(exposure),
                  eligible_security_paise: Number(security),
                  secured_rate_bps: Number(secRate),
                  unsecured_rate_bps: Number(unsecRate),
                  rate_class: rateClass,
                  source_ref: sourceRef,
                });
                setNotice(`Financial input ${res.status} for ${res.as_of_date}.`);
                onRefresh();
              } catch (err) {
                setError(errMsg(err));
              } finally {
                setBusy(false);
              }
            }}
          >
            <label>
              <span className="text-text3 block mb-1">Business date</span>
              <input className="input w-full" value={asOfDate} onChange={(e) => setAsOfDate(e.target.value)} required />
            </label>
            <label>
              <span className="text-text3 block mb-1">Exposure (paise)</span>
              <input type="number" min={0} className="input w-full" value={exposure} onChange={(e) => setExposure(e.target.value)} required />
            </label>
            <label>
              <span className="text-text3 block mb-1">Eligible security (paise)</span>
              <input type="number" min={0} className="input w-full" value={security} onChange={(e) => setSecurity(e.target.value)} required />
            </label>
            <label>
              <span className="text-text3 block mb-1">Rate class</span>
              <select className="select w-full" value={rateClass} onChange={(e) => setRateClass(e.target.value)}>
                {['Standard', 'SMA-0', 'SMA-1', 'SMA-2', 'Sub-standard', 'Doubtful D1', 'Doubtful D2', 'Doubtful D3', 'Loss'].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="text-text3 block mb-1">Secured rate (bps)</span>
              <input type="number" min={0} max={10000} className="input w-full" value={secRate} onChange={(e) => setSecRate(e.target.value)} required />
            </label>
            <label>
              <span className="text-text3 block mb-1">Unsecured rate (bps)</span>
              <input type="number" min={0} max={10000} className="input w-full" value={unsecRate} onChange={(e) => setUnsecRate(e.target.value)} required />
            </label>
            <label>
              <span className="text-text3 block mb-1">Source ref</span>
              <input className="input w-full" value={sourceRef} onChange={(e) => setSourceRef(e.target.value)} required />
            </label>
            <div className="flex items-end">
              <button disabled={busy} className="btn btn-primary w-full">
                Save financial input
              </button>
            </div>
          </form>
          {error && <p role="alert" className="text-[12px] text-red-600 mt-2">{error}</p>}
          {notice && <p role="status" className="text-[12px] mt-2">{notice}</p>}
        </section>
      )}
    </div>
  );
}
