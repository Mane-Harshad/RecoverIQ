"use client";

import { CheckCircle2 } from "lucide-react";
import { useApp } from "@/components/providers";
import { Reveal, SectionHead } from "./shared";
import { SpotFigure } from "./figures";

const CARDS = [
  { key: "1", kind: "clock" },
  { key: "2", kind: "target" },
  { key: "3", kind: "files" },
] as const;

export function Problem() {
  const { t } = useApp();
  return (
    <section className="lp-section lp-section--surface" id="problem">
      <div className="lp-container">
        <Reveal>
          <SectionHead eyebrow={t("landing.problem.eyebrow")} title={t("landing.problem.heading")} />
        </Reveal>
        <div className="lp-grid lp-grid-3">
          {CARDS.map(({ key, kind }, index) => (
            <Reveal key={key} delay={index * 60}>
              <div className="lp-card lp-card--hover" style={{ height: "100%" }}>
                <SpotFigure kind={kind} />
                <h3 className="lp-h3" style={{ marginTop: 18 }}>
                  {t(`landing.problem.${key}.title`)}
                </h3>
                <p className="lp-body" style={{ marginTop: 8, fontSize: 15 }}>
                  {t(`landing.problem.${key}.body`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={180}>
          <p
            className="lp-body"
            style={{ marginTop: 40, textAlign: "center", display: "flex", gap: 8, justifyContent: "center", alignItems: "center" }}
          >
            <CheckCircle2 size={18} style={{ color: "var(--emerald-600)", flex: "none" }} aria-hidden />
            {t("landing.problem.close")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
