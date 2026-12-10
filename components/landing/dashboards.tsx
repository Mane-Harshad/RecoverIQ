"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Gauge, Layers3 } from "lucide-react";
import { useApp } from "@/components/providers";
import { BarChart, Donut, LineArea } from "@/components/charts";
import { Reveal, SectionHead } from "./shared";
import { ROLE_BY_ID } from "@/lib/landing/roles";

type Role = "agent" | "l2" | "l1" | "exec";
const ROLES: Role[] = ["agent", "l2", "l1", "exec"];

const TREND: Record<Role, Array<{ label: string; value: number }>> = {
  agent: [
    { label: "Jul", value: 61 },
    { label: "Aug", value: 64 },
    { label: "Sep", value: 66 },
    { label: "Oct", value: 70 },
    { label: "Nov", value: 73 },
    { label: "Dec", value: 76 },
  ],
  l2: [
    { label: "Jul", value: 31 },
    { label: "Aug", value: 34 },
    { label: "Sep", value: 37 },
    { label: "Oct", value: 39 },
    { label: "Nov", value: 42 },
    { label: "Dec", value: 44 },
  ],
  l1: [
    { label: "Jul", value: 2240 },
    { label: "Aug", value: 2160 },
    { label: "Sep", value: 2080 },
    { label: "Oct", value: 1990 },
    { label: "Nov", value: 1910 },
    { label: "Dec", value: 1840 },
  ],
  exec: [
    { label: "Jul", value: 54 },
    { label: "Aug", value: 51 },
    { label: "Sep", value: 49 },
    { label: "Oct", value: 46 },
    { label: "Nov", value: 44 },
    { label: "Dec", value: 42 },
  ],
};

const CLASS_MIX = [
  { label: "Standard", value: 41 },
  { label: "SMA-0", value: 18 },
  { label: "SMA-1", value: 16 },
  { label: "SMA-2", value: 11 },
  { label: "Sub-standard", value: 8 },
  { label: "Doubtful", value: 6 },
];

function Visual({ role }: { role: Role }) {
  const { t } = useApp();

  if (role === "l2") {
    return (
      <BarChart
        data={CLASS_MIX.map((row, index) => ({
          label: row.label,
          value: row.value,
          color: `var(--chart-${index + 1})`,
        }))}
        height={190}
        horizontal
        format={(value) => `${value}%`}
      />
    );
  }

  if (role === "l1") {
    return (
      <LineArea
        data={TREND.l1}
        height={190}
        color="var(--gold-500)"
        format={(value) => `₹${value.toLocaleString("en-IN")}`}
        yMax={2400}
      />
    );
  }

  if (role === "exec") {
    return (
      <LineArea
        data={TREND.exec}
        height={190}
        color="var(--plum-600)"
        format={(value) => `₹${value}Cr`}
        yMax={60}
      />
    );
  }

  return (
    <LineArea
      data={TREND.agent}
      height={190}
      color="var(--emerald-600)"
      format={(value) => `${value}%`}
      yMax={100}
    />
  );
}

export function Dashboards() {
  const { t, lang } = useApp();
  const [role, setRole] = useState<Role>("agent");
  const scope = t(`landing.access.sees.${ROLE_BY_ID[role].dashboardScope}`);

  return (
    <section className="lp-section" id="dashboards" aria-labelledby="lp-dash-title">
      <div className="lp-container">
        <Reveal>
          <SectionHead
            eyebrow={t("landing.dash.eyebrow")}
            title={t("landing.dash.heading")}
          />
        </Reveal>

        <Reveal delay={80}>
          <div
            className="lp-tabs"
            role="tablist"
            aria-label={t("landing.dash.eyebrow")}
            style={{ maxWidth: 560 }}
          >
            {ROLES.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={role === item}
                data-on={role === item}
                tabIndex={role === item ? 0 : -1}
                onClick={() => setRole(item)}
              >
                {t(`landing.dash.${item}`)}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="lp-dash-card">
            <div className="lp-dash-top">
              <div>
                <div className="lp-small" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <Gauge size={14} aria-hidden />
                  {t(`landing.dash.metric.${role}`)}
                </div>
                <p className="lp-dash-value" style={{ margin: "6px 0 0" }}>
                  {t(`landing.dash.value.${role}`)}
                </p>
              </div>
              <span className="lp-chip">
                <Layers3 size={12} aria-hidden />
                {t("landing.dash.note", { scope })}
              </span>
            </div>

            <div className="lp-dash-chart">
              <Visual role={role} />
            </div>

            <div
              style={{
                marginTop: 16,
                paddingTop: 14,
                borderTop: "1px solid var(--line)",
                display: "flex",
                gap: 20,
                flexWrap: "wrap",
                fontSize: 12,
                color: "var(--text-2)",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <ArrowUpRight size={13} style={{ color: "var(--emerald-600)" }} aria-hidden />
                {t("landing.dash.metric.agent")}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <ArrowDownRight size={13} style={{ color: "var(--royal-600)" }} aria-hidden />
                {t("landing.dash.metric.exec")}
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="lp-grid lp-grid-2" style={{ marginTop: 24 }}>
            <div className="lp-card" style={{ padding: 24, display: "flex", gap: 20, alignItems: "center" }}>
              <Donut
                data={CLASS_MIX.slice(0, 5)}
                size={130}
                thickness={16}
                centerLabel={lang === "hi" ? "खाते" : "accounts"}
                centerValue="1,284"
              />
              <div>
                <h3 className="lp-h3">{t("landing.rules.ribbon")}</h3>
                <p className="lp-small" style={{ marginTop: 6 }}>
                  {t("landing.rules.note")}
                </p>
              </div>
            </div>
            <div className="lp-card" style={{ padding: 24 }}>
              <h3 className="lp-h3">{t("landing.dash.metric.l2")}</h3>
              <div style={{ marginTop: 14 }}>
                <BarChart
                  data={CLASS_MIX.slice(0, 5).map((row, index) => ({
                    label: row.label,
                    value: row.value,
                    color: `var(--chart-${index + 1})`,
                  }))}
                  height={150}
                  format={(value) => `${value}%`}
                />
              </div>
            </div>
          </div>
        </Reveal>

        <p className="lp-small" style={{ marginTop: 18 }}>
          {t("landing.dash.disclaimer")}
        </p>
      </div>
    </section>
  );
}
