"use client";

import { Flame, Leaf, CircleDot, Lock } from "lucide-react";
import { useApp } from "@/components/providers";
import { Reveal, SectionHead } from "./shared";

const RISK = [
  { key: "standard", color: "var(--sev-0)", text: "#0b1b3a" },
  { key: "sma0", color: "var(--sev-1)", text: "#0b1b3a" },
  { key: "sma1", color: "var(--sev-2)", text: "#0b1b3a" },
  { key: "sma2", color: "var(--sev-3)", text: "#ffffff" },
  { key: "sub", color: "var(--sev-4)", text: "#ffffff" },
  { key: "doubtful", color: "var(--sev-5)", text: "#ffffff" },
  { key: "loss", color: "var(--sev-6)", text: "#ffffff" },
] as const;

const TIERS = [
  { key: "tier1", color: "var(--crimson)", Icon: Flame },
  { key: "tier2", color: "var(--gold)", Icon: CircleDot },
  { key: "tier3", color: "var(--emerald-600)", Icon: Leaf },
] as const;

export function Rules() {
  const { t } = useApp();
  return (
    <section className="lp-section lp-section--surface" id="rules" aria-labelledby="lp-rules-title">
      <div className="lp-container lp-two-col">
        <Reveal>
          <SectionHead eyebrow={t("landing.rules.eyebrow")} title={t("landing.rules.heading")} />
          <p className="lp-body" style={{ marginTop: 18 }}>
            {t("landing.rules.p1")}
          </p>
          <p className="lp-body" style={{ marginTop: 12 }}>
            {t("landing.rules.p2")}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="lp-card" style={{ padding: 28 }}>
            <div className="lp-small" style={{ fontWeight: 650, color: "var(--text-1)" }}>
              {t("landing.rules.ribbon")}
            </div>
            <div className="lp-ribbon" role="list" aria-label={t("landing.rules.ribbon")}>
              {RISK.map((segment) => (
                <div
                  className="lp-ribbon-seg"
                  key={segment.key}
                  role="listitem"
                  style={{ background: segment.color, color: segment.text }}
                >
                  <span>{t(`landing.rules.${segment.key}`)}</span>
                </div>
              ))}
            </div>
            <span className="lp-ribbon-note">
              <Lock size={13} aria-hidden />
              {t("landing.rules.lock")}
            </span>

            <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid var(--line)" }}>
              <div className="lp-small" style={{ fontWeight: 650, color: "var(--text-1)" }}>
                {t("landing.rules.tiers")}
              </div>
              <div className="lp-tier-row">
                {TIERS.map(({ key, color, Icon }) => (
                  <span
                    className="lp-tier"
                    key={key}
                    style={{
                      color: "var(--text-1)",
                      borderColor: `color-mix(in srgb, ${color} 38%, transparent)`,
                      background: `color-mix(in srgb, ${color} 12%, transparent)`,
                    }}
                  >
                    <Icon size={14} style={{ color }} aria-hidden />
                    {t(`landing.rules.${key}`)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="lp-container">
        <Reveal delay={140}>
          <p className="lp-small" style={{ marginTop: 30 }}>
            {t("landing.rules.note")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
