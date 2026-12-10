"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  ChevronRight,
  ClipboardCheck,
  MapPin,
  ShieldAlert,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import { useApp } from "./providers";
import { CardHeader, CapacityBar, ClassBadge, KpiCard, PageHeader, ProgressBar, TierChip, cn } from "./ui";
import { BarChart, FieldMap, Heatmap, LineArea, StackedBar, IndiaMap } from "./charts";
import {
  agents,
  ageingBands,
  ageingMatrix,
  cases,
  classBuckets,
  collectionTrend,
  portfolio,
  sentimentStates,
  citySentiment,
} from "@/lib/fixtures";
import { CLASS_META, dateShort, inrShort, maskName } from "@/lib/format";

const ACTION_ITEMS = [
  { label: "SMA-2 reviews pending", value: 12, tone: "risk", href: "/cases?view=sma2", note: "Manager review required before final notice" },
  { label: "Unverified visits", value: 4, tone: "warn", href: "/visits", note: "Outside the 150 m geofence" },
  { label: "Broken promises today", value: 9, tone: "risk", href: "/promises", note: "Escalation tasks created automatically" },
  { label: "Hardship cases", value: 3, tone: "plum", href: "/promises#hardship", note: "Pressure messaging stopped" },
  { label: "Open disputes", value: 7, tone: "warn", href: "/promises#disputes", note: "Nudges paused while open" },
];

