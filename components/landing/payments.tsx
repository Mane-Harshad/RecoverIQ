"use client";

import { ArrowRight, CheckCircle2, ClipboardCheck, Clock4, FileCheck2, Fingerprint, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers";
import { Reveal } from "./shared";

const FACTS = [
  { key: "f1", Icon: FileCheck2 },
  { key: "f2", Icon: Fingerprint },
  { key: "f3", Icon: ClipboardCheck },
] as const;

export function Payments() {
  const { t } = useApp();
  return (
    <section className="lp-section" id="payments" aria-labelledby="lp-pay-title">
      <div className="lp-container">
        <Reveal>
          <div className="lp-card lp-pay-card">
            <div>
              <span className="lp-eyebrow">{t("landing.pay.eyebrow")}</span>
              <h2 className="lp-h2" id="lp-pay-title">
                {t("landing.pay.heading")}
              </h2>
              <p className="lp-lead" style={{ marginTop: 14 }}>
                {t("landing.pay.support")}
              </p>

              <div className="lp-track">
                <span className="lp-track-step">
                  <Clock4 size={15} aria-hidden />
                  {t("landing.pay.s1")}
                </span>
                <ArrowRight className="lp-track-arrow" size={17} aria-hidden />
                <span className="lp-track-step" data-state="done">
                  <ShieldCheck size={15} aria-hidden />
                  {t("landing.pay.s2")}
                </span>
                <ArrowRight className="lp-track-arrow" size={17} aria-hidden />
                <span className="lp-track-step" data-state="done">
                  <CheckCircle2 size={15} aria-hidden />
                  {t("landing.pay.s3")}
                </span>
              </div>
            </div>

            <div className="lp-fact-list">
              {FACTS.map(({ key, Icon }) => (
                <div className="lp-fact" key={key}>
                  <div className="lp-icon-tile">
                    <Icon size={18} strokeWidth={1.75} aria-hidden />
                  </div>
                  <div>
                    <strong>{t(`landing.pay.${key}`)}</strong>
                    <span>{t(`landing.pay.${key}b`)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
