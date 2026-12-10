"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Landmark,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from "lucide-react";
import { useApp } from "@/components/providers";
import { ClassBadge, TierChip } from "@/components/ui";
import { Reveal } from "./shared";
import { HeroScene } from "./figures";

export function Hero() {
  const { t } = useApp();
  return (
    <section className="lp-hero" id="top" aria-labelledby="lp-hero-title">
      <div className="lp-container lp-hero-grid">
        <div>
          <Reveal>
            <span className="lp-eyebrow">
              <Landmark size={14} aria-hidden />
              {t("landing.hero.eyebrow")}
            </span>
            <h1 className="lp-h1" id="lp-hero-title">
              {t("landing.hero.title")}
            </h1>
            <p className="lp-lead">{t("landing.hero.support")}</p>
          </Reveal>
          <Reveal delay={60}>
            <div className="lp-actions">
              <a href="#start" className="lp-btn lp-btn-primary">
                {t("landing.nav.book")}
                <ArrowRight size={17} aria-hidden />
              </a>
              <Link href="/login" className="lp-btn lp-btn-secondary">
                {t("landing.hero.explore")}
              </Link>
            </div>
            <div className="lp-trust">
              <span className="lp-trust-item">
                <ShieldCheck size={16} aria-hidden />
                {t("landing.hero.trust1")}
              </span>
              <span className="lp-trust-item">
                <Lock size={16} aria-hidden />
                {t("landing.hero.trust2")}
              </span>
              <span className="lp-trust-item">
                <CheckCircle2 size={16} aria-hidden />
                {t("landing.hero.trust3")}
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <figure className="lp-product-wrap" aria-label={t("landing.hero.visualAlt")}>
            <HeroScene />
            <div style={{ height: 18 }} />
            <div className="lp-product">
              <div className="lp-product-top">
                <div>
                  <div className="lp-small mono">
                    {t("landing.hero.caseLabel")}
                  </div>
                  <div className="lp-chips" style={{ marginTop: 8 }}>
                    <ClassBadge cls="SMA-1" />
                    <TierChip tier={1} />
                  </div>
                </div>
              </div>

              <p className="lp-product-story">{t("landing.hero.story")}</p>

              <div className="lp-product-score">
                <div className="lp-score-num" aria-label={`78 / 100`}>
                  78
                </div>
                <div>
                  <div className="lp-small" style={{ fontWeight: 650, color: "var(--text-1)" }}>
                    {t("landing.hero.score")}
                  </div>
                  <div className="lp-reasons">
                    <span>
                      <TrendingDown size={12} aria-hidden />
                      {t("landing.hero.reason1")}
                    </span>
                    <span>
                      <TrendingDown size={12} aria-hidden />
                      {t("landing.hero.reason2")}
                    </span>
                    <span>
                      <TrendingDown size={12} aria-hidden />
                      {t("landing.hero.reason3")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lp-cure">
                <CalendarClock size={15} aria-hidden />
                {t("landing.hero.cure")}
              </div>

            </div>
            <div className="rq-hero-badges">
              <span><Sparkles size={13} aria-hidden /> {t("landing.hero.ai")}</span>
              <span><CheckCircle2 size={13} aria-hidden /> {t("landing.hero.payment")}</span>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
