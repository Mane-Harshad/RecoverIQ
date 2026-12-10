"use client";

import { EyeOff, MessageSquareText, Trophy } from "lucide-react";
import { useApp } from "@/components/providers";
import { Reveal, SectionHead } from "./shared";

const CARDS = [
  { key: "1", Icon: EyeOff },
  { key: "2", Icon: MessageSquareText },
  { key: "3", Icon: Trophy },
] as const;

export function Fair() {
  const { t } = useApp();
  return (
    <section className="lp-section" id="fair" aria-labelledby="lp-fair-title">
      <div className="lp-container">
        <Reveal>
          <SectionHead eyebrow={t("landing.fair.eyebrow")} title={t("landing.fair.heading")} />
        </Reveal>
        <div className="lp-grid lp-grid-3">
          {CARDS.map(({ key, Icon }, index) => (
            <Reveal key={key} delay={index * 60}>
              <div className="lp-card lp-card--hover" style={{ height: "100%" }}>
                <div className="lp-icon-tile">
                  <Icon size={20} strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="lp-h3" style={{ marginTop: 18 }}>
                  {t(`landing.fair.${key}.title`)}
                </h3>
                <p className="lp-small" style={{ marginTop: 8 }}>
                  {t(`landing.fair.${key}.body`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
