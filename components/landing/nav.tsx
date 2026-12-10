"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Wordmark } from "./logo";
import { Menu, X } from "lucide-react";
import { useApp } from "@/components/providers";
import { LanguageSwitch, ThemeToggle } from "@/components/landing/controls";

const LINKS = [
  { href: "#platform", key: "landing.nav.platform" },
  { href: "#access", key: "landing.nav.access" },
  { href: "#compliance", key: "landing.nav.compliance" },
  { href: "#how", key: "landing.nav.how" },
] as const;

export function LandingNav() {
  const { t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="lp-nav" data-scrolled={scrolled}>
        <div className="lp-container lp-nav-inner">
          <Wordmark />
          <nav className="lp-nav-links" aria-label={t("landing.dots.label")}>
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="lp-navlink">
                {t(link.key)}
              </a>
            ))}
          </nav>
          <div className="lp-nav-actions">
            <LanguageSwitch />
            <ThemeToggle />
            <Link href="/login" className="lp-btn lp-btn-ghost lp-btn-sm">
              {t("landing.nav.signin")}
            </Link>
            <a href="#start" className="lp-btn lp-btn-primary lp-btn-sm">
              {t("landing.nav.book")}
            </a>
            <button
              type="button"
              className="lp-icon-btn lp-menu-btn"
              aria-expanded={open}
              aria-controls="lp-mobile-menu"
              aria-label={open ? t("landing.nav.close") : t("landing.nav.menu")}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="lp-mobile-sheet" id="lp-mobile-menu">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {t(link.key)}
            </a>
          ))}
          <Link href="/login" onClick={() => setOpen(false)}>
            {t("landing.nav.signin")}
          </Link>
          <a href="#start" className="lp-btn lp-btn-primary" onClick={() => setOpen(false)}>
            {t("landing.nav.book")}
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 4px 0" }}>
            <LanguageSwitch />
            <ThemeToggle />
          </div>
        </div>
      ) : null}
    </>
  );
}
