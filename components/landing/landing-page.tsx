"use client";

import { useApp } from "@/components/providers";
import { LandingNav } from "./nav";
import { Hero } from "./hero";
import { Problem } from "./problem";
import { AccessControl } from "./access-control";
import { Platform } from "./platform";
import { HowItWorks } from "./how-it-works";
import { Rules } from "./rules";
import { Intelligence } from "./intelligence";
import { FieldBorrower } from "./field-borrower";
import { Payments } from "./payments";
import { Compliance } from "./compliance";
import { Fair } from "./fair";
import { Dashboards } from "./dashboards";
import { Scale } from "./scale";
import { Faq } from "./faq";
import { Cta } from "./cta";
import { LandingFooter } from "./footer";

export function LandingPage() {
  const { t } = useApp();
  return (
    <div className="lp">
      <a href="#main" className="lp-skip">
        {t("landing.skip")}
      </a>
      <LandingNav />
      <main id="main">
        <Hero />
        <Problem />
        <AccessControl />
        <Platform />
        <HowItWorks />
        <Rules />
        <Intelligence />
        <FieldBorrower />
        <Payments />
        <Compliance />
        <Fair />
        <Dashboards />
        <Scale />
        <Faq />
        <Cta />
      </main>
      <LandingFooter />
    </div>
  );
}
