'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Award,
  CheckCircle2,
  Cpu,
  Download,
  FlaskConical,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { KpiCard, PageHeader } from '@/components/ui';
import {
  ApiError,
  approveRuleConfig,
  createChallengerModel,
  fetchAllCases,
  fetchComplianceOverview,
  fetchDashboardAnalytics,
  fetchLatestSequence,
  fetchLeaderboard,
  fetchLegalPack,
  fetchModelsOverview,
  fetchRegionalSentiment,
  fetchRuleConfigs,
  generateBureauQueue,
  promoteChallengerModel,
  proposeRuleConfig,
  rollbackRuleConfig,
  runBreakItSuite,
  runRetentionCheck,
  runScaleBenchmark,
  runTimeMachine,
  setRetentionPolicy,
  type DashboardAnalytics,
  type LeaderboardRow,
  type LiveCase,
  type LiveStaff,
  type SentimentRegion,
} from '@/lib/live-api';

const currency = (paise: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paise / 100);
const errMsg = (e: unknown) => (e instanceof Error ? e.message : 'Request failed');

export function LiveDashboardAnalytics({ staff }: { staff: LiveStaff }) {
  const [analytics, setAnalytics] = useState<DashboardAnalytics | null>(null);
  const [seq, setSeq] = useState<number | null>(null);

  useEffect(() => {
    const c = new AbortController();
    fetchDashboardAnalytics(c.signal)
      .then((res) => {
        if (!c.signal.aborted) {
          setAnalytics(res);
          setSeq(res.audit_sequence);
        }
      })
      .catch(() => {});
    const timer = window.setInterval(() => {
      fetchLatestSequence()
        .then((s) => {
          setSeq((prev) => {
            if (prev !== null && s.sequence !== prev) {
              fetchDashboardAnalytics().then(setAnalytics).catch(() => {});
            }
            return s.sequence;
          });
        })
        .catch(() => {});
    }, 5000);
    return () => {
      c.abort();
      window.clearInterval(timer);
    };
  }, [staff.id]);

  if (!analytics) return null;

  return (
    <section className="card p-4 mb-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-bold text-[14px]">Live recovery analytics & slippage forecast (M11)</h2>
        <span className="text-[11px] text-text3">
          Live sync seq #{seq ?? analytics.audit_sequence}
          {analytics.daily_audit_root && ` · Root: ${analytics.daily_audit_root.slice(0, 14)}…`}
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <KpiCard label="Confirmed recovered" value={currency(analytics.collected_paise)} />
        <KpiCard label="Collection rate" value={`${analytics.collection_rate_pct}%`} />
        <KpiCard
          label="Cost / rupee recovered"
          value={analytics.cost_per_rupee_recovered != null ? `₹${analytics.cost_per_rupee_recovered.toFixed(2)}` : '—'}
        />
        <KpiCard
          label="30d NPA slippage risk"
          value={`${analytics.slippage_forecast_30d.at_risk_cases} cases`}
          tone="gold"
        />
        <KpiCard
          label="Prevented slippage"
          value={`${analytics.prevented_slippage.cured_cases} cured`}
        />
      </div>
      <div className="flex flex-wrap gap-2 text-[11.5px]">
        {Object.entries(analytics.ageing_by_class).map(([cls, info]) => (
          <span key={cls} className="rounded-full border border-line bg-surface2 px-3 py-1 font-semibold">
            {cls}: {info.count} ({currency(info.arrears_paise)})
          </span>
        ))}
      </div>
    </section>
  );
}

