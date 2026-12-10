"use client";

import { Building2, Globe2, KeyRound, Server, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers";
import { Reveal, SectionHead } from "./shared";

const ITEMS = [
  { key: "f1", Icon: Building2 },
  { key: "f2", Icon: Globe2 },
  { key: "f3", Icon: Server },
  { key: "f4", Icon: KeyRound },
] as const;

export function Scale() {
  const { t } = useApp();
  return (
    <section className="lp-section lp-section--surface" id="scale" aria-labelledby="lp-scale-title">
      <div className="lp-container lp-two-col">
        <Reveal>
          <SectionHead
            eyebrow={t("landing.scale.eyebrow")}
            title={t("landing.scale.heading")}
          />
          <div className="lp-tier-row" style={{ marginTop: 22 }}>
            <span className="lp-chip lp-chip--royal">
              <ShieldCheck size={12} aria-hidden />
              {t("landing.hero.trust1")}
            </span>
            <span className="lp-chip lp-chip--emerald">
              <Globe2 size={12} aria-hidden />
              {t("landing.scale.f2")}
            </span>
          </div>
        </Reveal>

        <div className="lp-grid lp-grid-2" style={{ marginTop: 0 }}>
          {ITEMS.map(({ key, Icon }, index) => (
            <Reveal key={key} delay={index * 60}>
              <div className="lp-card" style={{ padding: 22 }}>
                <div className="lp-icon-tile">
                  <Icon size={19} strokeWidth={1.75} aria-hidden />
                </div>
                <p className="lp-small" style={{ marginTop: 12, color: "var(--text-1)" }}>
                  {t(`landing.scale.${key}`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
