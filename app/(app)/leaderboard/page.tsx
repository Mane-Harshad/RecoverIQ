"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  Crown,
  Download,
  Medal,
  Search,
  ShieldCheck,
  Star,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "@/components/providers";
import {
  Avatar,
  CardHeader,
  KpiCard,
  PageHeader,
  TierChip,
  cn,
} from "@/components/ui";
import { BarChart, Radar } from "@/components/charts";
import { leaderboard, managers } from "@/lib/fixtures";
import { inrShort } from "@/lib/format";

type Sort = "composite" | "recovery" | "conduct" | "promises";

const BADGES: Record<string, { label: string; tone: string; icon: typeof Award }> = {
  AG01: { label: "Recovery lead", tone: "var(--gold-500)", icon: Crown },
  AG02: { label: "Zero complaints", tone: "var(--emerald-600)", icon: ShieldCheck },
  AG03: { label: "Promise keeper", tone: "var(--plum-600)", icon: BadgeCheck },
  AG04: { label: "Visit quality", tone: "var(--royal-600)", icon: Medal },
};

const RADAR = [
  { label: "Recovery", value: 86 },
  { label: "Conduct", value: 94 },
  { label: "Visits", value: 78 },
  { label: "Promises", value: 82 },
  { label: "Coverage", value: 71 },
  { label: "Quality", value: 88 },
];

