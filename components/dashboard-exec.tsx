"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Banknote,
  ChevronRight,
  Download,
  FileCheck2,
  Landmark,
  ListChecks,
  Shield,
  ShieldCheck,
  TrendingDown,
  Users,
  Wallet,
} from "lucide-react";
import { useApp } from "./providers";
import { PageHeader, KpiCard, CardHeader, ClassBadge, TierChip, HashBadge, cn, InfoNote } from "./ui";
import { FanChart, LineArea, StackedBar, Legend, Waterfall, BarChart, IndiaMap, GaugeArc, Donut } from "./charts";
import {
  atRiskList,
  channelEffect,
  classBuckets,
  collectionTrend,
  costWaterfall,
  citySentiment,
  npaTrend,
  portfolio,
  preventedSlippage,
  sentimentStates,
  slippageFan,
  totalProvision,
  agents,
} from "@/lib/fixtures";
import { CLASS_META, CHART_COLORS, dateShort, inr, inrShort, maskName, pct } from "@/lib/format";
import { useState } from "react";

export function ExecutiveDashboard() {
  const { t, role, toast } = useApp();
  const [range, setRange] = useState("30d");

  const atRisk = portfolio.atRisk;
  const expectedSlippage = slippageFan[slippageFan.length - 1].expected;
  const prevented = preventedSlippage[preventedSlippage.length - 1].avoided;
  const provision = totalProvision;
  const topAgents = [...agents].sort((a, b) => b.resolution - a.resolution).slice(0, 5);

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow={`Portfolio · ${dateShort("2026-12-02T09:30:00+05:30")}`}
        title={t("dash.title")}
        subtitle={t("dash.subtitle")}
        actions={
          <>
            <div className="seg" role="group" aria-label="Date range">
              {[
                { id: "today", label: t("common.today") },
                { id: "7d", label: t("common.week") },
                { id: "30d", label: t("common.month") },
                { id: "q", label: t("common.quarter") },
              ].map((r) => (
                <button key={r.id} data-on={range === r.id} onClick={() => setRange(r.id)}>
                  {r.label}
                </button>
              ))}
            </div>
            <button className="btn btn-secondary" onClick={() => toast("Portfolio view exported as CSV, masking applied")}>
              <Download size={13} /> {t("common.export")}
            </button>
            <Link href="/cases?view=at-risk" className="btn btn-primary">
              <ListChecks size={13} /> {t("dash.workAtRisk")}
            </Link>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2">
          <span className="live-dot" />
          <span className="text-[11px] font-semibold text-text1">Live portfolio</span>
          <span className="text-[10.5px] text-text3">Last updated 34 seconds ago · 300 open cases · 12 agents</span>
          <div className="ml-auto flex items-center gap-2 text-[10px] text-text3">
            <span className="tag bg-emerald-bg text-emerald">RBI class read-only</span>
            <span className="tag bg-plum-bg text-plum">AI assists priority, never class</span>
          </div>
        </div>
      </PageHeader>

      {/* Loss Shield */}
      <div className="mb-2 flex items-center gap-2">
        <Shield size={13} className="text-gold" />
        <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-text2">{t("dash.lossShield")}</h2>
        <span className="h-px flex-1 bg-line" />
        <span className="text-[10px] text-text3">Provision is an estimate from configured rates</span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label={t("dash.outstandingRisk")}
          value={inrShort(atRisk)}
          delta="+4.2%"
          direction="up"
          note="SMA-1, SMA-2 and NPA exposure"
          tone="gold"
          icon={<Wallet size={14} />}
          spark={[42, 44, 43, 47, 49, 48, 52, 55, 54, 58, 61, 64]}
          href="/cases?view=at-risk"
        />
        <KpiCard
          label={t("dash.slippage")}
          value={`₹${expectedSlippage.toFixed(1)} Cr`}
          delta="+0.8 Cr"
          direction="up"
          note={`Provision impact ₹${(expectedSlippage * 0.35).toFixed(1)} Cr`}
          tone="plum"
          icon={<TrendingDown size={14} />}
          spark={[31, 33, 32, 36, 38, 41, 40, 44, 47, 46, 49, 53]}
        />
        <KpiCard
          label={t("dash.prevented")}
          value={`₹${(prevented / 10000000).toFixed(1)} Cr`}
          delta="+18.4%"
          direction="up"
          note={`Provision avoided ₹${((prevented / 10000000) * 0.35).toFixed(1)} Cr`}
          tone="emerald"
          icon={<ShieldCheck size={14} />}
          spark={[12, 14, 13, 16, 18, 21, 24, 23, 27, 30, 33, 37]}
        />
        <KpiCard
          label={t("dash.totalProvision")}
          value={inrShort(provision)}
          delta="0.9% of book"
          direction="flat"
          note="Bank and NBFC layers configured"
          tone="royal"
          icon={<Landmark size={14} />}
          spark={[62, 61, 63, 62, 64, 63, 65, 64, 66, 65, 67, 66]}
        />
      </div>

      {/* Forecast + at-risk */}
      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-7">
          <CardHeader
            title={t("dash.forecast")}
            subtitle="Expected NPA slippage over the next 30 days with a confidence band"
            action={
              <div className="flex items-center gap-3 text-[9.5px] text-text3">
                <span className="flex items-center gap-1">
                  <span className="h-0.5 w-4 bg-plum" /> Expected
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-4 rounded-sm bg-plum/20" /> Confidence
                </span>
              </div>
            }
          />
          <div className="mt-2 flex items-end justify-between">
            <div>
              <div className="num text-[24px] font-bold leading-none text-text1">₹{expectedSlippage.toFixed(1)} Cr</div>
              <div className="mt-1 text-[10.5px] text-text3">
                from 214 accounts · <span className="font-semibold text-plum">{portfolio.sma2.length} SMA-2</span> and{" "}
                <span className="font-semibold text-wine">{portfolio.npa.length} NPA</span>
              </div>
            </div>
            <div className="hidden gap-4 text-right sm:flex">
              <div>
                <div className="text-[9px] uppercase tracking-wide text-text3">Provision impact</div>
                <div className="num text-[13px] font-semibold text-text1">₹{(expectedSlippage * 0.35).toFixed(1)} Cr</div>
              </div>
              <div>
                <div className="text-[9px] uppercase tracking-wide text-text3">Cure required</div>
                <div className="num text-[13px] font-semibold text-text1">₹{inrShort(atRisk * 0.18)}</div>
              </div>
            </div>
          </div>
          <div className="mt-1">
            <FanChart data={slippageFan} height={228} />
          </div>
          <div className="mt-2 flex items-start gap-2 rounded-lg bg-surface2 px-2.5 py-2 text-[10.5px] text-text2">
            <Activity size={12} className="mt-0.5 shrink-0 text-plum" />
            Forecast uses the approved prognosis model. It never changes an RBI class; the IRAC engine does that at day-end.
          </div>
        </section>

        <section className="card flex flex-col p-4 xl:col-span-5">
          <CardHeader
            title="Most likely to slip"
            subtitle="Ranked by exposure × probability, with the cure amount"
            action={
              <Link href="/cases?view=at-risk" className="btn btn-ghost btn-sm">
                All <ChevronRight size={12} />
              </Link>
            }
          />
          <div className="mt-3 -mx-1 flex-1 overflow-x-auto scroll-thin">
            <table className="w-full text-left" style={{ fontFamily: "var(--font-table)", fontSize: 11 }}>
              <thead>
                <tr className="text-[9px] uppercase tracking-wide text-text3">
                  <th className="px-1 pb-2 font-semibold">Borrower</th>
                  <th className="px-1 pb-2 font-semibold">Class</th>
                  <th className="px-1 pb-2 text-right font-semibold">Due</th>
                  <th className="px-1 pb-2 text-right font-semibold">Cure</th>
                  <th className="px-1 pb-2 text-right font-semibold">Slip</th>
                </tr>
              </thead>
              <tbody>
                {atRiskList.map((c) => (
                  <tr key={c.id} className="border-t border-line hover:bg-surface2/60">
                    <td className="px-1 py-2">
                      <Link href={`/cases/${c.id}`} className="block">
                        <div className="font-semibold text-text1">{maskName(c, role)}</div>
                        <div className="text-[9.5px] text-text3">
                          {c.city} · {c.id}
                        </div>
                      </Link>
                    </td>
                    <td className="px-1 py-2">
                      <ClassBadge cls={c.cls} withRule={false} />
                    </td>
                    <td className="num px-1 py-2 text-right font-medium">{inrShort(c.amountDue)}</td>
                    <td className="num px-1 py-2 text-right text-text2">{inrShort(c.cureAmount)}</td>
                    <td className="px-1 py-2 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <div className="h-1 w-9 overflow-hidden rounded-full bg-surface2">
                          <div className="h-full rounded-full bg-plum" style={{ width: `${c.prognosisPct}%` }} />
                        </div>
                        <span className="num font-semibold text-plum">{c.prognosisPct}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="btn btn-quiet mt-3 w-full" onClick={() => toast("7 tasks created and assigned to case owners")}>
            <ListChecks size={13} /> Create tasks for these 7 accounts
          </button>
        </section>
      </div>

      {/* Collection, class mix, NPA */}
      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-4">
          <CardHeader
            title={t("dash.collectionRate")}
            subtitle="Against the board-approved target"
            action={<span className="tag bg-emerald-bg text-emerald">+4.6 pts</span>}
          />
          <div className="mt-2 flex items-center gap-4">
            <GaugeArc value={80.6} size={128} sublabel="target 76%" />
            <div className="space-y-1.5 text-[10.5px]">
              <div className="flex items-center justify-between gap-5">
                <span className="text-text3">Collected · month</span>
                <span className="num font-semibold text-text1">₹14.8 Cr</span>
              </div>
              <div className="flex items-center justify-between gap-5">
                <span className="text-text3">Target</span>
                <span className="num font-semibold text-text1">₹13.9 Cr</span>
              </div>
              <div className="flex items-center justify-between gap-5">
                <span className="text-text3">Confirmed today</span>
                <span className="num font-semibold text-emerald">₹42.5 L</span>
              </div>
            </div>
          </div>
          <LineArea
            data={collectionTrend.map((d) => ({ label: d.week, value: d.actual, target: d.target }))}
            height={150}
            yMax={100}
            showTarget
            format={(v) => `${Math.round(v)}%`}
          />
          <div className="mt-1 flex justify-between text-[9px] text-text3">
            <span>12 weeks</span>
            <span className="flex items-center gap-1">
              <span className="h-0.5 w-3 bg-text3" /> target line
            </span>
          </div>
        </section>

        <section className="card p-4 xl:col-span-4">
          <CardHeader
            title={t("dash.classMix")}
            subtitle="Outstanding by RBI class at day-end"
            action={<span className="tag bg-surface2 text-text3">Read-only</span>}
          />
          <div className="mt-3 flex items-center gap-4">
            <Donut
              data={classBuckets.filter((b) => b.count > 0).map((b) => ({ label: b.cls, value: b.count }))}
              colors={classBuckets.filter((b) => b.count > 0).map((b) => CLASS_META[b.cls].color)}
              size={126}
              thickness={17}
              centerValue={String(portfolio.cases)}
              centerLabel="cases"
            />
            <div className="flex-1">
              <StackedBar
                segments={classBuckets.map((b) => ({ label: b.cls, value: b.outstanding, color: CLASS_META[b.cls].color }))}
                height={10}
              />
              <div className="mt-2 space-y-1">
                {classBuckets.slice(1, 6).map((b) => (
                  <div key={b.cls} className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="flex items-center gap-1.5 text-text2">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: CLASS_META[b.cls].color }} />
                      {b.cls}
                    </span>
                    <span className="num text-text3">
                      {b.count} · {inrShort(b.outstanding)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-3 rounded-lg bg-surface2 px-2.5 py-2">
            <div className="flex items-center justify-between text-[10.5px]">
              <span className="text-text2">Provision estimate</span>
              <span className="num font-bold text-text1">{inrShort(provision)}</span>
            </div>
            <div className="mt-1 text-[9.5px] text-text3">Using the configured NBFC · Middle layer table</div>
          </div>
        </section>

        <section className="card p-4 xl:col-span-4">
          <CardHeader
            title={t("dash.npaTrend")}
            subtitle="Gross NPA ratio and composition"
            action={<span className="tag bg-emerald-bg text-emerald">−1.2 pts YTD</span>}
          />
          <div className="mt-2 flex items-end justify-between">
            <div>
              <div className="num text-[24px] font-bold leading-none text-text1">3.68%</div>
              <div className="mt-1 text-[10px] text-text3">Gross NPA · December</div>
            </div>
            <div className="text-right text-[10px]">
              <div className="text-text3">NPA outstanding</div>
              <div className="num font-semibold text-text1">{inrShort(portfolio.npa.reduce((s, c) => s + c.amountDue, 0))}</div>
            </div>
          </div>
          <LineArea
            data={npaTrend.map((d) => ({ label: d.month, value: d.gross }))}
            height={140}
            yMax={6}
            color="var(--wine)"
            format={(v) => `${v.toFixed(1)}%`}
          />
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[
              { label: "Sub-standard", value: "2.04%", color: "var(--sev-4)" },
              { label: "Doubtful", value: "1.12%", color: "var(--sev-5)" },
              { label: "Loss", value: "0.52%", color: "var(--sev-6)" },
            ].map((s) => (
              <div key={s.label} className="rounded-md bg-surface2 px-2 py-1.5">
                <div className="flex items-center gap-1 text-[9px] text-text3">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
                  {s.label}
                </div>
                <div className="num text-[12px] font-semibold text-text1">{s.value}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Cost, channel, agents */}
      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-5">
          <CardHeader
            title={t("dash.cost")}
            subtitle="Agent time, travel, messaging and other cost per rupee recovered"
            action={<span className="tag bg-gold-bg text-[#7a5c0e]">₹0.21 per ₹1</span>}
          />
          <Waterfall items={costWaterfall} height={188} />
          <div className="mt-1 grid grid-cols-3 gap-2 text-center">
            {[
              { label: "Field", value: "₹0.28", note: "per ₹1 recovered" },
              { label: "Digital first", value: "₹0.12", note: "per ₹1 recovered" },
              { label: "Self-cure", value: "₹0.05", note: "per ₹1 recovered" },
            ].map((s) => (
              <div key={s.label} className="rounded-md bg-surface2 px-2 py-1.5">
                <div className="text-[9px] text-text3">{s.label}</div>
                <div className="num text-[12.5px] font-semibold text-text1">{s.value}</div>
                <div className="text-[8.5px] text-text3">{s.note}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-4 xl:col-span-3">
          <CardHeader title={t("dash.channel")} subtitle="Recovery per rupee spent" />
          <div className="mt-3 space-y-3">
            {channelEffect.map((ch, i) => (
              <div key={ch.channel}>
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="text-text2">{ch.channel}</span>
                  <span className="num font-semibold text-text1">{ch.rate.toFixed(1)}×</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-surface2">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${(ch.rate / 22) * 100}%`, background: CHART_COLORS[i] }}
                  />
                </div>
                <div className="mt-0.5 flex justify-between text-[9px] text-text3">
                  <span>{inrShort(ch.recovered)} recovered</span>
                  <span>{inrShort(ch.spend)} spend</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg border border-line p-2">
            <div className="text-[9px] uppercase tracking-wide text-text3">Best channel</div>
            <div className="text-[11.5px] font-semibold text-text1">Digital self-cure</div>
            <div className="text-[9.5px] text-text3">21.3× return · 64% of Tier 3 volume</div>
          </div>
        </section>

        <section className="card p-4 xl:col-span-4">
          <CardHeader
            title="Agent performance"
            subtitle="Resolution, conduct and verified field work"
            action={
              <Link href="/leaderboard" className="btn btn-ghost btn-sm">
                <Users size={11} /> Leaderboard
              </Link>
            }
          />
          <div className="mt-2">
            <table className="w-full text-left" style={{ fontFamily: "var(--font-table)", fontSize: 10.5 }}>
              <thead>
                <tr className="text-[8.5px] uppercase tracking-wide text-text3">
                  <th className="pb-1.5 font-semibold">Agent</th>
                  <th className="pb-1.5 text-right font-semibold">Resolution</th>
                  <th className="pb-1.5 text-right font-semibold">Conduct</th>
                  <th className="pb-1.5 text-right font-semibold">Trend</th>
                </tr>
              </thead>
              <tbody>
                {topAgents.map((a) => (
                  <tr key={a.id} className="border-t border-line">
                    <td className="py-1.5">
                      <div className="font-medium text-text1">{a.name}</div>
                      <div className="text-[8.5px] text-text3">{a.branch}</div>
                    </td>
                    <td className="num py-1.5 text-right font-semibold">{a.resolution}%</td>
                    <td className="num py-1.5 text-right">
                      <span style={{ color: a.conduct >= 90 ? "var(--emerald-600)" : "var(--gold-500)" }}>{a.conduct}</span>
                    </td>
                    <td className="py-1.5 text-right">
                      <div className="flex justify-end">
                        <Spark data={a.trend} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Sentiment, audit, model */}
      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-6">
          <CardHeader
            title={t("dash.sentiment")}
            subtitle="Repayment mood from borrower notes. Never used in an individual score."
            action={<span className="tag bg-surface2 text-text3">Minimum 500 notes</span>}
          />
          <div className="mt-3">
            <IndiaMap states={sentimentStates} />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {citySentiment.map((c) => (
              <div key={c.city} className="rounded-md border border-line px-2 py-1.5">
                <div className="text-[9.5px] text-text3">{c.city}</div>
                <div className="flex items-center gap-1">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      background:
                        c.tone === "positive" ? "var(--emerald-600)" : c.tone === "negative" ? "var(--sev-3)" : "var(--gold-500)",
                    }}
                  />
                  <span className="text-[10px] font-semibold text-text1">{c.label}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-4 xl:col-span-3">
          <CardHeader title={t("dash.audit")} subtitle="Daily root hash and chain status" icon={<FileCheck2 size={13} />} />
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-bg px-2.5 py-2">
            <BadgeCheck size={15} className="text-emerald" />
            <div>
              <div className="text-[11px] font-semibold text-text1">Chain intact</div>
              <div className="text-[9.5px] text-text3">18,412 entries verified</div>
            </div>
          </div>
          <div className="mt-2">
            <div className="label">Daily root hash</div>
            <HashBadge hash="0x8f3a1c9e42b7d056a1f4" truncate={false} />
          </div>
          <button className="btn btn-secondary btn-sm mt-2 w-full" onClick={() => toast("Chain intact. 18,412 entries verified")}>
            <ShieldCheck size={12} /> Verify chain
          </button>
          <div className="mt-2 text-[9.5px] leading-relaxed text-text3">
            Every action is hash-chained. A single edit breaks the chain at the point of change.
          </div>
          <Link href="/audit" className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-royal">
            Open audit trail <ArrowRight size={10} />
          </Link>
        </section>

        <section className="card p-4 xl:col-span-3">
          <CardHeader title={t("dash.model")} subtitle="Champion model and drift" icon={<Activity size={13} />} />
          <div className="mt-3 space-y-2">
            {[
              { label: "Champion", value: "v5.2", note: "AUC 0.812 · lift 3.4×" },
              { label: "Challenger", value: "v5.3-rc", note: "AUC 0.827 · awaiting approval" },
              { label: "Drift", value: "Low", note: "Score PSI 0.04" },
            ].map((m) => (
              <div key={m.label} className="flex items-center justify-between gap-2 rounded-md bg-surface2 px-2 py-1.5">
                <div>
                  <div className="text-[9px] uppercase tracking-wide text-text3">{m.label}</div>
                  <div className="text-[11px] font-semibold text-text1">{m.value}</div>
                </div>
                <div className="text-right text-[9px] text-text3">{m.note}</div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[9.5px] text-text3">
            <span className="live-dot" /> Last scored 14:02 · all cases
          </div>
          <Link href="/models" className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-royal">
            Model governance <ArrowRight size={10} />
          </Link>
        </section>
      </div>

      <div className="mt-3">
        <InfoNote tone="gold">
          <b className="text-text1">Banker's read:</b> ₹{inrShort(atRisk)} is exposed, ₹{expectedSlippage.toFixed(1)} Cr is likely to
          slip within 30 days, the provision impact is ₹{(expectedSlippage * 0.35).toFixed(1)} Cr, and the seven accounts above are
          the first to work today.
        </InfoNote>
      </div>
    </div>
  );
}

function Spark({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  return (
    <svg width="46" height="16" viewBox="0 0 46 16" aria-hidden>
      <polyline
        points={data
          .map((v, i) => `${(i / (data.length - 1)) * 44 + 1},${14 - ((v - min) / (max - min || 1)) * 12}`)
          .join(" ")}
        fill="none"
        stroke="var(--royal-600)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