export function LiveComplianceHub({ staff }: { staff: LiveStaff }) {
  const router = useRouter();
  const [data, setData] = useState<Awaited<ReturnType<typeof fetchComplianceOverview>> | null>(null);
  const [cases, setCases] = useState<LiveCase[]>([]);
  const [selectedCase, setSelectedCase] = useState('');
  const [legalPackJson, setLegalPackJson] = useState('');
  const [notice, setNotice] = useState('');
  const [rev, setRev] = useState(0);

  const reload = useCallback(() => setRev((v) => v + 1), []);

  useEffect(() => {
    const c = new AbortController();
    Promise.all([fetchComplianceOverview(c.signal), fetchAllCases(c.signal)])
      .then(([comp, caseList]) => {
        if (c.signal.aborted) return;
        setData(comp);
        setCases(caseList);
        if (!selectedCase && caseList.length) setSelectedCase(caseList[0].id);
      })
      .catch((e) => {
        if (!c.signal.aborted && e instanceof ApiError && e.status === 401) router.replace('/login');
      });
    return () => c.abort();
  }, [rev, router, selectedCase]);

  return (
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow={`Governance · ${staff.role.toUpperCase()}`}
        title="Compliance hub & legal packs"
        subtitle="Conduct metrics, fortnightly bureau reporting queue, retention controls, and NPA legal dossiers."
        actions={
          <>
            <button className="btn btn-secondary" onClick={reload}>
              <RefreshCw size={14} /> Refresh
            </button>
            <button
              className="btn btn-primary"
              onClick={async () => {
                const res = await generateBureauQueue();
                setNotice(`Generated fortnightly bureau queue for cutoff ${res.cutoff_date} (${res.created} item(s)).`);
                reload();
              }}
            >
              Generate bureau queue
            </button>
          </>
        }
      />

      {notice && <div role="status" className="card p-3 text-[12.5px] font-semibold">{notice}</div>}

      {data && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <KpiCard label="Blocked off-hours" value={String(data.conduct_metrics.blocked_off_hours_attempts)} icon={<ShieldCheck size={14} />} />
            <KpiCard label="Unverified visits" value={String(data.conduct_metrics.unverified_visits)} tone="gold" />
            <KpiCard label="Complaint rate" value={`${data.conduct_metrics.complaint_rate_pct}%`} tone="plum" />
            <KpiCard label="Recording intimation" value={`${data.conduct_metrics.recording_intimation_rate_pct}%`} />
          </div>

          <section className="card p-4 space-y-3">
            <h2 className="font-bold text-[14px]">Legal-ready NPA case dossier (M12.11)</h2>
            <div className="flex flex-wrap gap-2 text-[12px]">
              <select className="select flex-1 min-w-[200px]" value={selectedCase} onChange={(e) => setSelectedCase(e.target.value)}>
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.account_no} · {c.irac?.current_class ?? '—'}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!selectedCase}
                onClick={async () => {
                  const pack = await fetchLegalPack(selectedCase);
                  setLegalPackJson(JSON.stringify(pack, null, 2));
                }}
              >
                <Download size={14} /> Assemble legal pack
              </button>
            </div>
            {legalPackJson && (
              <pre className="rounded-lg bg-surface2 p-3 text-[11px] overflow-x-auto max-h-64">{legalPackJson}</pre>
            )}
          </section>

          <div className="grid gap-4 lg:grid-cols-2">
            <section className="card p-4">
              <h3 className="font-bold mb-2">Fortnightly bureau update queue ({data.bureau_queue.length})</h3>
              <div className="divide-y divide-line text-[12px]">
                {data.bureau_queue.map((b) => (
                  <div key={b.id} className="py-2 flex justify-between">
                    <span>
                      {b.case_id.slice(0, 8)}… · {b.current_class} · {currency(b.arrears_paise)}
                    </span>
                    <span className="font-semibold">{b.status}</span>
                  </div>
                ))}
                {!data.bureau_queue.length && <p className="text-text3">No queued bureau updates yet.</p>}
              </div>
            </section>

            <section className="card p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold">Data retention policies ({data.retention_policies.length})</h3>
                {staff.role === 'executive' && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={async () => {
                        await setRetentionPolicy({ data_type: 'visit_audio', retention_days: 365 });
                        setNotice('Set visit_audio retention to 365 days.');
                        reload();
                      }}
                    >
                      Add 365d policy
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={async () => {
                        const r = await runRetentionCheck();
                        setNotice(`Checked ${r.policies_checked} retention policy/policies.`);
                        reload();
                      }}
                    >
                      Run retention check
                    </button>
                  </div>
                )}
              </div>
              {data.retention_policies.map((p) => (
                <div key={p.id} className="rounded border border-line p-2 text-[12px] flex justify-between">
                  <span>{p.data_type} ({p.retention_days} days)</span>
                  <span className="text-text3">{p.last_run_at ? `Last: ${p.last_run_at.slice(0, 10)}` : 'Never run'}</span>
                </div>
              ))}
            </section>
          </div>
        </>
      )}
    </div>
  );
}

