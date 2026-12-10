"use client";

import Link from "next/link";
import { useApp } from "@/components/providers";
import { Wordmark } from "./logo";
import { LanguageSwitch, ThemeToggle } from "./controls";
import { BOOKING_EMAIL } from "@/lib/landing/config";

export function LandingFooter() {
  const { t } = useApp();

  return (
    <footer className="lp-footer">
      <div className="lp-container">
        <div className="lp-footer-grid">
          <div>
            <Wordmark plate />
            <p className="lp-body" style={{ marginTop: 14, maxWidth: 34 + "ch", fontSize: 15 }}>
              {t("landing.footer.tagline")}
            </p>
            <p className="lp-small" style={{ marginTop: 10, maxWidth: "38ch" }}>
              {t("landing.footer.note")}
            </p>
          </div>

          <div>
            <h4>{t("landing.footer.product")}</h4>
            <ul>
              <li>
                <a href="#platform">{t("landing.nav.platform")}</a>
              </li>
              <li>
                <a href="#access">{t("landing.nav.access")}</a>
              </li>
              <li>
                <a href="#compliance">{t("landing.nav.compliance")}</a>
              </li>
              <li>
                <a href="#faq">{t("landing.faq.eyebrow")}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t("landing.footer.company")}</h4>
            <ul>
              <li>
                <a href="#problem">{t("landing.footer.about")}</a>
              </li>
              <li>
                <Link href="/login">{t("landing.nav.signin")}</Link>
              </li>
              <li>
                <a href={`mailto:${BOOKING_EMAIL}`}>{t("landing.footer.talk")}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t("landing.footer.legal")}</h4>
            <ul>
              <li>
                <Link href="/privacy">{t("landing.footer.privacy")}</Link>
              </li>
              <li>
                <Link href="/terms">{t("landing.footer.terms")}</Link>
              </li>
              <li>
                <a href={`mailto:${BOOKING_EMAIL}`}>{t("landing.footer.contact")}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="lp-footer-bottom">
          <span>{t("landing.footer.rights")}</span>
          <span className="lp-footer-tools">
            <LanguageSwitch />
            <ThemeToggle />
          </span>
        </div>
      </div>
    </footer>
  );
}