export function ManagerDashboard() {
  const { t, role } = useApp();
  const isRegion = role === "l1";
  const title = isRegion ? "Region dashboard" : "Branch dashboard";
  const scope = isRegion ? "West region · 6 branches · 12 agents" : "Andheri branch · 4 agents";
  const topAgents = isRegion ? [...agents].sort((a, b) => b.recovery - a.recovery).slice(0, 6) : agents.slice(0, 4);

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow={`${scope} · ${dateShort("2026-12-02T09:30:00+05:30")}`}
        title={title}
        subtitle={
          isRegion
            ? "Multi-branch performance, field activity and the decisions waiting on you."
            : "Today's recovery position, the field picture and the cases that need your decision."
        }
        actions={
          <>
            <div className="seg">
              {["Today", "7 days", "30 days", "Quarter"].map((r, i) => (
                <button key={r} data-on={i === 2}>
                  {r}
                </button>
              ))}
            </div>
            <Link href="/allocation" className="btn btn-primary">
              <Users size={13} /> Allocation board
            </Link>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2">
          <span className="live-dot" />
          <span className="text-[11px] font-semibold text-text1">Live</span>
          <span className="text-[10.5px] text-text3">Last updated 34 seconds ago</span>
          <span className="ml-auto flex gap-1.5">
            <span className="tag bg-ice text-royal">{portfolio.cases} cases in scope</span>
            <span className="tag bg-emerald-bg text-emerald">{agents.filter((a) => a.open < a.capacity).length} agents within capacity</span>
          </span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
        <KpiCard label="Collection rate" value="80.6%" delta="+4.6 pts" note="vs target 76%" tone="emerald" icon={<Wallet size={13} />} />
        <KpiCard label="Recovery · today" value="₹42.5 L" delta="+12.1%" note="gateway confirmed" tone="royal" icon={<CalendarCheck size={13} />} />
        <KpiCard label="Recovery · month" value="₹14.8 Cr" delta="+8.4%" note="vs ₹13.9 Cr target" tone="emerald" />
        <KpiCard label="Cases needing action" value="64" delta="−9" direction="down" note="in your queue" tone="gold" icon={<ClipboardCheck size={13} />} />
        <KpiCard label="SMA-2 reviews" value="12" delta="4 due today" note="manager sign-off" tone="gold" icon={<ShieldAlert size={13} />} />
        <KpiCard label="Unverified visits" value="4" delta="1 new" note="outside radius" tone="plum" icon={<MapPin size={13} />} />
        <KpiCard label="Open disputes" value="7" delta="2 over SLA" note="nudges paused" tone="royal" icon={<ShieldAlert size={13} />} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-7">
          <CardHeader
            title="Collection rate and recovery"
            subtitle="Weekly actual against the branch target"
            action={<span className="tag bg-emerald-bg text-emerald">Above target 5 weeks</span>}
          />
          <LineArea
            data={collectionTrend.map((d) => ({ label: d.week, value: d.actual, target: d.target }))}
            height={210}
            yMax={100}
            showTarget
            format={(v) => `${Math.round(v)}%`}
          />
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[
              { label: "Field recovery", value: "₹8.4 Cr", note: "57% of total" },
              { label: "Digital recovery", value: "₹6.4 Cr", note: "43% of total" },
              { label: "Cost per recovery", value: "₹0.21", note: "per ₹1 recovered" },
            ].map((s) => (
              <div key={s.label} className="rounded-lg bg-surface2 px-2.5 py-2">
                <div className="text-[9px] uppercase tracking-wide text-text3">{s.label}</div>
                <div className="num text-[13px] font-semibold text-text1">{s.value}</div>
                <div className="text-[9px] text-text3">{s.note}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-4 xl:col-span-5">
          <CardHeader
            title="Needs your decision"
            subtitle="Ordered by due time, then exposure"
            action={<span className="tag bg-ice text-royal">35 open</span>}
          />
          <div className="mt-2 space-y-1.5">
            {ACTION_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center gap-2.5 rounded-lg border border-line px-2.5 py-2 transition-colors hover:border-royal/30 hover:bg-surface2"
              >
                <span
                  className="h-6 w-1 shrink-0 rounded-full"
                  style={{
                    background:
                      item.tone === "risk" ? "var(--sev-3)" : item.tone === "warn" ? "var(--gold-500)" : "var(--plum-600)",
                  }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11.5px] font-semibold text-text1">{item.label}</span>
                    <span className="num text-[14px] font-bold text-text1">{item.value}</span>
                  </div>
                  <div className="text-[9.5px] text-text3">{item.note}</div>
                </div>
                <ChevronRight size={12} className="text-text3 group-hover:text-royal" />
              </Link>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2 rounded-lg bg-ice px-2.5 py-2 text-[10px] text-royal">
            <UserCheck size={12} />
            Manager review is mandatory for every SMA-2 case before a final notice.
          </div>
        </section>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-4">
          <CardHeader title="Ageing by class" subtitle="Cases by overdue band" action={<span className="tag bg-surface2 text-text3">Read-only</span>} />
          <div className="mt-3">
            <Heatmap
              rows={ageingMatrix.map((r) => r.cls)}
              columns={ageingBands}
              values={ageingMatrix.map((r) => r.bands)}
              baseColor="#0a7e72"
              rowWidth={92}
              cellHeight={28}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[9px] text-text3">
            <span>Darker means more cases</span>
            <span>RBI class never changes with score</span>
          </div>
        </section>

        <section className="card p-4 xl:col-span-4">
          <CardHeader title="Live field activity" subtitle="Today's check-ins, verified and unverified" action={<span className="flex items-center gap-1 text-[9px] text-emerald"><span className="live-dot" /> live</span>} />
          <div className="mt-3">
            <FieldMap
              height={236}
              pins={[
                { x: 74, y: 66, label: "A. S.", tone: "verified" },
                { x: 148, y: 98, label: "R. P.", tone: "verified" },
                { x: 232, y: 58, label: "M. J.", tone: "unverified" },
                { x: 292, y: 132, label: "K. S.", tone: "verified" },
                { x: 112, y: 174, label: "S. N.", tone: "unverified" },
                { x: 322, y: 196, label: "D. R.", tone: "verified" },
              ]}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[9.5px] text-text3">
            <span>6 check-ins · 4 verified · 2 outside radius</span>
            <Link href="/visits" className="font-semibold text-royal">Review <ArrowRight size={9} /></Link>
          </div>
        </section>

        <section className="card p-4 xl:col-span-4">
          <CardHeader title="Workload balance" subtitle="Open cases against each agent's cap" />
          <div className="mt-3 space-y-2.5">
            {agents.slice(0, 6).map((a) => (
              <div key={a.id}>
                <div className="mb-1 flex items-center justify-between text-[10.5px]">
                  <span className="flex items-center gap-1.5 text-text2">
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-ice text-[8px] font-bold text-royal">
                      {a.initials}
                    </span>
                    {a.name}
                  </span>
                  <span className="text-[9px] text-text3">{a.branch}</span>
                </div>
                <CapacityBar open={a.open} capacity={a.capacity} />
              </div>
            ))}
          </div>
          <Link href="/allocation" className="btn btn-secondary btn-sm mt-3 w-full">
            Balance evenly <ArrowRight size={11} />
          </Link>
        </section>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-7">
          <CardHeader
            title={isRegion ? "Branch comparison" : "Agent performance"}
            subtitle={isRegion ? "Collection rate and cost per recovery by branch" : "Resolution, conduct and verified visits"}
            action={<Link href="/leaderboard" className="btn btn-ghost btn-sm">Leaderboard <ChevronRight size={11} /></Link>}
          />
          <div className="mt-2 overflow-x-auto scroll-thin">
            <table className="w-full text-left" style={{ fontFamily: "var(--font-table)", fontSize: 10.5 }}>
              <thead>
                <tr className="text-[8.5px] uppercase tracking-wide text-text3">
                  <th className="pb-1.5 font-semibold">{isRegion ? "Branch" : "Agent"}</th>
                  <th className="pb-1.5 text-right font-semibold">Resolution</th>
                  <th className="pb-1.5 text-right font-semibold">Conduct</th>
                  <th className="pb-1.5 text-right font-semibold">Visits</th>
                  <th className="pb-1.5 text-right font-semibold">Recovered</th>
                  <th className="pb-1.5 text-right font-semibold">Trend</th>
                </tr>
              </thead>
              <tbody>
                {topAgents.map((a) => (
                  <tr key={a.id} className="border-t border-line hover:bg-surface2/50">
                    <td className="py-1.5">
                      <div className="font-medium text-text1">{a.name}</div>
                      <div className="text-[8.5px] text-text3">{a.branch}</div>
                    </td>
                    <td className="num py-1.5 text-right font-semibold">{a.resolution}%</td>
                    <td className="num py-1.5 text-right" style={{ color: a.conduct >= 90 ? "var(--emerald-600)" : "var(--gold-500)" }}>
                      {a.conduct}
                    </td>
                    <td className="num py-1.5 text-right">{a.verifiedVisits}</td>
                    <td className="num py-1.5 text-right">{inrShort(a.recovery)}</td>
                    <td className="py-1.5 text-right">
                      <svg width="44" height="14" aria-hidden>
                        <polyline
                          points={a.trend.map((v, i) => `${(i / 7) * 42 + 1},${13 - (v / 100) * 11}`).join(" ")}
                          fill="none"
                          stroke="var(--royal-600)"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card p-4 xl:col-span-5">
          <CardHeader title="Conduct metrics" subtitle="Blocked attempts, complaints and evidence quality" action={<span className="tag bg-emerald-bg text-emerald">All within target</span>} />
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[
              { label: "Off-hours attempts blocked", value: "18", target: "0 allowed", pct: 100 },
              { label: "Recording intimation", value: "97.4%", target: "≥ 95%", pct: 97 },
              { label: "Verified visits", value: "94.1%", target: "≥ 90%", pct: 94 },
              { label: "Complaints this month", value: "2", target: "≤ 5", pct: 40 },
            ].map((m) => (
              <div key={m.label} className="rounded-lg border border-line p-2.5">
                <div className="text-[9px] leading-tight text-text3">{m.label}</div>
                <div className="num mt-0.5 text-[15px] font-bold text-text1">{m.value}</div>
                <div className="mb-1 text-[8.5px] text-text3">{m.target}</div>
                <ProgressBar value={m.pct} tone={m.label === "Complaints this month" ? "var(--gold-500)" : "var(--emerald-600)"} height={4} />
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-lg bg-gold-bg px-2.5 py-2 text-[10px] leading-relaxed text-text2">
            <b className="text-text1">Region caution:</b> Hyderabad is showing strained repayment mood. Agents see a gentler
            talking-points banner. Sentiment never affects an individual score.
          </div>
        </section>
      </div>

      {isRegion && (
        <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card p-4 xl:col-span-7">
            <CardHeader title="Region sentiment" subtitle="State-level repayment mood from borrower notes" action={<span className="tag bg-surface2 text-text3">Minimum 500 notes</span>} />
            <div className="mt-3">
              <IndiaMap states={sentimentStates} />
            </div>
          </section>
          <section className="card p-4 xl:col-span-5">
            <CardHeader title="Cost per recovery by branch" subtitle="Lower is better · cost per ₹1 recovered" />
            <BarChart
              horizontal
              data={[
                { label: "Andheri", value: 0.18, color: "var(--emerald-600)" },
                { label: "Powai", value: 0.21, color: "var(--chart-1)" },
                { label: "Vashi", value: 0.24, color: "var(--chart-1)" },
                { label: "Kothrud", value: 0.27, color: "var(--gold-500)" },
                { label: "Baner", value: 0.31, color: "var(--sev-3)" },
              ]}
              format={(v) => `₹${v.toFixed(2)}`}
            />
            <div className="mt-3 rounded-lg bg-surface2 px-2.5 py-2 text-[10px] leading-relaxed text-text2">
              Andheri is 41% more efficient than Baner. The gap is travel distance, not resolution quality.
            </div>
          </section>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2">
        <div className="flex items-center gap-2 text-[10.5px] text-text3">
          <ClassBadge cls="SMA-2" />
          <span>12 cases need review before 18:00 today.</span>
        </div>
        <Link href="/cases?view=sma2" className="btn btn-quiet btn-sm">
          Open review queue <ArrowRight size={11} />
        </Link>
      </div>
    </div>
  );
}
