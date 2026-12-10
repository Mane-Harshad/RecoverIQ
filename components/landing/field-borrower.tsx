"use client";

import { CheckCircle2, Lock, WifiOff } from "lucide-react";
import { useApp } from "@/components/providers";
import { Reveal, SectionHead } from "./shared";

export function FieldBorrower() {
  const { t } = useApp();
  return (
    <section className="lp-section lp-section--surface" id="field" aria-labelledby="lp-field-title">
      <div className="lp-container">
        <Reveal>
          <SectionHead
            eyebrow={t("landing.field.eyebrow")}
            title={t("landing.field.heading")}
          />
        </Reveal>

        <div className="lp-phones">
          <Reveal delay={60}>
            <div className="lp-phone-panel">
              <div className="lp-phone">
                <div className="lp-phone-screen">
                  <div className="lp-phone-notch" />
                  <span className="lp-phone-kicker">{t("landing.platform.v3.brief")}</span>
                  <h4>{t("landing.rules.sma1")}</h4>
                  <div className="lp-phone-line">
                    <span>{t("landing.platform.v3.lang")}</span>
                    <strong>ಕನ್ನಡ</strong>
                  </div>
                  <div className="lp-phone-line">
                    <span>{t("landing.platform.v3.promise")}</span>
                    <strong>₹5,000</strong>
                  </div>
                  <div className="lp-phone-line">
                    <span>{t("landing.platform.v3.hostility")}</span>
                    <strong>—</strong>
                  </div>
                  <div className="lp-phone-line">
                    <span>DPD</span>
                    <strong>47</strong>
                  </div>
                  <span className="lp-offline">
                    <WifiOff size={11} aria-hidden />
                    {t("landing.platform.v3.offline")}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="lp-h3">{t("landing.field.agent.title")}</h3>
                <ul className="lp-bullets">
                  <li>
                    <CheckCircle2 size={15} aria-hidden />
                    {t("landing.field.agent.b1")}
                  </li>
                  <li>
                    <CheckCircle2 size={15} aria-hidden />
                    {t("landing.field.agent.b2")}
                  </li>
                  <li>
                    <CheckCircle2 size={15} aria-hidden />
                    {t("landing.field.agent.b3")}
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="lp-phone-panel">
              <div className="lp-phone">
                <div className="lp-phone-screen">
                  <div className="lp-phone-notch" />
                  <span className="lp-phone-kicker">{t("landing.field.secure")}</span>
                  <h4>{t("borrower.title")}</h4>
                  <div className="lp-phone-amount">
                    <span>{t("landing.field.amountDue")}</span>
                    <strong>₹12,400</strong>
                  </div>
                  <div className="lp-phone-line">
                    <span>{t("landing.field.principal")}</span>
                    <strong>₹9,850</strong>
                  </div>
                  <div className="lp-phone-line">
                    <span>{t("landing.field.interest")}</span>
                    <strong>₹2,310</strong>
                  </div>
                  <div className="lp-phone-line">
                    <span>{t("landing.field.penal")}</span>
                    <strong>₹240</strong>
                  </div>
                  <span className="lp-small" style={{ display: "inline-flex", gap: 5, alignItems: "center", marginTop: 8 }}>
                    <Lock size={10} aria-hidden />
                    {t("landing.hero.caseLabel")}
                  </span>
                  <div className="lp-phone-actions">
                    <span>{t("landing.field.pay")}</span>
                    <span>{t("landing.field.promise")}</span>
                    <span>{t("landing.field.callback")}</span>
                    <span>{t("landing.field.dispute")}</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="lp-h3">{t("landing.field.borrower.title")}</h3>
                <ul className="lp-bullets">
                  <li>
                    <CheckCircle2 size={15} aria-hidden />
                    {t("landing.field.borrower.b1")}
                  </li>
                  <li>
                    <CheckCircle2 size={15} aria-hidden />
                    {t("landing.field.borrower.b2")}
                  </li>
                  <li>
                    <CheckCircle2 size={15} aria-hidden />
                    {t("landing.field.borrower.b3")}
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
