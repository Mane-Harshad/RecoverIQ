'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeftRight,
  Network,
  Play,
  RefreshCw,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { KpiCard, PageHeader } from '@/components/ui';
import {
  ApiError,
  fetchAllocationOverview,
  rebalanceAllocations,
  reassignCaseAgent,
  runAutoAllocation,
  updateAgentProfile,
  type AgentProfileView,
  type AllocationOverview,
  type LiveStaff,
} from '@/lib/live-api';

const errMsg = (e: unknown) => (e instanceof Error ? e.message : 'Request failed');

export function LiveAllocation({ staff }: { staff: LiveStaff }) {
  const router = useRouter();
  const [data, setData] = useState<AllocationOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [rev, setRev] = useState(0);

  // Auto-allocation options
  const [escDays, setEscDays] = useState('5');
  const [elapsedDays, setElapsedDays] = useState('0');

  // Agent editing state
  const [editingAgent, setEditingAgent] = useState<AgentProfileView | null>(null);
  const [pinText, setPinText] = useState('');
  const [maxCap, setMaxCap] = useState('20');
  const [available, setAvailable] = useState(true);
  const [resRate, setResRate] = useState('5000');

  // Manual reassignment state
  const [reassignCaseId, setReassignCaseId] = useState<string | null>(null);
  const [targetAgent, setTargetAgent] = useState('');
  const [reassignReason, setReassignReason] = useState('');
  const [allowOverCap, setAllowOverCap] = useState(false);

  const reload = useCallback(() => setRev((v) => v + 1), []);

  useEffect(() => {
    const c = new AbortController();
    setLoading(true);
    setError('');
    fetchAllocationOverview(c.signal)
      .then((res) => {
        if (!c.signal.aborted) setData(res);
      })
      .catch((e) => {
        if (c.signal.aborted) return;
        if (e instanceof ApiError && e.status === 401) router.replace('/login');
        else setError(errMsg(e));
      })
      .finally(() => {
        if (!c.signal.aborted) setLoading(false);
      });
    return () => c.abort();
  }, [rev, router]);

  function openAgentEditor(ag: AgentProfileView) {
    setEditingAgent(ag);
    setPinText(ag.pin_codes.join(', '));
    setMaxCap(String(ag.max_open_cases));
    setAvailable(ag.available);
    setResRate(String(ag.resolution_rate_bps));
  }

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
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow={`Workspace · ${staff.role.toUpperCase()} Channel & Allocation`}
        title="Channel decision & allocation"
        subtitle="Route cases by tier and IRAC guardrails, balance agent workload caps, and inspect stored assignment explanations."
        actions={
          <>
            <button className="btn btn-secondary" onClick={reload}>
              <RefreshCw size={14} /> Refresh
            </button>
            <button
              className="btn btn-secondary"
              disabled={busy || !data}
              onClick={() =>
                runAction(async () => {
                  const r = await rebalanceAllocations();
                  setNotice(`Rebalanced ${r.reassigned_count} case(s); skipped ${r.skipped_count}.`);
                  reload();
                })
              }
            >
              <ArrowLeftRight size={14} /> Rebalance leave / overload
            </button>
            <button
              className="btn btn-primary"
              disabled={busy || !data}
              onClick={() =>
                runAction(async () => {
                  const r = await runAutoAllocation({
                    digital_escalation_days: Number(escDays) || 5,
                    digital_days_elapsed: Number(elapsedDays) || 0,
                  });
                  setNotice(
                    `Auto-allocation: assigned ${r.allocated_count}, digital ${r.digital_count}, skipped ${r.skipped_count}, paused/no-action ${r.paused_or_no_action_count}.`,
                  );
                  reload();
                })
              }
            >
              <Play size={14} /> Run auto-allocation
            </button>
          </>
        }
      />

      {notice && (
        <div role="status" className="card p-3 text-[12.5px]">
          {notice}
        </div>
      )}
      {error && (
        <div role="alert" className="card p-3 text-[12.5px] text-red-600 font-semibold">
          {error}
        </div>
      )}
      {loading && (
        <div className="card p-5" role="status">
          Loading allocation overview…
        </div>
      )}

      {data && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <KpiCard
              label="Available agents"
              value={`${data.team_summary.available_agents} / ${data.team_summary.total_agents}`}
              icon={<Users size={14} />}
            />
            <KpiCard
              label="Team workload"
              value={`${data.team_summary.total_open_cases} / ${data.team_summary.total_capacity}`}
              icon={<Network size={14} />}
            />
            <KpiCard
              label="Unassigned field cases"
              value={String(data.team_summary.unassigned_field_cases)}
              tone="gold"
            />
            <KpiCard
              label="Over-capacity agents"
              value={String(data.team_summary.over_capacity_agents)}
              tone="plum"
              icon={<ShieldCheck size={14} />}
            />
          </div>

          {data.team_summary.warnings.length > 0 && (
            <div className="card p-3 space-y-1 text-[12px]">
              {data.team_summary.warnings.map((w, i) => (
                <div key={i} className="flex items-center gap-2 font-semibold">
                  <AlertTriangle size={14} /> {w}
                </div>
              ))}
            </div>
          )}

          <section className="card p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-[14px]">Channel breakdown & Tier 2 escalation rule</h2>
                <div className="flex flex-wrap gap-2 mt-2 text-[12px]">
                  {Object.entries(data.channel_counts).map(([ch, count]) => (
                    <span key={ch} className="rounded-full border border-line bg-surface2 px-3 py-1 font-semibold">
                      {ch}: {count}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-[12px]">
                <label>
                  <span className="text-text3 block mb-1">Tier 2 escalate after (days)</span>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    className="input w-28"
                    value={escDays}
                    onChange={(e) => setEscDays(e.target.value)}
                  />
                </label>
                <label>
                  <span className="text-text3 block mb-1">Simulated digital days elapsed</span>
                  <input
                    type="number"
                    min={0}
                    max={365}
                    className="input w-32"
                    value={elapsedDays}
                    onChange={(e) => setElapsedDays(e.target.value)}
                  />
                </label>
              </div>
            </div>
          </section>

          <section className="card overflow-hidden">
            <div className="border-b border-line p-3 flex items-center justify-between">
              <h2 className="font-bold text-[14px]">Agent capacity & PIN coverage</h2>
              <span className="text-[11px] text-text3">Click Configure to edit cap, PINs, or leave status</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-surface2 text-text3">
                  <tr>
                    <th className="p-3">Agent</th>
                    <th className="p-3">Branch</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 num">Workload</th>
                    <th className="p-3 num">Resolution</th>
                    <th className="p-3">PIN coverage</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.agents.map((ag) => (
                    <tr key={ag.staff_id} className="border-t border-line">
                      <td className="p-3 font-semibold">{ag.username}</td>
                      <td className="p-3">{ag.branch}</td>
                      <td className="p-3">
                        {!ag.available ? (
                          <span className="text-red-600 font-semibold">Unavailable / Leave</span>
                        ) : ag.over_capacity ? (
                          <span className="text-red-600 font-semibold">Over capacity</span>
                        ) : ag.at_capacity ? (
                          <span className="font-semibold">At capacity</span>
                        ) : (
                          <span>Available</span>
                        )}
                      </td>
                      <td className="p-3 num">
                        {ag.open_cases} / {ag.max_open_cases} ({ag.utilization_percent}%)
                      </td>
                      <td className="p-3 num">{(ag.resolution_rate_bps / 100).toFixed(0)}%</td>
                      <td className="p-3 text-[11px]">
                        {ag.pin_codes.length ? ag.pin_codes.join(', ') : 'All branch PINs (generalist)'}
                      </td>
                      <td className="p-3">
                        <button type="button" className="btn btn-secondary" onClick={() => openAgentEditor(ag)}>
                          Configure
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {editingAgent && (
              <form
                className="border-t border-line bg-surface2 p-4 grid gap-3 md:grid-cols-5 text-[12px]"
                onSubmit={(e) => {
                  e.preventDefault();
                  runAction(async () => {
                    const pins = pinText
                      .split(',')
                      .map((p) => p.trim())
                      .filter(Boolean);
                    await updateAgentProfile(editingAgent.staff_id, {
                      pin_codes: pins,
                      eligible_classes: editingAgent.eligible_classes,
                      max_open_cases: Number(maxCap),
                      available,
                      base_lat: editingAgent.base_lat,
                      base_lon: editingAgent.base_lon,
                      resolution_rate_bps: Number(resRate),
                    });
                    setNotice(`Updated profile for ${editingAgent.username}.`);
                    setEditingAgent(null);
                    reload();
                  });
                }}
              >
                <label className="md:col-span-2">
                  <span className="text-text3 block mb-1">
                    PIN codes for {editingAgent.username} (comma-separated 6-digit)
                  </span>
                  <input
                    className="input w-full"
                    placeholder="400053, 400001"
                    value={pinText}
                    onChange={(e) => setPinText(e.target.value)}
                  />
                </label>
                <label>
                  <span className="text-text3 block mb-1">Max open cases</span>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    className="input w-full"
                    value={maxCap}
                    onChange={(e) => setMaxCap(e.target.value)}
                    required
                  />
                </label>
                <label>
                  <span className="text-text3 block mb-1">Resolution rate (bps)</span>
                  <input
                    type="number"
                    min={0}
                    max={10000}
                    className="input w-full"
                    value={resRate}
                    onChange={(e) => setResRate(e.target.value)}
                    required
                  />
                </label>
                <div className="flex flex-col justify-between">
                  <label className="inline-flex items-center gap-2 font-semibold mt-1">
                    <input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)} />
                    Available for allocation
                  </label>
                  <div className="flex gap-2 mt-2">
                    <button disabled={busy} className="btn btn-primary">
                      Save
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={() => setEditingAgent(null)}>
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}
          </section>

          <section className="card overflow-hidden">
            <div className="border-b border-line p-3">
              <h2 className="font-bold text-[14px]">Case routing & allocation explanations ({data.cases.length})</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-surface2 text-text3">
                  <tr>
                    <th className="p-3">Account</th>
                    <th className="p-3">Class / Tier</th>
                    <th className="p-3">PIN</th>
                    <th className="p-3">Channel decision</th>
                    <th className="p-3">Assigned agent</th>
                    <th className="p-3">Stored explanation</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.cases.map((c) => (
                    <tr key={c.case_id} className="border-t border-line">
                      <td className="p-3">
                        <Link className="font-semibold text-royal" href={'/cases/' + encodeURIComponent(c.case_id)}>
                          {c.account_no}
                        </Link>
                        <div className="text-[10.5px] text-text3">{c.branch}</div>
                      </td>
                      <td className="p-3 whitespace-nowrap">
                        <b>{c.current_class ?? '—'}</b> · {c.effective_tier ? `T${c.effective_tier}` : '—'}
                      </td>
                      <td className="p-3 num">{c.pin_code ?? '—'}</td>
                      <td className="p-3">
                        <div className="font-semibold">{c.channel}</div>
                        <div className="text-[11px] text-text3">{c.channel_reason}</div>
                      </td>
                      <td className="p-3">{c.assigned_agent_id ?? 'Unassigned'}</td>
                      <td className="p-3 text-[11px]">
                        {c.allocation_reason ? (
                          <>
                            <span className="font-semibold uppercase mr-1">[{c.allocation_mode}]</span>
                            {c.allocation_reason}
                          </>
                        ) : (
                          <span className="text-text3">—</span>
                        )}
                      </td>
                      <td className="p-3">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => {
                            const branchAgents = data.agents.filter((a) => a.branch === c.branch);
                            setReassignCaseId(c.case_id);
                            setTargetAgent(branchAgents[0]?.staff_id ?? '');
                            setReassignReason('');
                            setAllowOverCap(false);
                          }}
                        >
                          Reassign
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {reassignCaseId && (
              <form
                className="border-t border-line bg-surface2 p-4 grid gap-3 md:grid-cols-4 text-[12px]"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!targetAgent) return;
                  runAction(async () => {
                    const res = await reassignCaseAgent(reassignCaseId, {
                      agent_id: targetAgent,
                      reason: reassignReason.trim(),
                      allow_over_capacity: allowOverCap,
                    });
                    setNotice(`Reassigned case to ${res.assigned_agent_id}: ${res.reason}`);
                    setReassignCaseId(null);
                    reload();
                  });
                }}
              >
                <label>
                  <span className="text-text3 block mb-1">Target branch agent</span>
                  <select className="select w-full" value={targetAgent} onChange={(e) => setTargetAgent(e.target.value)}>
                    {data.agents
                      .filter((a) => a.branch === data.cases.find((x) => x.case_id === reassignCaseId)?.branch)
                      .map((a) => (
                        <option key={a.staff_id} value={a.staff_id}>
                          {a.username} ({a.open_cases}/{a.max_open_cases}) {!a.available ? '· Leave' : ''}
                        </option>
                      ))}
                  </select>
                </label>
                <label className="md:col-span-2">
                  <span className="text-text3 block mb-1">Reassignment reason (required)</span>
                  <input
                    className="input w-full"
                    required
                    maxLength={500}
                    placeholder="Reason for manual reassignment"
                    value={reassignReason}
                    onChange={(e) => setReassignReason(e.target.value)}
                  />
                </label>
                <div className="flex flex-col justify-between">
                  <label className="inline-flex items-center gap-1.5 mt-1">
                    <input
                      type="checkbox"
                      checked={allowOverCap}
                      onChange={(e) => setAllowOverCap(e.target.checked)}
                    />
                    Allow over capacity
                  </label>
                  <div className="flex gap-2 mt-2">
                    <button disabled={busy || !reassignReason.trim()} className="btn btn-primary">
                      Confirm
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={() => setReassignCaseId(null)}>
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}
          </section>
        </>
      )}
    </div>
  );
}
