"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Link2,
  ListOrdered,
  Lock,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Upload,
  WifiOff,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers";
import { MODULES, MODULE_BY_ID } from "@/lib/landing/modules";
import { TAB_GROUPS, type TabGroupId } from "@/lib/landing/types";
import { TierChip } from "@/components/ui";
import { Reveal, SectionHead } from "./shared";

const TAB_KEYS: Record<TabGroupId, string> = {
  1: "landing.platform.tab1",
  2: "landing.platform.tab2",
  3: "landing.platform.tab3",
  4: "landing.platform.tab4",
  5: "landing.platform.tab5",
};

function UploadVisual() {
  const { t } = useApp();
  return (
    <div>
      <div className="lp-upload-stat">
        <div>
          <span>{t("landing.platform.v1.loaded")}</span>
          <strong style={{ color: "var(--emerald-600)" }}>1,284</strong>
        </div>
        <div>
          <span>{t("landing.platform.v1.rejected")}</span>
          <strong style={{ color: "var(--crimson)" }}>12</strong>
        </div>
        <div>
          <span>{t("landing.platform.v1.dupes")}</span>
          <strong>0</strong>
        </div>
      </div>
      <div className="lp-product-story" style={{ marginTop: 16 }}>
        <div className="lp-small" style={{ fontWeight: 650, color: "var(--text-1)", marginBottom: 4 }}>
          {t("landing.platform.v1.storyTitle")}
        </div>
        {t("landing.hero.story")}
      </div>
    </div>
  );
}

function QueueVisual() {
  const { t } = useApp();
  const rows = [
    { tier: 1 as const, reason: t("landing.platform.v2.reason1"), score: 82 },
    { tier: 1 as const, reason: t("landing.platform.v2.reason2"), score: 78 },
    { tier: 2 as const, reason: t("landing.platform.v2.reason3"), score: 61 },
    { tier: 3 as const, reason: t("landing.platform.v2.reason1"), score: 38 },
  ];
  return (
    <div>
      <div className="lp-mask-head">
        <h3>{t("landing.platform.v2.queue")}</h3>
        <span className="lp-chip lp-chip--plum">
          <Sparkles size={11} aria-hidden />
          {t("landing.platform.ai")}
        </span>
      </div>
      {rows.map((row, index) => (
        <div className="lp-queue-row" key={`${row.score}-${index}`}>
          <span className="lp-queue-rank">{index + 1}</span>
          <div className="lp-queue-main">
            <strong>{`Loan 44${17 + index} · ₹${(48 + index * 12).toFixed(0)},400`}</strong>
            <span>{row.reason}</span>
          </div>
          <TierChip tier={row.tier} showLabel={false} />
        </div>
      ))}
    </div>
  );
}

function AgentVisual() {
  const { t } = useApp();
  return (
    <div className="lp-phone" style={{ maxWidth: 220 }}>
      <div className="lp-phone-screen" style={{ minHeight: 340 }}>
        <div className="lp-phone-notch" />
        <span className="lp-phone-kicker">{t("landing.platform.v3.brief")}</span>
        <h4>{t("landing.hero.caseLabel")}</h4>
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
          <span>SMA-1 · 47 DPD</span>
          <strong>2.1 km</strong>
        </div>
        <span className="lp-offline">
          <WifiOff size={11} aria-hidden />
          {t("landing.platform.v3.offline")}
        </span>
      </div>
    </div>
  );
}

function PaymentVisual() {
  const { t } = useApp();
  return (
    <div>
      <h3>{t("landing.pay.heading")}</h3>
      <div className="lp-pay-row">
        <div>
          <strong>{t("landing.platform.v4.payment")}</strong>
          <small>UPI · 08 Dec, 10:42</small>
        </div>
        <span className="lp-chip lp-chip--emerald">
          <CheckCircle2 size={11} aria-hidden />
          {t("landing.platform.v4.paid")}
        </span>
      </div>
      <div className="lp-pay-row">
        <div>
          <strong>{t("landing.platform.v4.promise")}</strong>
          <small>20 Nov · {t("landing.pay.s2")}</small>
        </div>
        <span className="lp-chip lp-chip--emerald">
          <CheckCircle2 size={11} aria-hidden />
          {t("landing.platform.v4.kept")}
        </span>
      </div>
      <div className="lp-small" style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 10 }}>
        <Lock size={12} aria-hidden />
        {t("landing.hero.trust3")}
      </div>
    </div>
  );
}

