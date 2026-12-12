'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Briefcase,
  Download,
  Flame,
  Play,
  RefreshCw,
  ShieldAlert,
  Upload,
  Wallet,
} from 'lucide-react';
import { KpiCard, PageHeader } from '@/components/ui';
import {
  CreditPanel,
  GuidancePanels,
  IracFinancialPanel,
  PrivacyAndConsentPanel,
  RiskAndDecisionsPanel,
} from '@/components/live-case-panels';
import { LiveAllocation } from '@/components/live-allocation';
import { CaseCommunicationsPanel, LiveCommunications } from '@/components/live-communications';
import { LivePayments, LivePromises } from '@/components/live-payments-promises';
import { LiveAgentPwa, LiveVisits } from '@/components/live-visits-agent';
import {
  LiveComplianceHub,
  LiveConfig,
  LiveDashboardAnalytics,
  LiveLeaderboard,
  LiveModels,
  LiveSimulation,
} from '@/components/live-governance-views';
import {
  ApiError,
  assignCaseAgent,
  fetchAllCases,
  fetchCaseAllocations,
  fetchCaseConsents,
  fetchCaseContact,
  fetchCaseCredit,
  fetchCaseGuidance,
  fetchCaseOverrides,
  fetchCasePreferences,
  fetchCaseRisk,
  fetchCaseRiskHistory,
  fetchProvisionEstimate,
  fetchRiskQueue,
  fetchStaffAgents,
  liveRequest,
  runDayEndJob,
  type AuditEvent,
  type CaseAllocationRecord,
  type ConsentsView,
  type ContactView,
  type CreditView,
  type GuidanceView,
  type LiveCase,
  type LiveStaff,
  type PreferencesView,
  type ProvisionEstimateView,
  type RiskOverrideRecord,
  type RiskQueueResponse,
  type RiskView,
  type Snapshot,
  type StaffAgent,
} from '@/lib/live-api';

const currency = (paise: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paise / 100);
const err = (e: unknown) => (e instanceof Error ? e.message : 'Request failed');

function useLoad<T>(loader: (signal: AbortSignal) => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  useEffect(() => {
    const c = new AbortController();
    setLoading(true);
    setError('');
    setData(null);
    loader(c.signal)
      .then((v) => {
        if (!c.signal.aborted) setData(v);
      })
      .catch((e) => {
        if (c.signal.aborted) return;
        if (e instanceof ApiError && e.status === 401) router.replace('/login');
        else setError(err(e));
      })
      .finally(() => {
        if (!c.signal.aborted) setLoading(false);
      });
    return () => c.abort();
  }, [loader, revision, router]);
  return { data, error, loading, reload: () => setRevision((v) => v + 1) };
}

function RequestState({ loading, error, reload }: { loading: boolean; error: string; reload: () => void }) {
  return loading ? (
    <div className="card p-5" role="status">
      Loading server data…
    </div>
  ) : error ? (
    <div className="card p-5" role="alert">
      <p>{error}</p>
      <button className="btn btn-secondary mt-3" onClick={reload}>
        Retry
      </button>
    </div>
  ) : null;
}

function Refresh({ onClick }: { onClick: () => void }) {
  return (
    <button className="btn btn-secondary" onClick={onClick}>
      <RefreshCw size={14} /> Refresh
    </button>
  );
}