export default function LeaderboardPage() {
  const { role, toast } = useApp();
  const [sort, setSort] = useState<Sort>("composite");
  const [query, setQuery] = useState("");
  const [branch, setBranch] = useState("All branches");

  const branches = ["All branches", ...Array.from(new Set(leaderboard.map((r) => r.agent.branch)))];

  if (role === "agent") {
    return (
      <div className="fade-up">
        <PageHeader
          eyebrow="Access Control · Field Agent"
          title="Team leaderboard is restricted"
          subtitle="Field agents only see their own assigned cases and minimal action details under least-privilege rules."
        />
        <section className="card max-w-2xl p-6">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ice text-royal">
              <ShieldCheck size={18} />
            </span>
            <div>
              <h2 className="text-[14px] font-bold text-text1">Restricted to Managers & Executives</h2>
              <p className="mt-1 text-[11.5px] leading-relaxed text-text2">
                Other agents’ names, recovery figures, complaint counts, branch standings, and manager rosters are hidden from field
                agent accounts. Return to your Field Worklist to work your assigned cases.
              </p>
              <Link href="/agent" className="btn btn-primary mt-4 inline-flex">
                <ArrowLeft size={13} /> Back to Field Worklist
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const rows = useMemo(() => {
    let list = [...leaderboard];
    if (branch !== "All branches") list = list.filter((r) => r.agent.branch === branch);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((r) => r.agent.name.toLowerCase().includes(q) || r.agent.id.toLowerCase().includes(q) || r.agent.city.toLowerCase().includes(q));
    list.sort((a, b) => {
      if (sort === "recovery") return b.agent.recovery - a.agent.recovery;
      if (sort === "conduct") return b.agent.conduct - a.agent.conduct;
      if (sort === "promises") return b.agent.promisesKept - a.agent.promisesKept;
      return b.composite - a.composite;
    });
    return list;
  }, [sort, query, branch]);

  const top = leaderboard[0];
  const avgConduct = Math.round(leaderboard.reduce((s, r) => s + r.agent.conduct, 0) / leaderboard.length);
  const zeroComplaints = leaderboard.filter((r) => r.agent.complaints === 0).length;

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Field · Leaderboard"
        title="Recognition, not a race for pressure"
        subtitle="Composite ranking weights verified visits, promises kept, conduct and zero complaints. Recovery alone never wins."
        actions={
          <button className="btn btn-secondary" onClick={() => toast("Leaderboard exported · role masking applied")}>
            <Download size={13} /> Export
          </button>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <ShieldCheck size={12} className="text-emerald" />
          <span className="font-semibold text-text1">Conduct carries 20% of the score</span>
          <span className="text-text3">A complaint deducts more than an extra visit adds.</span>
          <span className="ml-auto tag bg-ice text-royal">Period · December 2026</span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard label="Agents ranked" value={String(leaderboard.length)} delta="12 active" note="across 5 cities" tone="royal" icon={<Users size={13} />} />
        <KpiCard label="Top composite" value={String(top.composite)} delta={top.agent.name.split(" ")[0]} note="verified visits + conduct" tone="gold" icon={<Trophy size={13} />} />
        <KpiCard label="Average conduct" value={String(avgConduct)} delta="+2 pts" note="no complaints counted" tone="emerald" icon={<ShieldCheck size={13} />} />
        <KpiCard label="Zero complaints" value={String(zeroComplaints)} delta={`of ${leaderboard.length}`} note="clean month so far" tone="plum" icon={<BadgeCheck size={13} />} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12 xl:items-start">
        <div className="space-y-3 xl:col-span-8">
          <section className="card overflow-hidden">
            <div className="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2.5">
              <div className="relative min-w-[170px] flex-1">
                <Search size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text3" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search agent, id or city" className="input h-8 pl-9 text-[11.5px]" />
              </div>
            <select className="select h-8 w-auto text-[11px]" value={branch} onChange={(e) => setBranch(e.target.value)}>
              {branches.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <div className="seg">
              {(
                [
                  ["composite", "Composite"],
                  ["recovery", "Recovery"],
                  ["conduct", "Conduct"],
                  ["promises", "Promises"],
                ] as Array<[Sort, string]>
              ).map(([id, label]) => (
                <button key={id} data-on={sort === id} onClick={() => setSort(id)}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap max-h-[560px] overflow-auto scroll-thin">
            <table className="data">
              <thead>
                <tr>
                  <th className="w-10">#</th>
                  <th>Agent</th>
                  <th>Branch</th>
                  <th className="text-right">Composite</th>
                  <th className="text-right">Recovery</th>
                  <th className="text-right">Visits</th>
                  <th className="text-right">Promises</th>
                  <th className="text-right">Conduct</th>
                  <th>Recognition</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => {
                  const a = row.agent;
                  const badge = BADGES[a.id];
                  const Icon = badge?.icon;
                  return (
                    <tr key={a.id}>
                      <td>
                        <span
                          className={cn(
                            "grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold",
                            i === 0 ? "text-white" : i < 3 ? "bg-ice text-royal" : "bg-surface2 text-text3"
                          )}
                          style={i === 0 ? { background: "var(--gold-500)" } : undefined}
                        >
                          {i + 1}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <Avatar initials={a.initials} size={28} />
                          <div>
                            <div className="text-[11px] font-semibold text-text1">{a.name}</div>
                            <div className="mono text-[9px] text-text3">{a.id} · {a.city}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-[10.5px] text-text2">{a.branch}</td>
                      <td className="num text-right text-[12px] font-bold text-text1">{row.composite}</td>
                      <td className="num text-right text-[10.5px] text-emerald">{inrShort(a.recovery)}</td>
                      <td className="num text-right text-[10.5px]">{a.verifiedVisits}</td>
                      <td className="num text-right text-[10.5px]">{a.promisesKept}</td>
                      <td className="text-right">
                        <span className={cn("num text-[10.5px] font-semibold", a.conduct >= 90 ? "text-emerald" : a.conduct >= 75 ? "text-text1" : "text-crimson")}>
                          {a.conduct}
                        </span>
                      </td>
                      <td>
                        {badge && Icon ? (
                          <span className="tag" style={{ background: `color-mix(in srgb, ${badge.tone} 14%, transparent)`, color: badge.tone }}>
                            <Icon size={9} /> {badge.label}
                          </span>
                        ) : (
                          <span className="text-[9px] text-text3">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-line px-3 py-2 text-[9.5px] text-text3">
              <Star size={10} className="text-gold" />
              Recognition is paired with text, never colour alone. Conduct and complaints are visible to every manager.
              <span className="ml-auto">Ranking is recalculated nightly.</span>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <section className="card p-4">
              <CardHeader title="Score build-up" subtitle="How the composite is formed" />
              <div className="mt-2 space-y-2">
                {[
                  ["Verified visits", 30, "var(--chart-1)"],
                  ["Promises kept", 28, "var(--chart-2)"],
                  ["Conduct and complaints", 22, "var(--chart-3)"],
                  ["Coverage and quality", 20, "var(--chart-4)"],
                ].map(([label, value, color]) => (
                  <div key={String(label)}>
                    <div className="mb-1 flex justify-between text-[10px]">
                      <span className="text-text2">{label}</span>
                      <span className="num font-semibold text-text1">{value}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface2">
                      <div className="h-full rounded-full" style={{ width: `${value}%`, background: String(color) }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-lg bg-gold-bg px-2.5 py-2 text-[9.5px] leading-relaxed text-text2">
                <b className="text-text1">Recovery is not the whole score.</b> An agent cannot climb by collecting more if conduct or
                complaints slip.
              </div>
            </section>

            <section className="card p-4">
              <CardHeader title="Branch standings" subtitle="Average composite" />
              <div className="mt-2">
                <BarChart
                  horizontal
                  data={Array.from(new Set(leaderboard.map((r) => r.agent.branch))).map((b, i) => {
                    const group = leaderboard.filter((r) => r.agent.branch === b);
                    return {
                      label: b,
                      value: Math.round(group.reduce((s, r) => s + r.composite, 0) / group.length),
                      color: ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"][i % 5],
                    };
                  })}
                  format={(v) => String(v)}
                />
              </div>
            </section>
          </div>
        </div>

        <aside className="space-y-3 xl:col-span-4">
          <section className="card p-4">
            <CardHeader title="Top performer" subtitle="December 2026" action={<span className="tag bg-gold-bg text-[#7a5c0e]"><Crown size={9} /> Lead</span>} />
            <div className="mt-3 flex items-center gap-3">
              <Avatar initials={top.agent.initials} size={46} />
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-bold text-text1">{top.agent.name}</div>
                <div className="text-[10px] text-text3">{top.agent.branch} · {top.agent.city}</div>
                <div className="mt-1 flex gap-1">
                  <TierChip tier={1} showLabel={false} />
                  <span className="tag bg-emerald-bg text-emerald">0 complaints</span>
                </div>
              </div>
              <div className="text-right">
                <div className="num text-[22px] font-bold text-text1">{top.composite}</div>
                <div className="text-[8.5px] text-text3">composite</div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                ["Verified visits", String(top.agent.verifiedVisits)],
                ["Promises kept", String(top.agent.promisesKept)],
                ["Recovery", inrShort(top.agent.recovery)],
                ["Conduct", String(top.agent.conduct)],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-surface2 px-2.5 py-2">
                  <div className="text-[8.5px] uppercase tracking-wide text-text3">{k}</div>
                  <div className="num text-[13px] font-semibold text-text1">{v}</div>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <Radar axes={RADAR.map((r) => r.label)} values={RADAR.map((r) => r.value)} size={210} />
            </div>
          </section>

          <section className="card p-4">
            <CardHeader title="Managers" subtitle="Accountable for conduct in their scope" />
            <div className="mt-2 space-y-1.5">
              {managers.map((m) => (
                <div key={m.id} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-1.5">
                  <div>
                    <div className="text-[10.5px] font-semibold text-text1">{m.name}</div>
                    <div className="text-[9px] text-text3">{m.scope}</div>
                  </div>
                  <span className="tag bg-surface2 text-text3">{m.role.toUpperCase()}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
        {[
          { title: "Conduct first", body: "A complaint deducts 9 points from the composite. Two complaints in a month pause new allocations.", icon: ShieldCheck, tone: "var(--emerald-600)" },
          { title: "Verified evidence", body: "Only visits inside the geofence with a complete evidence pack count as verified.", icon: BadgeCheck, tone: "var(--royal-600)" },
          { title: "No pressure targets", body: "Recovery is weighted, never the sole measure. Hardship cases are excluded from rankings.", icon: TrendingUp, tone: "var(--plum-600)" },
        ].map((c) => {
          const Icon = c.icon;
          return (
            <section key={c.title} className="card p-4">
              <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: `color-mix(in srgb, ${c.tone} 12%, transparent)`, color: c.tone }}>
                <Icon size={15} />
              </span>
              <h2 className="mt-2 text-[12px] font-semibold text-text1">{c.title}</h2>
              <p className="mt-1 text-[10.5px] leading-relaxed text-text3">{c.body}</p>
            </section>
          );
        })}
      </div>
    </div>
  );
}
