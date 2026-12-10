"use client";

import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Download,
  Filter,
  Play,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "@/components/providers";
import {
  CardHeader,
  InfoNote,
  KpiCard,
  Modal,
  PageHeader,
  ProgressBar,
  cn,
} from "@/components/ui";
import { BarChart } from "@/components/charts";
import { configTree, approvals } from "@/lib/fixtures";

export default function ConfigPage() {
  const { role, toast } = useApp();
  const canPropose = role === "l1";
  const canApprove = role === "exec";
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All groups");
  const [editKey, setEditKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [runCount, setRunCount] = useState(0);

  const groups = ["All groups", ...Array.from(new Set(configTree.map((g) => g.group)))];

  const items = useMemo(() => {
    let list = configTree.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group })));
    if (group !== "All groups") list = list.filter((i) => i.group === group);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((i) => i.key.toLowerCase().includes(q) || i.label.toLowerCase().includes(q) || i.value.toLowerCase().includes(q));
    return list;
  }, [query, group]);

  const changed = items.filter((i) => i.version === "v-draft").length;

  const pendingApproval = approvals.length;
  const green = items.filter((i) => i.scope === "Lender").length;
  const region = items.filter((i) => i.scope === "Region").length;
  const portfolio = items.filter((i) => i.scope === "Portfolio").length;

  const handleChange = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditValue(e.target.value);
    setEditKey(key);
  };

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Administration · Config"
        title="Configuration tree"
        subtitle="Maker proposes, checker approves. Every change is versioned, audited and revertible."
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Configuration snapshot exported · role masked")}>
              <Download size={13} /> Export snapshot
            </button>
            {canApprove && (
              <button className="btn btn-primary" onClick={() => setRunCount((c) => c + 1)}>
                <Play size={13} /> Publish pending
              </button>
            )}
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <ShieldCheck size={12} className="text-emerald" />
          <span className="font-semibold text-text1">{changed} draft change{changed === 1 ? "" : "s"} awaiting approval</span>
          <span className="text-text3">{pendingApproval} maker-checker request{pendingApproval === 1 ? "" : "s"} open</span>
          <span className="ml-auto tag bg-ice text-royal">v{largestVersion()}</span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard label="Config keys" value={String(items.length)} delta={`${changed} draft`} note="across groups" tone="royal" icon={<SlidersHorizontal size={13} />} />
        <KpiCard label="Lender scope" value={String(green)} delta="board-approved" note="contact, classification" tone="emerald" icon={<Users size={13} />} />
        <KpiCard label="Region scope" value={String(region)} delta="regional office" note="geofence, caps" tone="plum" icon={<Users size={13} />} />
        <KpiCard label="Portfolio scope" value={String(portfolio)} delta="lender level" note="scoring, tiers" tone="royal" icon={<ShieldCheck size={13} />} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card overflow-hidden xl:col-span-8">
          <div className="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2.5">
            <div className="relative min-w-[150px] flex-1">
              <Filter size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text3" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search key, label or value" className="input h-8 pl-9 text-[11.5px]" />
            </div>
            <select className="select h-8 w-auto text-[11px]" value={group} onChange={(e) => setGroup(e.target.value)}>
              {groups.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
            <span className="tag bg-surface2 text-text3">{items.length} keys</span>
            {editKey && (
              <div className="flex items-center gap-1">
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="input h-8 text-[11px] w-[120px]"
                />
                <button className="btn btn-quiet btn-sm" onClick={() => toast(`Key ${editKey} proposed · ${editValue}`)}>
                  Propose
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => setEditKey(null)}>
                  <XCircle size={10} />
                </button>
              </div>
            )}
          </div>

          <div className="table-wrap max-h-[560px] overflow-auto scroll-thin">
            <table className="data">
              <thead>
                <tr>
                  <th>Group</th>
                  <th>Key</th>
                  <th>Label</th>
                  <th>Value</th>
                  <th>Scope</th>
                  <th>Version</th>
                  <th>Effective</th>
                  <th>State</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((i) => {
                  const draft = i.version === "v-draft";
                  return (
                    <tr key={`${i.group}-${i.key}`}>
                      <td className="text-[10px] text-text3">{i.group}</td>
                      <td className="mono text-[10px] font-medium text-text1">{i.key}</td>
                      <td className="max-w-[220px] text-[10.5px] text-text2">{i.label}</td>
                      <td className="max-w-[160px] text-[10px] text-text1">{i.value}</td>
                      <td>
                        <span className="tag bg-surface2 text-text2">{i.scope}</span>
                      </td>
                      <td className="mono text-[9px]">{i.version}</td>
                      <td className="text-[10px] text-text3">{i.effective}</td>
                      <td>
                        <span className={cn("chip", draft ? "bg-gold-bg text-[#7a5c0e]" : "bg-emerald-bg text-emerald")}>
                          {draft ? (
                            <>
                              <Clock3 size={8} /> <span>Draft</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle2 size={8} /> <span>Approved</span>
                            </>
                          )}
                        </span>
                      </td>
                      <td>
                        {draft ? (
                          canApprove ? (
                            <button className="text-[10px] font-semibold text-royal" onClick={() => toast(`Approved ${i.key} · ${i.value}`)}>
                              Approve
                            </button>
                          ) : (
                            <span className="text-[9.5px] text-text3">Awaiting exec</span>
                          )
                        ) : canPropose ? (
                          <button className="text-[10px] font-semibold text-plum" onClick={() => setEditKey(i.key)}>
                            Propose edit
                          </button>
                        ) : (
                          <span className="text-[9.5px] text-text3">Locked (L1 proposes)</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line px-3 py-2 text-[9.5px] text-text3">
            <AlertTriangle size={10} className="text-gold" />
            Maker-checker: a l1 or l2 proposes, an exec or l2 in another scope approves. Self-approval is not possible.
          </div>
        </section>

        <aside className="space-y-3 xl:col-span-4">
          <section className="card p-4">
            <CardHeader title="Pending approvals" subtitle="Maker-checker queue" action={<span className="tag bg-gold-bg text-[#7a5c0e]">{pendingApproval}</span>} />
            <div className="mt-2 space-y-2">
              {approvals.slice(0, 6).map((a) => (
                <div key={a.id} className="rounded-lg border border-line px-2.5 py-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-semibold text-text1">{a.title}</div>
                      <div className="mono text-[9px] text-text3">{a.id}</div>
                      <div className="mt-0.5 text-[9px] leading-snug text-text2">{a.reason}</div>
                    </div>
                    <div className="text-right text-[9px]">
                      <span className="block text-text1">{a.submitted}</span>
                      <span className="tag bg-surface2 text-text3">{a.impact.split("·")[0]}</span>
                    </div>
                  </div>
                </div>
              ))}
              <button className="btn btn-secondary btn-sm mt-2 w-full" onClick={() => toast("Opening approval detail · CFG-1042")}>
                <ArrowRight size={11} /> View all approvals
              </button>
            </div>
          </section>

          <section className="card p-4">
            <CardHeader title="Scope governance" subtitle="Who can change what" />
            <div className="mt-2 space-y-1.5">
              {[
                ["Lender", "Contact window, caps, provision rates, bureau stale days", "Board + model risk"],
                ["Region", "Visit geofence, branch hours, contact days", "Regional head"],
                ["Portfolio", "Scoring weights, tier bands, allocation rules", "Executive"],
              ].map(([scope, desc, who]) => (
                <div key={scope} className="rounded-lg border border-line px-2.5 py-2">
                  <div className="text-[10.5px] font-semibold text-text1">{scope}</div>
                  <div className="text-[9px] text-text3">{desc}</div>
                  <div className="mt-0.5 mono text-[8.5px] text-text3">{who}</div>
                </div>
              ))}
            </div>
          </section>

          <InfoNote tone="plum">
            <b className="text-text1">No hidden edits.</b> A proposed value shows the before and after side by side, and the approver
            sees who proposed it and why before accepting.
          </InfoNote>

          <section className="card p-4">
            <CardHeader title="Publish" subtitle="Apply all approved changes at once" />
            <div className="mt-3 flex items-center gap-2">
              <ProgressBar value={runCount > 0 ? 100 : 0} tone="var(--emerald-600)" height={5} label={runCount > 0 ? "Published" : "Nothing pending"} />
            </div>
            <button className="btn btn-primary btn-sm mt-3 w-full" disabled={!canApprove} onClick={() => setRunCount((c) => c + 1)}>
              <RefreshCw size={11} className={runCount > 0 ? "animate-spin" : ""} /> {canApprove ? "Publish now" : "Executive sign-off required"}
            </button>
            <div className="mt-1 text-[9px] text-text3">
              Publishing writes a snapshot per case and an audit entry with the new rule version.
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function largestVersion(): string {
  const nums = configTree
    .flatMap((g) => g.items)
    .map((i) => Number(i.version.replace("v", "")))
    .filter((n) => !Number.isNaN(n));
  return `v${Math.max(0, ...nums)}`;
}