function saveCsv(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const csvCell = (v: unknown) => {
  let s = String(v ?? '');
  if (/^[\s]*[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
};

function LiveCases({
  staff,
  title,
  subtitle,
  classificationOnly = false,
  prioritizeRisk = false,
  showAnalytics = false,
}: {
  staff: LiveStaff;
  title: string;
  subtitle: string;
  classificationOnly?: boolean;
  prioritizeRisk?: boolean;
  showAnalytics?: boolean;
}) {
  const load = useCallback(
    async (signal: AbortSignal) => {
      const [casesList, queueRes, provRes] = await Promise.allSettled([
        fetchAllCases(signal),
        fetchRiskQueue(200, 0, signal),
        staff.role === 'executive' ? fetchProvisionEstimate(signal) : Promise.resolve(null),
      ]);
      if (casesList.status === 'rejected') throw casesList.reason;
      const riskMap = new Map<string, RiskView>();
      let queueWarning = '';
      if (queueRes.status === 'fulfilled') {
        for (const item of queueRes.value.items) riskMap.set(item.case_id, item);
      } else {
        queueWarning = err(queueRes.reason);
      }
      const provision: ProvisionEstimateView | null =
        provRes.status === 'fulfilled' ? provRes.value : null;
      return {
        cases: casesList.value,
        riskMap,
        queue: queueRes.status === 'fulfilled' ? queueRes.value : null,
        queueWarning,
        provision,
      };
    },
    [staff.role],
  );

  const { data, error, loading, reload } = useLoad(load);
  const [q, setQ] = useState('');
  const [cls, setCls] = useState('');
  const [tierFilter, setTierFilter] = useState('');
  const [page, setPage] = useState(0);
  const [dayEndBusy, setDayEndBusy] = useState(false);
  const [dayEndNotice, setDayEndNotice] = useState('');

  const all = data?.cases ?? [];
  const riskMap = data?.riskMap;

  const sortedAll = useMemo(() => {
    if (!prioritizeRisk || !riskMap) return all;
    return [...all].sort((a, b) => {
      const ra = riskMap.get(a.id);
      const rb = riskMap.get(b.id);
      if (ra && rb) {
        if (ra.effective_tier !== rb.effective_tier) return ra.effective_tier - rb.effective_tier;
        if (ra.effective_score_hundredths !== rb.effective_score_hundredths) {
          return rb.effective_score_hundredths - ra.effective_score_hundredths;
        }
      } else if (ra || rb) {
        return ra ? -1 : 1;
      }
      return (b.irac?.overdue_days ?? -1) - (a.irac?.overdue_days ?? -1);
    });
  }, [all, prioritizeRisk, riskMap]);

  const rows = useMemo(
    () =>
      sortedAll.filter((c) => {
        const r = riskMap?.get(c.id);
        if (cls && c.irac?.current_class !== cls) return false;
        if (tierFilter && String(r?.effective_tier ?? '') !== tierFilter) return false;
        const needle = q.toLowerCase().trim();
        if (!needle) return true;
        return [c.id, c.account_no, c.product_type, c.profile?.city, c.branch, c.assigned_agent_id].some((v) =>
          v?.toLowerCase().includes(needle),
        );
      }),
    [sortedAll, riskMap, q, cls, tierFilter],
  );

  const pageCount = Math.max(1, Math.ceil(rows.length / 18));
  const safePage = Math.min(page, pageCount - 1);
  const classes = [...new Set(all.map((c) => c.irac?.current_class).filter((v): v is string => !!v))];
  const tier1Count = [...(riskMap?.values() ?? [])].filter((r) => r.effective_tier === 1).length;

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Workspace · Server records"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <Refresh onClick={reload} />
            {staff.role === 'executive' && (
              <button
                className="btn btn-primary"
                disabled={dayEndBusy}
                onClick={async () => {
                  setDayEndBusy(true);
                  setDayEndNotice('');
                  try {
                    const res = await runDayEndJob();
                    setDayEndNotice(
                      `Day-end (${res.as_of_date}): checked ${res.cases_checked} case(s)${res.already_completed ? ' (already completed)' : ''}.`,
                    );
                    reload();
                  } catch (e) {
                    setDayEndNotice(err(e));
                  } finally {
                    setDayEndBusy(false);
                  }
                }}
              >
                <Play size={14} /> {dayEndBusy ? 'Running day-end…' : 'Run day-end'}
              </button>
            )}
            <button
              className="btn btn-secondary"
              disabled={!data}
              onClick={() =>
                saveCsv(
                  'recoveriq-cases.csv',
                  [
                    [
                      'Case',
                      'Account',
                      'Product',
                      'Class',
                      'DPD',
                      'Arrears (INR)',
                      'Risk Score',
                      'Tier',
                      'Suggested Channel',
                      'Status',
                      'Branch',
                      'Assigned agent',
                    ],
                    ...rows.map((c) => {
                      const r = riskMap?.get(c.id);
                      return [
                        c.id,
                        c.account_no,
                        c.product_type,
                        c.irac?.current_class,
                        c.irac?.overdue_days,
                        c.irac ? c.irac.arrears_paise / 100 : '',
                        r?.effective_score ?? '',
                        r?.effective_tier ?? '',
                        r?.effective_suggested_channel ?? '',
                        c.status,
                        c.branch,
                        c.assigned_agent_id,
                      ];
                    }),
                  ]
                    .map((r) => r.map(csvCell).join(','))
                    .join('\n'),
                )
              }
            >
              <Download size={14} /> Export
            </button>
          </>
        }
      />

      {dayEndNotice && (
        <div role="status" className="card p-3 mb-3 text-[12.5px]">
          {dayEndNotice}
        </div>
      )}

      <RequestState loading={loading} error={error} reload={reload} />

      {data && (
        <>
          {data.queueWarning && (
            <div role="status" className="card p-3 mb-3 text-[12.5px] text-text3">
              Risk queue notice: {data.queueWarning}
            </div>
          )}

          <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            <KpiCard label="Cases in scope" value={String(all.length)} icon={<Briefcase size={14} />} />
            <KpiCard
              label="Scheduled arrears"
              value={currency(all.reduce((s, c) => s + (c.irac?.arrears_paise ?? 0), 0))}
              icon={<Wallet size={14} />}
            />
            <KpiCard
              label="Tier 1 high risk"
              value={String(tier1Count)}
              tone="plum"
              icon={<Flame size={14} />}
            />
            <KpiCard
              label="SMA-2 / NPA"
              value={`${all.filter((c) => c.irac?.current_class === 'SMA-2').length} / ${all.filter((c) => /^(Sub-standard|Doubtful|Loss)/i.test(c.irac?.current_class ?? '')).length}`}
              tone="gold"
              icon={<ShieldAlert size={14} />}
            />
          </div>

          {showAnalytics && <LiveDashboardAnalytics staff={staff} />}

          {data.provision && (
            <section className="card p-4 mb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-text3 font-semibold">
                    Portfolio provision estimate · {data.provision.as_of_date}
                  </div>
                  <div className="text-[18px] font-bold num mt-0.5">
                    {data.provision.estimate_paise !== null ? currency(data.provision.estimate_paise) : 'No financial inputs recorded yet'}
                  </div>
                </div>
                <div className="text-[12px] text-text3">
                  Estimated cases: <b>{data.provision.estimated_cases}</b> · Missing inputs: <b>{data.provision.missing_cases}</b>
                </div>
              </div>
            </section>
          )}

          <div className="card overflow-hidden">
            <div className="flex flex-wrap gap-2 border-b border-line p-3">
              <input
                aria-label="Search cases"
                className="input min-w-[180px] flex-1"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(0);
                }}
                placeholder="Search account, case, product, branch"
              />
              <select
                aria-label="Classification"
                className="select w-auto"
                value={cls}
                onChange={(e) => {
                  setCls(e.target.value);
                  setPage(0);
                }}
              >
                <option value="">All classifications</option>
                {classes.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <select
                aria-label="Priority tier"
                className="select w-auto"
                value={tierFilter}
                onChange={(e) => {
                  setTierFilter(e.target.value);
                  setPage(0);
                }}
              >
                <option value="">All tiers</option>
                <option value="1">Tier 1 (High)</option>
                <option value="2">Tier 2 (Medium)</option>
                <option value="3">Tier 3 (Low)</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-surface2 text-text3">
                  <tr>
                    {[
                      'Account / case',
                      'Product',
                      'Class',
                      'DPD',
                      'Scheduled arrears',
                      ...(classificationOnly ? ['NPA since', 'Provision est.', 'As of'] : ['Risk / Tier', 'Channel']),
                      'Status',
                      'Branch',
                      'Agent',
                    ].map((h) => (
                      <th className="whitespace-nowrap p-3" key={h}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(safePage * 18, safePage * 18 + 18).map((c) => {
                    const r = riskMap?.get(c.id);
                    return (
                      <tr key={c.id} className="border-t border-line">
                        <td className="p-3">
                          <Link className="font-semibold text-royal" href={'/cases/' + encodeURIComponent(c.id)}>
                            {c.account_no}
                          </Link>
                          <div className="text-text3 text-[10px] break-all">{c.id}</div>
                        </td>
                        <td className="p-3">{c.product_type}</td>
                        <td className="p-3 font-semibold">
                          {c.irac?.current_class ?? 'Not classified'}
                          {c.irac?.default_flag && <div className="text-[10px] text-text3">Default flag</div>}
                        </td>
                        <td className="p-3 num">{c.irac?.overdue_days ?? '—'}</td>
                        <td className="p-3 num whitespace-nowrap">
                          {c.irac ? currency(c.irac.arrears_paise) : '—'}
                        </td>
                        {classificationOnly ? (
                          <>
                            <td className="p-3 text-[11px]">{c.irac?.npa_since ?? '—'}</td>
                            <td className="p-3 num">
                              {c.irac?.provision_estimate_paise != null
                                ? currency(c.irac.provision_estimate_paise)
                                : '—'}
                            </td>
                            <td className="p-3">{c.irac?.as_of_date ?? '—'}</td>
                          </>
                        ) : (
                          <>
                            <td className="p-3 whitespace-nowrap">
                              {r ? (
                                <span>
                                  <b className="num">{r.effective_score}</b> · Tier {r.effective_tier}
                                  {r.override_status === 'active' && (
                                    <span className="ml-1 text-[10px] text-royal">(Override)</span>
                                  )}
                                </span>
                              ) : (
                                <span className="text-text3">—</span>
                              )}
                            </td>
                            <td className="p-3 text-[11px]">{r?.effective_suggested_channel ?? '—'}</td>
                          </>
                        )}
                        <td className="p-3">{c.status}</td>
                        <td className="p-3">{c.branch}</td>
                        <td className="p-3">{c.assigned_agent_id ?? 'Unassigned'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {!rows.length && (
                <p className="p-6 text-center text-text3">No cases match your current scope and filters.</p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line p-3 text-[12px]">
              <span>
                {rows.length} records · page {safePage + 1} of {pageCount}
              </span>
              <div className="flex gap-2">
                <button className="btn btn-secondary" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>
                  Previous
                </button>
                <button
                  className="btn btn-secondary"
                  disabled={safePage + 1 >= pageCount}
                  onClick={() => setPage(safePage + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Timeline({ events }: { events: AuditEvent[] }) {
  return (
    <div className="divide-y divide-line">
      {events.length ? (
        events.map((e) => (
          <div className="py-3" key={e.id}>
            <div className="font-semibold text-[12px]">
              #{e.sequence} · {e.type}
            </div>
            <div className="text-[11px] text-text3 break-all">
              {e.timestamp} · {e.actor_id} {e.case_id && `· ${e.case_id}`}
            </div>
            <div className="text-[10px] text-text3 break-all">Hash: {e.hash}</div>
          </div>
        ))
      ) : (
        <p className="py-3 text-text3">No events recorded.</p>
      )}
    </div>
  );
}

type DetailTab = 'overview' | 'risk' | 'credit' | 'privacy' | 'nudges' | 'irac' | 'timeline';

function LiveDetail({ id, staff }: { id: string; staff: LiveStaff }) {
  const [tab, setTab] = useState<DetailTab>('overview');
  const [assignBusy, setAssignBusy] = useState(false);
  const [assignMsg, setAssignMsg] = useState('');
  const [selectedAgent, setSelectedAgent] = useState('');

  const load = useCallback(
    async (signal: AbortSignal) => {
      const path = '/cases/' + encodeURIComponent(id);
      const isManager = staff.role === 'l1' || staff.role === 'l2';
      const canPrefConsent = staff.role === 'l2' || staff.role === 'agent';

      const [
        record,
        story,
        history,
        timeline,
        riskRes,
        guidanceRes,
        creditRes,
        contactRes,
        prefRes,
        consentRes,
        overridesRes,
        riskHistoryRes,
        agentsRes,
        allocationsRes,
      ] = await Promise.all([
        liveRequest<LiveCase>(path, { signal }),
        liveRequest<{ story: string }>(path + '/story', { signal }),
        liveRequest<{ items: Snapshot[] }>(path + '/irac-history', { signal }),
        liveRequest<{ items: AuditEvent[] }>(path + '/timeline', { signal }),
        fetchCaseRisk(id, signal).catch(() => null),
        fetchCaseGuidance(id, signal).catch(() => null),
        fetchCaseCredit(id, signal).catch(() => null),
        fetchCaseContact(id, signal).catch(() => ({ contact: null })),
        canPrefConsent ? fetchCasePreferences(id, signal).catch(() => null) : Promise.resolve(null),
        canPrefConsent ? fetchCaseConsents(id, signal).catch(() => null) : Promise.resolve(null),
        fetchCaseOverrides(id, signal).catch(() => ({ items: [] })),
        fetchCaseRiskHistory(id, signal).catch(() => ({ items: [] })),
        isManager ? fetchStaffAgents(signal).catch(() => ({ items: [] })) : Promise.resolve({ items: [] }),
        fetchCaseAllocations(id, signal).catch(() => ({ items: [] })),
      ]);

      return {
        record,
        story: story.story,
        history: history.items,
        timeline: timeline.items,
        risk: riskRes,
        guidance: guidanceRes,
        credit: creditRes,
        contact: contactRes as ContactView,
        preferences: prefRes as PreferencesView | null,
        consents: consentRes as ConsentsView | null,
        overrides: (overridesRes as { items: RiskOverrideRecord[] }).items,
        riskHistory: (riskHistoryRes as { items: Array<RiskView & { created_at: string }> }).items,
        agents: (agentsRes as { items: StaffAgent[] }).items,
        allocations: (allocationsRes as { items: CaseAllocationRecord[] }).items,
      };
    },
    [id, staff.role],
  );

  const { data, error, loading, reload } = useLoad(load);
  const c = data?.record;

  useEffect(() => {
    if (c?.assigned_agent_id) setSelectedAgent(c.assigned_agent_id);
    else if (data?.agents.length && !selectedAgent) setSelectedAgent(data.agents[0].id);
  }, [c?.assigned_agent_id, data?.agents, selectedAgent]);

  const TABS: Array<{ id: DetailTab; label: string }> = [
    { id: 'overview', label: 'Overview & Guidance' },
    { id: 'risk', label: 'Risk & What-If' },
    { id: 'credit', label: 'Credit & Statements' },
    { id: 'privacy', label: 'Contact & Consents' },
    { id: 'nudges', label: 'Nudges & Budget' },
    { id: 'irac', label: 'IRAC & Provisions' },
    { id: 'timeline', label: 'Audit Timeline' },
  ];

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Workspace · Shared case record"
        title={c ? c.account_no : 'Case details'}
        subtitle={c ? `${c.product_type} · ${c.status}` : 'Role-scoped case information'}
        actions={
          <>
            <Link href="/cases" className="btn btn-secondary">
              Back to cases
            </Link>
            <Refresh onClick={reload} />
          </>
        }
      />

      <RequestState loading={loading} error={error} reload={reload} />

      {data && c && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <KpiCard label="IRAC classification" value={c.irac?.current_class ?? '—'} />
            <KpiCard label="Days past due" value={String(c.irac?.overdue_days ?? '—')} />
            <KpiCard label="Scheduled arrears" value={c.irac ? currency(c.irac.arrears_paise) : '—'} />
            <KpiCard
              label="Effective risk"
              value={data.risk ? `${data.risk.effective_score}/100 · T${data.risk.effective_tier}` : '—'}
            />
            <KpiCard
              label="Days to next class"
              value={
                data.guidance?.prognosis.days_to_next_class != null
                  ? String(data.guidance.prognosis.days_to_next_class)
                  : data.guidance?.prognosis.already_npa
                    ? 'NPA'
                    : '—'
              }
            />
          </div>

          <div className="flex flex-wrap gap-2 border-b border-line pb-2" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={tab === t.id ? 'btn btn-primary' : 'btn btn-secondary'}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'overview' && (
            <div className="space-y-4">
              {data.guidance ? (
                <GuidancePanels guidance={data.guidance} />
              ) : (
                <div className="card p-4 text-[12.5px] text-text3">
                  Guidance requires a current-day IRAC snapshot. Executives can trigger day-end classification from the Dashboard or IRAC Monitor.
                </div>
              )}

              <div className="grid gap-3 lg:grid-cols-2">
                <section className="card p-4">
                  <h2 className="font-bold mb-2">Case story & scope</h2>
                  <p className="text-[13px]">{data.story}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 text-[12px]">
                    {Object.entries({
                      'Case ID': c.id,
                      Branch: c.branch,
                      Region: c.region,
                      'Assigned agent': c.assigned_agent_id ?? 'Unassigned',
                      'Allocation reason': data.allocations[0]?.reason,
                      City: c.profile?.city,
                      State: c.profile?.state,
                      PIN: c.profile?.pin_code,
                      Language: c.profile?.language,
                      Secured: c.is_secured ? 'Yes' : 'No',
                      Guarantee: c.guarantee_flag ? 'Yes' : 'No',
                    })
                      .filter(([, v]) => v !== undefined)
                      .map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-text3">{k}</dt>
                          <dd className="break-all font-semibold">{v}</dd>
                        </div>
                      ))}
                  </dl>

                  {(staff.role === 'l1' || staff.role === 'l2') && data.agents.length > 0 && (
                    <form
                      className="mt-4 border-t border-line pt-3 flex flex-wrap items-end gap-2 text-[12px]"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (!selectedAgent) return;
                        setAssignBusy(true);
                        setAssignMsg('');
                        try {
                          const res = await assignCaseAgent(c.id, selectedAgent);
                          setAssignMsg(`Assigned to ${res.assigned_agent_id}.`);
                          reload();
                        } catch (ex) {
                          setAssignMsg(err(ex));
                        } finally {
                          setAssignBusy(false);
                        }
                      }}
                    >
                      <label className="flex-1 min-w-[180px]">
                        <span className="text-text3 block mb-1">Assign to branch agent</span>
                        <select
                          className="select w-full"
                          value={selectedAgent}
                          onChange={(e) => setSelectedAgent(e.target.value)}
                        >
                          {data.agents
                            .filter((a) => a.branch === c.branch)
                            .map((a) => (
                              <option key={a.id} value={a.id}>
                                {a.username} ({a.branch})
                              </option>
                            ))}
                        </select>
                      </label>
                      <button disabled={assignBusy || !selectedAgent} className="btn btn-primary">
                        {assignBusy ? 'Assigning…' : 'Assign'}
                      </button>
                      {assignMsg && <span className="w-full text-[11.5px] text-text3">{assignMsg}</span>}
                    </form>
                  )}
                </section>

                <section className="card p-4">
                  <h2 className="font-bold mb-2">Recent classification snapshots</h2>
                  {data.history.map((h, i) => (
                    <div key={h.as_of_date + h.rule_version + i} className="border-b border-line py-2 text-[12px]">
                      <b>{h.current_class}</b> · {h.overdue_days} DPD · {currency(h.arrears_paise)}
                      <div className="text-text3">
                        {h.as_of_date} · {h.rule_version}
                      </div>
                    </div>
                  ))}
                  {!data.history.length && <p className="text-[12px] text-text3">No snapshots available.</p>}
                </section>
              </div>
            </div>
          )}

          {tab === 'risk' &&
            (data.risk ? (
              <RiskAndDecisionsPanel
                caseId={c.id}
                staff={staff}
                risk={data.risk}
                riskHistory={data.riskHistory}
                overrides={data.overrides}
                latestAsOf={c.irac?.as_of_date ?? new Date().toISOString().slice(0, 10)}
                onRefresh={reload}
              />
            ) : (
              <div className="card p-4 text-[12.5px] text-text3">
                Risk scoring requires a latest completed day-end IRAC snapshot. Run day-end classification first.
              </div>
            ))}

          {tab === 'credit' &&
            (data.credit ? (
              <CreditPanel
                caseId={c.id}
                staff={staff}
                credit={data.credit}
                latestAsOf={c.irac?.as_of_date ?? new Date().toISOString().slice(0, 10)}
                onRefresh={reload}
              />
            ) : (
              <div className="card p-4 text-[12.5px] text-text3">Credit observations unavailable.</div>
            ))}

          {tab === 'privacy' && (
            <PrivacyAndConsentPanel
              caseId={c.id}
              staff={staff}
              contactData={data.contact}
              prefData={data.preferences}
              consentData={data.consents}
              onRefresh={reload}
            />
          )}

          {tab === 'nudges' && <CaseCommunicationsPanel caseId={c.id} staff={staff} />}

          {tab === 'irac' && (
            <IracFinancialPanel caseRecord={c} staff={staff} history={data.history} onRefresh={reload} />
          )}

          {tab === 'timeline' && (
            <section className="card p-4">
              <h2 className="font-bold">Case timeline</h2>
              <Timeline events={data.timeline} />
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function LiveIntake() {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    id: string;
    created: number;
    repeated: number;
    updated: number;
    rejected: number;
    as_of_date: string;
  } | null>(null);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file || busy) return;
    setBusy(true);
    setError('');
    setResult(null);
    try {
      if (file.size > 1024 * 1024) throw Error('CSV must be no more than 1 MiB');
      setResult(
        await liveRequest('/intake/upload/csv', {
          method: 'POST',
          headers: { 'Content-Type': 'text/csv' },
          body: file,
        }),
      );
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) router.replace('/login');
      else setError(err(e));
    } finally {
      setBusy(false);
    }
  }

  async function report() {
    if (!result) return;
    try {
      const r = await fetch('/api/recoveriq/intake/' + encodeURIComponent(result.id) + '/rejections', {
        cache: 'no-store',
      });
      if (r.status === 401) {
        router.replace('/login');
        return;
      }
      if (!r.ok) throw Error('Unable to download rejection report');
      saveCsv('rejections.csv', await r.text());
    } catch (e) {
      setError(err(e));
    }
  }

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Workspace · Case intake"
        title="Case intake"
        subtitle="Upload overdue accounts into the shared database. Duplicate accounts are detected by the server."
      />
      <form onSubmit={submit} className="card p-5 space-y-4">
        <label className="block font-semibold" htmlFor="csv">
          CSV account file
        </label>
        <input
          id="csv"
          type="file"
          accept=".csv,text/csv"
          required
          onChange={(e) => {
            setFile(e.target.files?.[0] ?? null);
            setResult(null);
            setError('');
          }}
        />
        <p className="text-[12px] text-text3">
          Maximum 200 records, 1 MiB. Required columns: account_no, borrower_ref, product_type, instalments (JSON).
          Generate a synthetic sample using backend/app/example_csv.py.
        </p>
        <button disabled={busy || !file} className="btn btn-primary">
          <Upload size={14} />
          {busy ? 'Processing…' : 'Upload CSV'}
        </button>
        {error && <p role="alert">{error}</p>}
      </form>
      {result && (
        <section className="card mt-4 p-4">
          <h2 className="font-bold">Intake results · {result.as_of_date}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-3">
            {(['created', 'repeated', 'updated', 'rejected'] as const).map((k) => (
              <KpiCard key={k} label={k} value={String(result[k])} />
            ))}
          </div>
          <div className="flex gap-2">
            <button className="btn btn-secondary" onClick={report}>
              <Download size={14} /> Rejection report
            </button>
            <Link href="/cases" className="btn btn-primary">
              View cases
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

function LiveAudit({ staff }: { staff: LiveStaff }) {
  const [offset, setOffset] = useState(0);
  const [verification, setVerification] = useState('');
  const load = useCallback(
    (signal: AbortSignal) => liveRequest<{ items: AuditEvent[] }>(`/audit?limit=100&offset=${offset}`, { signal }),
    [offset],
  );
  const { data, error, loading, reload } = useLoad(load);

  async function verify() {
    setVerification('Checking…');
    try {
      const r = await liveRequest<{ valid: boolean; checked: number; first_invalid_sequence: number | null }>(
        '/audit/verify-chain',
      );
      setVerification(
        r.valid ? `Chain valid: ${r.checked} events checked.` : `Chain failed at sequence ${r.first_invalid_sequence}.`,
      );
    } catch (e) {
      setVerification(err(e));
    }
  }

  return (
    <div className="fade-up">
      <PageHeader
        title="Audit trail"
        eyebrow="Governance · Server events"
        subtitle="Events within your authorized scope."
        actions={
          <>
            <Refresh onClick={reload} />
            {staff.role === 'executive' && (
              <button className="btn btn-primary" onClick={verify}>
                Verify chain
              </button>
            )}
          </>
        }
      />
      {verification && (
        <p role="status" className="card p-3 mb-3">
          {verification}
        </p>
      )}
      <RequestState loading={loading} error={error} reload={reload} />
      {data && (
        <section className="card p-4">
          <Timeline events={data.items} />
          <div className="flex gap-2 mt-3">
            <button
              disabled={offset === 0}
              className="btn btn-secondary"
              onClick={() => setOffset((v) => Math.max(0, v - 100))}
            >
              Previous
            </button>
            <button
              disabled={data.items.length < 100}
              className="btn btn-secondary"
              onClick={() => setOffset((v) => v + 100)}
            >
              Next
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

export const LIVE_ROUTES = [
  '/dashboard',
  '/agent',
  '/cases',
  '/intake',
  '/allocation',
  '/visits',
  '/promises',
  '/payments',
  '/communications',
  '/irac',
  '/compliance',
  '/leaderboard',
  '/models',
  '/config',
  '/simulation',
  '/audit',
];

export function LiveWorkspace({ pathname, staff }: { pathname: string; staff: LiveStaff }) {
  if (pathname.startsWith('/cases/')) {
    return <LiveDetail key={pathname} id={decodeURIComponent(pathname.slice(7))} staff={staff} />;
  }
  if (pathname === '/intake') return <LiveIntake />;
  if (pathname === '/allocation') return <LiveAllocation staff={staff} />;
  if (pathname === '/visits') return <LiveVisits staff={staff} />;
  if (pathname === '/promises') return <LivePromises staff={staff} />;
  if (pathname === '/payments') return <LivePayments staff={staff} />;
  if (pathname === '/communications') return <LiveCommunications staff={staff} />;
  if (pathname === '/compliance') return <LiveComplianceHub staff={staff} />;
  if (pathname === '/leaderboard') return <LiveLeaderboard />;
  if (pathname === '/models') return <LiveModels staff={staff} />;
  if (pathname === '/config') return <LiveConfig staff={staff} />;
  if (pathname === '/simulation') return <LiveSimulation />;
  if (pathname === '/audit') return <LiveAudit staff={staff} />;
  if (pathname === '/irac') {
    return (
      <LiveCases
        key={pathname}
        staff={staff}
        title="IRAC monitor"
        subtitle="Extended RBI classification snapshots, NPA ageing, and provision estimates."
        classificationOnly
      />
    );
  }
  if (pathname === '/agent') {
    return <LiveAgentPwa staff={staff} />;
  }
  return (
    <LiveCases
      key={pathname}
      staff={staff}
      title={pathname === '/dashboard' ? 'Command center' : 'Cases'}
      subtitle="Shared account records ranked by effective risk tier and score, scoped by the backend."
      prioritizeRisk
      showAnalytics={pathname === '/dashboard'}
    />
  );
}
