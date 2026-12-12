'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Ban, CheckCircle2, ExternalLink, MessageSquare, RefreshCw, Send, ShieldAlert } from 'lucide-react';
import { KpiCard, PageHeader } from '@/components/ui';
import {
  ApiError,
  fetchAllCases,
  fetchCaseCommunications,
  fetchCommunications,
  sendCaseNudge,
  trackCommunication,
  type CommunicationBudget,
  type CommunicationLogItem,
  type LiveCase,
  type LiveStaff,
} from '@/lib/live-api';

const errMsg = (e: unknown) => (e instanceof Error ? e.message : 'Request failed');

export function LiveCommunications({ staff }: { staff: LiveStaff }) {
  const router = useRouter();
  const [logs, setLogs] = useState<CommunicationLogItem[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [cases, setCases] = useState<LiveCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rev, setRev] = useState(0);

  // Compliance Gate tester / nudge sender
  const [selectedCase, setSelectedCase] = useState('');
  const [channel, setChannel] = useState<'whatsapp' | 'sms' | 'email'>('whatsapp');
  const [stage, setStage] = useState('');
  const [language, setLanguage] = useState('');
  const [simTime, setSimTime] = useState('');
  const [busy, setBusy] = useState(false);
  const [sendBanner, setSendBanner] = useState<{ ok: boolean; text: string; linkPath?: string } | null>(null);

  const reload = useCallback(() => setRev((v) => v + 1), []);

  useEffect(() => {
    const c = new AbortController();
    setLoading(true);
    setError('');
    Promise.all([fetchCommunications(100, c.signal), fetchAllCases(c.signal)])
      .then(([commRes, caseList]) => {
        if (c.signal.aborted) return;
        setLogs(commRes.items);
        setCounts(commRes.counts);
        setCases(caseList);
        if (!selectedCase && caseList.length) setSelectedCase(caseList[0].id);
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
  }, [rev, router, selectedCase]);

  async function onSend(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedCase || busy) return;
    setBusy(true);
    setSendBanner(null);
    try {
      const res = await sendCaseNudge(selectedCase, {
        channel,
        ...(stage ? { template_stage: stage } : {}),
        ...(language ? { language } : {}),
        ...(simTime.trim() ? { simulated_ist_time: simTime.trim() } : {}),
      });
      setSendBanner({
        ok: true,
        text: `Sent via ${res.log.channel} (${res.log.template_stage}, ${res.log.language}). Daily budget: ${res.budget?.used_today}/${res.budget?.daily_cap}.`,
        linkPath: res.borrower_link_path,
      });
      reload();
    } catch (ex) {
      setSendBanner({ ok: false, text: errMsg(ex) });
      reload();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow={`Workspace · ${staff.role.toUpperCase()} Compliance Gate`}
        title="Digital nudges & compliance gate"
        subtitle="Every outbound nudge passes quiet hours (08:00–19:00 IST), shared daily/monthly contact caps, consent, preferences, and dispute holds."
        actions={
          <button className="btn btn-secondary" onClick={reload}>
            <RefreshCw size={14} /> Refresh
          </button>
        }
      />

      {error && (
        <div role="alert" className="card p-3 text-[12.5px] text-red-600 font-semibold">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard label="Sent" value={String(counts.sent ?? 0)} icon={<MessageSquare size={14} />} />
        <KpiCard
          label="Delivered / Engaged"
          value={String((counts.delivered ?? 0) + (counts.opened ?? 0) + (counts.clicked ?? 0) + (counts.paid ?? 0))}
          icon={<CheckCircle2 size={14} />}
        />
        <KpiCard label="Blocked by gate" value={String(counts.blocked ?? 0)} tone="plum" icon={<Ban size={14} />} />
        <KpiCard label="Cases in scope" value={String(cases.length)} />
      </div>

      <section className="card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-[14px]">Send digital nudge (Compliance Gate check)</h2>
          <div className="flex gap-2 text-[11px]">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSimTime('2026-12-12T11:00:00+05:30')}
            >
              Use 11:00 IST (allowed)
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSimTime('2026-12-12T22:00:00+05:30')}
            >
              Use 22:00 IST (quiet-hours test)
            </button>
          </div>
        </div>

        <form onSubmit={onSend} className="grid gap-2 md:grid-cols-6 text-[12px]">
          <label className="md:col-span-2">
            <span className="text-text3 block mb-1">Target case</span>
            <select className="select w-full" value={selectedCase} onChange={(e) => setSelectedCase(e.target.value)} required>
              {cases.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.account_no} · {c.irac?.current_class ?? 'No class'} ({c.status})
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="text-text3 block mb-1">Channel</span>
            <select className="select w-full" value={channel} onChange={(e) => setChannel(e.target.value as typeof channel)}>
              <option value="whatsapp">WhatsApp</option>
              <option value="sms">SMS</option>
              <option value="email">Email</option>
            </select>
          </label>
          <label>
            <span className="text-text3 block mb-1">Stage</span>
            <select className="select w-full" value={stage} onChange={(e) => setStage(e.target.value)}>
              <option value="">Auto from IRAC</option>
              <option value="pre_due">Pre-due</option>
              <option value="friendly_reminder">Friendly reminder</option>
              <option value="formal_reminder">Formal reminder</option>
              <option value="final_notice">Final notice</option>
            </select>
          </label>
          <label>
            <span className="text-text3 block mb-1">Language</span>
            <select className="select w-full" value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="">From preference</option>
              {['English', 'Hindi', 'Marathi', 'Kannada', 'Telugu'].map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="text-text3 block mb-1">Sim IST time (optional)</span>
            <input
              className="input w-full"
              placeholder="2026-12-12T11:00:00+05:30"
              value={simTime}
              onChange={(e) => setSimTime(e.target.value)}
            />
          </label>
          <div className="md:col-span-6 flex items-center gap-3 pt-1">
            <button disabled={busy || !selectedCase} className="btn btn-primary">
              <Send size={14} /> {busy ? 'Checking gate…' : 'Send via Compliance Gate'}
            </button>
            <span className="text-[11px] text-text3">
              Note: Active channel consent must be recorded on the case (Contact & Consents tab) before sending.
            </span>
          </div>
        </form>

        {sendBanner && (
          <div
            role={sendBanner.ok ? 'status' : 'alert'}
            className="rounded-lg border border-line bg-surface2 p-3 text-[12.5px] space-y-1.5"
          >
            <div className={sendBanner.ok ? 'font-semibold' : 'text-red-600 font-semibold'}>{sendBanner.text}</div>
            {sendBanner.linkPath && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11.5px] text-text3">One-time borrower portal link:</span>
                <Link href={sendBanner.linkPath} target="_blank" className="font-semibold text-royal inline-flex items-center gap-1">
                  Open Borrower Portal <ExternalLink size={12} />
                </Link>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="card overflow-hidden">
        <div className="border-b border-line p-3 flex items-center justify-between">
          <h2 className="font-bold text-[14px]">Communication & Compliance Gate log ({logs.length})</h2>
          {loading && <span className="text-[11px] text-text3">Loading…</span>}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-surface2 text-text3">
              <tr>
                <th className="p-3">Time (IST)</th>
                <th className="p-3">Case</th>
                <th className="p-3">Channel / Stage</th>
                <th className="p-3">Status</th>
                <th className="p-3">Preview / Block reason</th>
                <th className="p-3">Sandbox track</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-t border-line">
                  <td className="p-3 whitespace-nowrap text-[11px]">{log.attempted_at_ist.slice(0, 19).replace('T', ' ')}</td>
                  <td className="p-3">
                    <Link href={'/cases/' + encodeURIComponent(log.case_id)} className="font-semibold text-royal">
                      {log.case_id.slice(0, 10)}…
                    </Link>
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <b className="uppercase">{log.channel}</b> · {log.template_stage} ({log.language})
                  </td>
                  <td className="p-3">
                    {log.status === 'blocked' ? (
                      <span className="text-red-600 font-semibold inline-flex items-center gap-1">
                        <ShieldAlert size={12} /> blocked
                      </span>
                    ) : (
                      <span className="font-semibold">{log.status}</span>
                    )}
                  </td>
                  <td className="p-3 text-[11.5px] max-w-md">{log.block_reason ?? log.message_preview}</td>
                  <td className="p-3 whitespace-nowrap">
                    {log.status !== 'blocked' ? (
                      <div className="flex gap-1">
                        {(['delivered', 'opened', 'clicked'] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            className="btn btn-secondary"
                            onClick={async () => {
                              await trackCommunication(log.id, st);
                              reload();
                            }}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span className="text-[11px] text-text3">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!logs.length && !loading && (
            <p className="p-6 text-center text-text3">No communication attempts recorded yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export function CaseCommunicationsPanel({ caseId, staff }: { caseId: string; staff: LiveStaff }) {
  const isManager = staff.role === 'l1' || staff.role === 'l2';
  const [items, setItems] = useState<CommunicationLogItem[]>([]);
  const [budget, setBudget] = useState<CommunicationBudget | null>(null);
  const [channel, setChannel] = useState<'whatsapp' | 'sms' | 'email'>('whatsapp');
  const [simTime, setSimTime] = useState('');
  const [busy, setBusy] = useState(false);
  const [banner, setBanner] = useState<{ ok: boolean; text: string; linkPath?: string } | null>(null);
  const [rev, setRev] = useState(0);

  useEffect(() => {
    const c = new AbortController();
    fetchCaseCommunications(caseId, c.signal)
      .then((res) => {
        if (!c.signal.aborted) {
          setItems(res.items);
          setBudget(res.budget);
        }
      })
      .catch(() => {});
    return () => c.abort();
  }, [caseId, rev]);

  return (
    <div className="space-y-4">
      {budget && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <KpiCard label="Shared daily budget" value={`${budget.used_today} / ${budget.daily_cap}`} />
          <KpiCard label="Shared monthly budget" value={`${budget.used_month} / ${budget.monthly_cap}`} />
          <KpiCard label="Sent on case" value={String(items.filter((i) => i.status !== 'blocked').length)} />
          <KpiCard label="Blocked attempts" value={String(items.filter((i) => i.status === 'blocked').length)} tone="plum" />
        </div>
      )}

      {isManager && (
        <section className="card p-4 space-y-3">
          <h3 className="font-bold text-[14px]">Send case nudge via Compliance Gate</h3>
          <form
            className="flex flex-wrap items-end gap-2 text-[12px]"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setBanner(null);
              try {
                const res = await sendCaseNudge(caseId, {
                  channel,
                  ...(simTime.trim() ? { simulated_ist_time: simTime.trim() } : {}),
                });
                setBanner({ ok: true, text: `Sent ${res.log.channel} nudge.`, linkPath: res.borrower_link_path });
                setRev((v) => v + 1);
              } catch (ex) {
                setBanner({ ok: false, text: errMsg(ex) });
                setRev((v) => v + 1);
              } finally {
                setBusy(false);
              }
            }}
          >
            <label>
              <span className="text-text3 block mb-1">Channel</span>
              <select className="select" value={channel} onChange={(e) => setChannel(e.target.value as typeof channel)}>
                <option value="whatsapp">WhatsApp</option>
                <option value="sms">SMS</option>
                <option value="email">Email</option>
              </select>
            </label>
            <label className="min-w-[230px]">
              <span className="text-text3 block mb-1">Simulated IST time (optional)</span>
              <input
                className="input w-full"
                placeholder="2026-12-12T11:00:00+05:30"
                value={simTime}
                onChange={(e) => setSimTime(e.target.value)}
              />
            </label>
            <button disabled={busy} className="btn btn-primary">
              <Send size={14} /> Send nudge
            </button>
          </form>
          {banner && (
            <div role={banner.ok ? 'status' : 'alert'} className="rounded bg-surface2 p-2.5 text-[12px]">
              <span className={banner.ok ? 'font-semibold' : 'text-red-600 font-semibold'}>{banner.text}</span>
              {banner.linkPath && (
                <Link href={banner.linkPath} target="_blank" className="ml-2 text-royal font-semibold underline">
                  Open Borrower Link
                </Link>
              )}
            </div>
          )}
        </section>
      )}

      <section className="card p-4">
        <h3 className="font-bold mb-2">Case communication history</h3>
        {items.length ? (
          <div className="divide-y divide-line text-[12px]">
            {items.map((item) => (
              <div key={item.id} className="py-2.5">
                <div className="font-semibold">
                  <span className="uppercase">{item.channel}</span> · {item.template_stage} ·{' '}
                  <span className={item.status === 'blocked' ? 'text-red-600' : ''}>{item.status}</span>
                </div>
                <div className="text-[11px] text-text3">{item.attempted_at_ist} · {item.language}</div>
                <div className="text-[12px] mt-1">{item.block_reason ?? item.message_preview}</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[12px] text-text3">No communication attempts recorded on this case.</p>
        )}
      </section>
    </div>
  );
}