function ChainVisual() {
  const { t } = useApp();
  const [state, setState] = useState<"idle" | "checking" | "ok">("idle");
  useEffect(() => {
    if (state !== "checking") return;
    const id = window.setTimeout(() => setState("ok"), 900);
    return () => window.clearTimeout(id);
  }, [state]);
  return (
    <div>
      <div className="lp-mask-head">
        <h3>{t("landing.comp.audit")}</h3>
        <span className="lp-chip">{t("landing.platform.v5.entries")}</span>
      </div>
      <div className="lp-chain-mini">
        {["9f2a…c14e", "41bd…88a0", "c7e1…2b93", "08fa…71cd"].map((hash, index) => (
          <div key={hash}>
            <Link2 size={12} aria-hidden />
            <span>{`${index + 1} · ${hash}`}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
        <button
          type="button"
          className="lp-btn lp-btn-secondary lp-btn-sm"
          onClick={() => setState("checking")}
        >
          <ShieldCheck size={14} aria-hidden />
          {t("landing.platform.v5.verify")}
        </button>
        {state === "ok" ? (
          <span className="lp-chip lp-chip--emerald">
            <CheckCircle2 size={11} aria-hidden />
            {t("landing.platform.v5.intact")}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function TabVisual({ tab }: { tab: TabGroupId }) {
  if (tab === 1) return <UploadVisual />;
  if (tab === 2) return <QueueVisual />;
  if (tab === 3) return <AgentVisual />;
  if (tab === 4) return <PaymentVisual />;
  return <ChainVisual />;
}

export function Platform() {
  const { t, lang } = useApp();
  const [tab, setTab] = useState<TabGroupId>(1);
  const [drawerId, setDrawerId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const drawer = drawerId ? MODULE_BY_ID[drawerId] : null;
  const modules = MODULES.filter((module) => module.tabGroup === tab);
  const features = drawer
    ? drawer.drawerFeatures.filter((feature) => {
        const text = `${feature.id} ${feature.text} ${feature.textHi}`.toLowerCase();
        return text.includes(query.trim().toLowerCase());
      })
    : [];

  useEffect(() => {
    if (!drawer) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    searchRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerId(null);
        return;
      }
      if (event.key !== "Tab") return;
      const node = dialogRef.current;
      if (!node) return;
      const focusable = node.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [drawer]);

  function onTabKey(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let target: number | null = null;
    if (event.key === "ArrowRight") target = (index + 1) % TAB_GROUPS.length;
    if (event.key === "ArrowLeft") target = (index - 1 + TAB_GROUPS.length) % TAB_GROUPS.length;
    if (event.key === "Home") target = 0;
    if (event.key === "End") target = TAB_GROUPS.length - 1;
    if (target === null) return;
    event.preventDefault();
    setTab(TAB_GROUPS[target].id);
    setQuery("");
    tabRefs.current[target]?.focus();
  }

  return (
    <section className="lp-section lp-section--surface" id="platform" aria-labelledby="lp-platform-title">
      <div className="lp-container">
        <Reveal>
          <SectionHead
            eyebrow={t("landing.platform.eyebrow")}
            title={t("landing.platform.heading")}
            support={t("landing.platform.support")}
          />
        </Reveal>

        <div className="lp-tabs" role="tablist" aria-label={t("landing.platform.eyebrow")}>
          {TAB_GROUPS.map((group, index) => (
            <button
              key={group.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`lp-tab-${group.id}`}
              aria-selected={tab === group.id}
              aria-controls={`lp-tabpanel-${group.id}`}
              tabIndex={tab === group.id ? 0 : -1}
              data-on={tab === group.id}
              onClick={() => {
                setTab(group.id);
                setQuery("");
              }}
              onKeyDown={(event) => onTabKey(event, index)}
            >
              {t(TAB_KEYS[group.id])}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`lp-tabpanel-${tab}`}
          aria-labelledby={`lp-tab-${tab}`}
          className="lp-platform-grid"
        >
          <div className="lp-module-list">
            {modules.map((module) => (
              <div className="lp-module" key={module.id}>
                <div className="lp-module-top">
                  <div>
                    <span className="lp-module-id">{module.id}</span>
                    <h3>{lang === "hi" ? module.titleHi : module.title}</h3>
                  </div>
                </div>
                <p>{lang === "hi" ? module.oneLineHi : module.oneLine}</p>
                <button
                  type="button"
                  className="lp-module-features"
                  onClick={() => {
                    setDrawerId(module.id);
                    setQuery("");
                  }}
                >
                  {t("landing.platform.seeFeatures")}
                  <ArrowRight size={13} aria-hidden />
                </button>
              </div>
            ))}
          </div>

          <div className="lp-platform-visual" key={`visual-${tab}`}>
            <TabVisual tab={tab} />
          </div>
        </div>

        <p className="lp-counter">{t("landing.platform.counter")}</p>
      </div>

      {drawer ? (
        <>
          <div
            className="lp-drawer-overlay"
            onClick={() => setDrawerId(null)}
            aria-hidden="true"
          />
          <div
            className="lp-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lp-drawer-title"
            ref={dialogRef}
          >
            <div className="lp-drawer-head">
              <div className="lp-drawer-head-top">
                <div>
                  <span className="lp-module-id">{drawer.id}</span>
                  <h2 id="lp-drawer-title">
                    {lang === "hi" ? drawer.titleHi : drawer.title}
                  </h2>
                </div>
                <button
                  type="button"
                  className="lp-icon-btn"
                  aria-label={t("landing.platform.close")}
                  onClick={() => setDrawerId(null)}
                >
                  <X size={19} />
                </button>
              </div>
              <div className="lp-drawer-search">
                <Search size={16} aria-hidden />
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("landing.platform.search")}
                  aria-label={t("landing.platform.search")}
                />
              </div>
              <p className="lp-small" style={{ margin: "10px 0 0" }}>
                {drawer.drawerFeatures.length} {t("landing.platform.features")}
              </p>
            </div>
            <div className="lp-drawer-list">
              {features.map((feature) => (
                <div className="lp-drawer-item" key={feature.id}>
                  <code>{feature.id}</code>
                  <span>{lang === "hi" ? feature.textHi : feature.text}</span>
                </div>
              ))}
              {features.length === 0 ? (
                <p className="lp-small" style={{ padding: "16px 0" }}>
                  {t("landing.platform.noResults")}
                </p>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
}

export const PLATFORM_ICONS = { Upload, ListOrdered, Smartphone, CreditCard, ShieldCheck };
