"use client";

import { Activity, ArrowRight, Sparkles, TrendingUp, Wallet } from "lucide-react";
import { useApp } from "@/components/providers";
import { Reveal, SectionHead } from "./shared";

const CARDS = [
  { key: "1", Icon: Activity },
  { key: "2", Icon: Wallet },
  { key: "3", Icon: TrendingUp },
] as const;

function Visual({ card }: { card: string }) {
  const { t } = useApp();
  if (card === "1") {
    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
          <strong className="lp-dash-value" style={{ fontSize: 26 }}>
            {t("landing.intel.prob")}
          </strong>
          <span className="lp-small">{t("landing.intel.days")}</span>
        </div>
        <div
          style={{ height: 8, borderRadius: 99, background: "var(--surface-2)", marginTop: 12, overflow: "hidden" }}
          role="img"
          aria-label={t("landing.intel.prob")}
        >
          <div style={{ width: "62%", height: "100%", background: "var(--plum-600)", borderRadius: 99 }} />
        </div>
      </div>
    );
  }
  if (card === "2") {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div>
          <strong className="lp-dash-value" style={{ fontSize: 28 }}>
            {t("landing.intel.amount")}
          </strong>
          <span className="lp-small" style={{ display: "block", marginTop: 2 }}>
            {t("landing.intel.by")}
          </span>
        </div>
        <span
          style={{
            width: 42,
            height: 42,
            borderRadius: 11,
            display: "grid",
            placeItems: "center",
            background: "var(--gold-bg)",
            color: "var(--gold)",
          }}
        >
          <Wallet size={20} aria-hidden />
        </span>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div>
        <span className="lp-small">{t("landing.intel.scoreFrom")}</span>
        <strong className="lp-dash-value" style={{ display: "block", fontSize: 28 }}>
          78
        </strong>
      </div>
      <ArrowRight size={18} style={{ color: "var(--plum-600)" }} aria-hidden />
      <div>
        <span className="lp-small">{t("landing.intel.scoreTo")}</span>
        <strong className="lp-dash-value" style={{ display: "block", fontSize: 28, color: "var(--plum-600)" }}>
          84
        </strong>
      </div>
    </div>
  );
}

export function Intelligence() {
  const { t } = useApp();
  return (
    <section className="lp-section" id="intelligence" aria-labelledby="lp-intel-title">
      <div className="lp-container">
        <Reveal>
          <SectionHead eyebrow={t("landing.intel.eyebrow")} title={t("landing.intel.heading")} />
        </Reveal>
        <div className="lp-grid lp-grid-3">
          {CARDS.map(({ key, Icon }, index) => (
            <Reveal key={key} delay={index * 60}>
              <div className="lp-card lp-card--hover" style={{ height: "100%" }}>
                <div className="lp-mask-head">
                  <div className="lp-icon-tile">
                    <Icon size={20} strokeWidth={1.75} aria-hidden />
                  </div>
                  <span className="lp-chip lp-chip--plum">
                    <Sparkles size={11} aria-hidden />
                    {t("landing.platform.ai")}
                  </span>
                </div>
                <h3 className="lp-h3" style={{ marginTop: 16 }}>
                  {t(`landing.intel.${key}.title`)}
                </h3>
                <p className="lp-small" style={{ marginTop: 6 }}>
                  {t(`landing.intel.${key}.body`)}
                </p>
                <div
                  style={{
                    marginTop: 20,
                    paddingTop: 16,
                    borderTop: "1px solid var(--line)",
                  }}
                >
                  <Visual card={key} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={180}>
          <p className="lp-body" style={{ marginTop: 32, textAlign: "center", fontSize: 15 }}>
            {t("landing.intel.outcome")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
