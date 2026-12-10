"use client";

import { useEffect, useState } from "react";
import { ArrowRight, BadgeCheck, CheckCircle2, FileCheck2, Gauge, HandCoins, Route, Upload } from "lucide-react";
import { useApp } from "@/components/providers";
import { Reveal, SectionHead } from "./shared";

const STEPS = [
  { key: 1, Icon: Upload, tone: "#0b1f3a" },
  { key: 2, Icon: FileCheck2, tone: "#0284c7" },
  { key: 3, Icon: Gauge, tone: "#0a7e72" },
  { key: 4, Icon: Route, tone: "#d98a15" },
  { key: 5, Icon: HandCoins, tone: "#0e7490" },
  { key: 6, Icon: BadgeCheck, tone: "#009b72" },
] as const;

export function HowItWorks() {
  const { t } = useApp();
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setActive((a) => (a % 6) + 1), 2600);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section className="lp-section" id="how" aria-labelledby="lp-how-title">
      <div className="lp-container">
        <Reveal>
          <SectionHead eyebrow={t("landing.how.eyebrow")} title={t("landing.how.heading")} />
        </Reveal>

        {/* Desktop 6-stage connected stepper inspired by the Indian recovery lifecycle */}
        <div
          className="rq-how-rail"
          role="tablist"
          aria-label={t("landing.how.eyebrow")}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {STEPS.map(({ key, tone }) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active === key}
              className="rq-how-rail-btn"
              data-on={active === key}
              style={{ ["--tone" as string]: tone }}
              onClick={() => setActive(key)}
            >
              <span className="rq-how-rail-dot">{key}</span>
              <span className="rq-how-rail-label">{t(`landing.how.${key}.title`)}</span>
            </button>
          ))}
        </div>

        <div className="rq-how" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {STEPS.map(({ key, Icon, tone }, i) => (
            <Reveal key={key} delay={i * 50}>
              <button
                type="button"
                className="rq-how-card"
                data-on={active === key}
                style={{ ["--tone" as string]: tone, width: "100%" }}
                onClick={() => setActive(key)}
              >
                <span className="rq-how-num">0{key}</span>
                <span className="rq-how-tile"><Icon size={23} strokeWidth={2} aria-hidden /></span>
                <strong>{t(`landing.how.${key}.title`)}</strong>
                <p>{t(`landing.how.${key}.body`)}</p>
                {key % 3 !== 0 ? <ArrowRight className="rq-how-arrow" aria-hidden /> : null}
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="rq-how-banner">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 650, color: "var(--text-1)", fontSize: 14.5 }}>
              <CheckCircle2 size={18} style={{ color: "var(--emerald-600)", flex: "none" }} aria-hidden />
              {t("landing.how.note")}
            </span>
            <span className="lp-chip lp-chip--emerald">
              0{active} · {t(`landing.how.${active}.title`)}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