export function LiveLeaderboard() {
  const [rows, setRows] = useState<LeaderboardRow[]>([]);
  const [sentiment, setSentiment] = useState<SentimentRegion[]>([]);
  const [rev, setRev] = useState(0);

  useEffect(() => {
    const c = new AbortController();
    Promise.all([fetchLeaderboard(c.signal), fetchRegionalSentiment(3, c.signal)])
      .then(([lb, s]) => {
        if (!c.signal.aborted) {
          setRows(lb.items);
          setSentiment(s.items);
        }
      })
      .catch(() => {});
    return () => c.abort();
  }, [rev]);

  return (
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow="Conduct & Regional Mood"
        title="Conduct leaderboard & regional sentiment"
        subtitle="Strict event-backed agent scoring (never fabricated, never volume-only) and minimum-note gated city sentiment."
        actions={
          <button className="btn btn-secondary" onClick={() => setRev((v) => v + 1)}>
            <RefreshCw size={14} /> Refresh
          </button>
        }
      />

      <section className="card overflow-hidden">
        <div className="border-b border-line p-3 font-bold text-[14px] flex items-center gap-2">
          <Award size={16} className="text-royal" /> Event-backed agent conduct leaderboard ({rows.length})
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-surface2 text-text3">
              <tr>
                <th className="p-3">Agent</th>
                <th className="p-3">Branch</th>
                <th className="p-3 num">Conduct score</th>
                <th className="p-3 num">Verified visits</th>
                <th className="p-3 num">Kept PTPs</th>
                <th className="p-3 num">Confirmed paid</th>
                <th className="p-3 num">Complaints</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.agent_id} className="border-t border-line">
                  <td className="p-3 font-semibold">{r.username}</td>
                  <td className="p-3">{r.branch ?? '—'}</td>
                  <td className="p-3 num font-bold text-royal">{r.conduct_score}</td>
                  <td className="p-3 num">{r.verified_visits} / {r.total_visits}</td>
                  <td className="p-3 num">{r.kept_promises} / {r.total_promises}</td>
                  <td className="p-3 num">{currency(r.confirmed_amount_paise)}</td>
                  <td className="p-3 num">{r.complaints}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && (
            <p className="p-6 text-center text-text3">
              No leaderboard rows yet (T18: rows only appear after real verified visits, promises, or payments).
            </p>
          )}
        </div>
      </section>

      <section className="card p-4">
        <h2 className="font-bold text-[14px] mb-2">City & state sentiment rollup (min 3 notes required — T17)</h2>
        {sentiment.length ? (
          <div className="grid gap-3 md:grid-cols-3">
            {sentiment.map((s) => (
              <div key={s.city + s.state} className="rounded-lg border border-line p-3 text-[12px]">
                <div className="font-bold">
                  {s.city}, {s.state}
                </div>
                <div className="mt-1">
                  Label: <b className="uppercase">{s.label}</b> ({s.note_count} note(s))
                </div>
                <div className="text-[11px] text-text3 mt-1">
                  +{s.positive} / ~{s.neutral} / -{s.negative}
                  {s.caution_banner && ' · Caution banner active'}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[12px] text-text3">No borrower notes recorded yet.</p>
        )}
      </section>
    </div>
  );
}

export function LiveModels({ staff }: { staff: LiveStaff }) {
  const [data, setData] = useState<Awaited<ReturnType<typeof fetchModelsOverview>> | null>(null);
  const [name, setName] = useState('challenger-v2');
  const [lift, setLift] = useState('71.5');
  const [notice, setNotice] = useState('');
  const [rev, setRev] = useState(0);

  useEffect(() => {
    const c = new AbortController();
    fetchModelsOverview(c.signal).then((r) => !c.signal.aborted && setData(r)).catch(() => {});
    return () => c.abort();
  }, [rev]);

  return (
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow="Learning Loop · M13"
        title="Model governance & champion-challenger"
        subtitle="Compare live champion weights against challenger candidates with lift evidence and executive-gated promotion."
      />
      {notice && <div role="status" className="card p-3 text-[12.5px] font-semibold">{notice}</div>}
      {data && (
        <>
          <section className="card p-4 space-y-2">
            <h2 className="font-bold flex items-center gap-1.5">
              <Cpu size={15} className="text-royal" /> Active champion: {data.champion.name}
            </h2>
            <p className="text-[12px] text-text3">
              Top-30% queue capture lift: <b>{data.champion.lift_top30_pct}%</b> · Drift status: <b>{data.champion.drift_status}</b>
            </p>
            <div className="flex flex-wrap gap-2 text-[11px]">
              {Object.entries(data.champion.weights).map(([k, w]) => (
                <span key={k} className="rounded border border-line bg-surface2 px-2 py-0.5">
                  {k}: {w}%
                </span>
              ))}
            </div>
          </section>

          <section className="card p-4 space-y-3">
            <h3 className="font-bold text-[14px]">Propose challenger model</h3>
            <form
              className="flex flex-wrap gap-2 text-[12px]"
              onSubmit={async (e) => {
                e.preventDefault();
                await createChallengerModel({
                  name: name.trim(),
                  weights: data.champion.weights,
                  lift_top30_pct: Number(lift),
                });
                setNotice(`Created challenger ${name}.`);
                setRev((v) => v + 1);
              }}
            >
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
              <input type="number" step="0.1" className="input w-32" value={lift} onChange={(e) => setLift(e.target.value)} required />
              <button className="btn btn-primary">Create challenger</button>
            </form>
          </section>

          <section className="card p-4">
            <h3 className="font-bold mb-2">Model versions ({data.models.length})</h3>
            <div className="divide-y divide-line text-[12px]">
              {data.models.map((m) => (
                <div key={m.id} className="py-2 flex items-center justify-between gap-2">
                  <div>
                    <b>{m.name}</b> · {m.role} · {m.status} · Lift {m.lift_top30_pct}%
                  </div>
                  {staff.role === 'executive' && m.role === 'challenger' && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={async () => {
                        await promoteChallengerModel(m.id);
                        setNotice(`Promoted ${m.name} to Champion.`);
                        setRev((v) => v + 1);
                      }}
                    >
                      Promote to champion
                    </button>
                  )}
                </div>
              ))}
              {!data.models.length && <p className="text-text3">Using baseline built-in champion weights.</p>}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export function LiveConfig({ staff }: { staff: LiveStaff }) {
  const [data, setData] = useState<Awaited<ReturnType<typeof fetchRuleConfigs>> | null>(null);
  const [dailyCap, setDailyCap] = useState('5');
  const [radiusKm, setRadiusKm] = useState('0.5');
  const [impact, setImpact] = useState('Update contact cap and geofence policy');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [rev, setRev] = useState(0);

  useEffect(() => {
    const c = new AbortController();
    fetchRuleConfigs(c.signal).then((r) => !c.signal.aborted && setData(r)).catch(() => {});
    return () => c.abort();
  }, [rev]);

  return (
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow="Maker–Checker · M14"
        title="Rule library & configuration"
        subtitle="L1 proposes configuration changes with impact summaries; Executive approves or rolls back (T16)."
      />
      {notice && <div role="status" className="card p-3 text-[12.5px] font-semibold">{notice}</div>}
      {error && <div role="alert" className="card p-3 text-[12.5px] text-red-600 font-semibold">{error}</div>}
      {data && (
        <>
          <section className="card p-4 space-y-2">
            <h2 className="font-bold flex items-center gap-1.5">
              <Sliders size={15} className="text-royal" /> Active configuration (version {data.active_version})
            </h2>
            <div className="flex flex-wrap gap-2 text-[12px]">
              {Object.entries(data.active_config).map(([k, v]) => (
                <span key={k} className="rounded border border-line bg-surface2 px-3 py-1 font-semibold">
                  {k}: {v}
                </span>
              ))}
            </div>
          </section>

          {staff.role === 'l1' && (
            <section className="card p-4 space-y-3">
              <h3 className="font-bold">Propose rule change (L1 Maker)</h3>
              <form
                className="grid gap-2 md:grid-cols-4 text-[12px]"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setError('');
                  try {
                    await proposeRuleConfig({
                      quiet_hours_start: 8,
                      quiet_hours_end: 19,
                      daily_contact_cap: Number(dailyCap),
                      default_after_missed_emis: 3,
                      geofence_radius_km: Number(radiusKm),
                      impact_summary: impact,
                    });
                    setNotice('Rule change proposed; awaiting Executive approval.');
                    setRev((v) => v + 1);
                  } catch (ex) {
                    setError(errMsg(ex));
                  }
                }}
              >
                <label>
                  <span className="text-text3 block mb-1">Daily contact cap</span>
                  <input type="number" min={1} max={10} className="input w-full" value={dailyCap} onChange={(e) => setDailyCap(e.target.value)} />
                </label>
                <label>
                  <span className="text-text3 block mb-1">Geofence radius (km)</span>
                  <input type="number" step="0.1" min={0.1} max={5} className="input w-full" value={radiusKm} onChange={(e) => setRadiusKm(e.target.value)} />
                </label>
                <label className="md:col-span-2">
                  <span className="text-text3 block mb-1">Impact summary</span>
                  <input className="input w-full" value={impact} onChange={(e) => setImpact(e.target.value)} required />
                </label>
                <button className="btn btn-primary">Submit proposal</button>
              </form>
            </section>
          )}

          <section className="card p-4">
            <h3 className="font-bold mb-2">Version history ({data.versions.length})</h3>
            <div className="divide-y divide-line text-[12px]">
              {data.versions.map((v) => (
                <div key={v.id} className="py-2 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <b>v{v.version}</b> · {v.status} · {v.impact_summary}
                  </div>
                  {staff.role === 'executive' && (
                    <div className="flex gap-2">
                      {v.status === 'proposed' && (
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={async () => {
                            await approveRuleConfig(v.id);
                            setNotice(`Approved v${v.version}.`);
                            setRev((x) => x + 1);
                          }}
                        >
                          <CheckCircle2 size={12} /> Approve
                        </button>
                      )}
                      {v.status !== 'approved' && v.status !== 'proposed' && (
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={async () => {
                            await rollbackRuleConfig(v.id);
                            setNotice(`Rolled back to v${v.version}.`);
                            setRev((x) => x + 1);
                          }}
                        >
                          <RotateCcw size={12} /> Rollback
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {!data.versions.length && <p className="text-text3">No proposed/approved config versions yet.</p>}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export function LiveSimulation() {
  const [days, setDays] = useState('15');
  const [scaleCount, setScaleCount] = useState('100000');
  const [tmRes, setTmRes] = useState<Awaited<ReturnType<typeof runTimeMachine>> | null>(null);
  const [brkRes, setBrkRes] = useState<Awaited<ReturnType<typeof runBreakItSuite>> | null>(null);
  const [scRes, setScRes] = useState<Awaited<ReturnType<typeof runScaleBenchmark>> | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow="Demo & Scale Lab · M15"
        title="Simulation lab (Demo only)"
        subtitle="Run the IRAC Time Machine, verify Break-It compliance refusals, and benchmark day-end classification up to 1,000,000 cases."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="card p-4 space-y-3">
          <h2 className="font-bold text-[14px] flex items-center gap-1.5">
            <FlaskConical size={15} className="text-royal" /> Time machine (M15.2)
          </h2>
          <div className="flex gap-2">
            <input type="number" min={1} max={120} className="input w-24" value={days} onChange={(e) => setDays(e.target.value)} />
            <button
              disabled={busy}
              className="btn btn-primary flex-1"
              onClick={async () => {
                setBusy(true);
                try {
                  setTmRes(await runTimeMachine(Number(days) || 10));
                } finally {
                  setBusy(false);
                }
              }}
            >
              <Play size={14} /> Advance +{days}d
            </button>
          </div>
          {tmRes && (
            <div className="text-[11.5px] space-y-1 max-h-48 overflow-y-auto">
              {tmRes.transitions.map((t) => (
                <div key={t.case_id} className="border-t border-line pt-1">
                  <b>{t.account_no}</b>: {t.from_class ?? '—'} → <b>{t.to_class}</b> ({t.overdue_days} DPD)
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card p-4 space-y-3">
          <h2 className="font-bold text-[14px]">Break-It compliance suite (M15.5)</h2>
          <button
            disabled={busy}
            className="btn btn-primary w-full"
            onClick={async () => {
              setBusy(true);
              try {
                setBrkRes(await runBreakItSuite());
              } finally {
                setBusy(false);
              }
            }}
          >
            Run Break-It checks
          </button>
          {brkRes && (
            <div className="space-y-1.5 text-[11.5px]">
              {brkRes.checks.map((chk, i) => (
                <div key={i} className="rounded border border-line p-2">
                  <div className="font-bold">{chk.name}</div>
                  <div className="text-text3">{chk.reason ?? `Valid: ${String(chk.valid)} (${chk.checked} events)`}</div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card p-4 space-y-3">
          <h2 className="font-bold text-[14px]">1M-case day-end benchmark (M15.6)</h2>
          <div className="flex gap-2">
            <select className="select flex-1" value={scaleCount} onChange={(e) => setScaleCount(e.target.value)}>
              <option value="10000">10,000 cases</option>
              <option value="100000">100,000 cases</option>
              <option value="1000000">1,000,000 cases</option>
            </select>
            <button
              disabled={busy}
              className="btn btn-primary"
              onClick={async () => {
                setBusy(true);
                try {
                  setScRes(await runScaleBenchmark(Number(scaleCount)));
                } finally {
                  setBusy(false);
                }
              }}
            >
              Benchmark
            </button>
          </div>
          {scRes && (
            <div className="rounded bg-surface2 p-3 text-[12px] space-y-1">
              <div>Evaluated: <b>{scRes.cases_evaluated.toLocaleString()}</b></div>
              <div>Elapsed: <b>{scRes.elapsed_ms} ms</b></div>
              <div>Throughput: <b>{scRes.cases_per_second.toLocaleString()} cases/sec</b></div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
