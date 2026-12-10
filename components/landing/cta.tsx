"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, Info, Layers, Lock, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers";
import { authenticate, DEMO, landingFor, startSession, type StaffRole } from "@/lib/session";
import { Reveal } from "./shared";
import { MiniFigure } from "./figures";

type DemoKind = "banker" | "borrower" | "admin";
const BANKER_ROLES: StaffRole[] = ["agent", "l2", "l1", "exec"];

export function Cta() {
  const { t, setRole } = useApp();
  const router = useRouter();
  const [peek, setPeek] = useState<DemoKind>("banker");
  const [bankerRole, setBankerRole] = useState<StaffRole>("agent");

  function enter(kind: DemoKind, chosenRole?: StaffRole) {
    if (kind === "banker") {
      const r = chosenRole ?? bankerRole;
      const d = DEMO[r];
      const res = authenticate(d.email, d.password, r);
      if (res.ok) {
        setRole(r);
        startSession(res.account, r);
        router.push(landingFor(res.account, r));
      }
      return;
    }
    const d = DEMO[kind];
    const res = authenticate(d.email, d.password);
    if (res.ok) {
      startSession(res.account);
      router.push(landingFor(res.account));
    }
  }

  return (
    <section className="lp-section" id="start" aria-labelledby="lp-demo-title">
      <div className="lp-container">
        <Reveal>
          <span className="lp-eyebrow">{t("demo.eyebrow")}</span>
          <h2 className="lp-h2" id="lp-demo-title" style={{ marginTop: 12 }}>
            {t("demo.heading")}
          </h2>
          <p className="lp-lead">{t("demo.support")}</p>
        </Reveal>

        <div className="rq-demo-grid">
          {/* Banker role-locked demo card */}
          <Reveal delay={0}>
            <div
              className="rq-demo-card"
              data-active={peek === "banker"}
              onMouseEnter={() => setPeek("banker")}
              onClick={() => setPeek("banker")}
            >
              <MiniFigure kind="banker" />
              <h3>{t("demo.banker.title")}</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                {BANKER_ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPeek("banker");
                      setBankerRole(r);
                    }}
                    style={{
                      padding: "6px 8px",
                      borderRadius: 8,
                      border: `1px solid ${bankerRole === r ? "var(--royal-600)" : "var(--line)"}`,
                      background: bankerRole === r ? "var(--ice-100)" : "var(--paper)",
                      color: bankerRole === r ? "var(--royal-600)" : "var(--text-2)",
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    {t(`role.${r}`)}
                  </button>
                ))}
              </div>
              <ul>
                <li>{t("demo.banker.p1")}</li>
                <li>{t("demo.banker.p2")}</li>
                <li>{t("demo.banker.p3")}</li>
              </ul>
              <button
                type="button"
                className="rq-btn rq-btn-primary"
                onClick={(e) => {
                  e.stopPropagation();
                  enter("banker", bankerRole);
                }}
              >
                {t("auth.demo.enterRole", { role: t(`role.${bankerRole}`) })}
                <ArrowRight size={15} aria-hidden />
              </button>
            </div>
          </Reveal>

          {/* Borrower demo card */}
          <Reveal delay={70}>
            <div
              className="rq-demo-card"
              data-active={peek === "borrower"}
              onMouseEnter={() => setPeek("borrower")}
              onClick={() => setPeek("borrower")}
            >
              <MiniFigure kind="borrower" />
              <h3>{t("demo.borrower.title")}</h3>
              <ul>
                <li>{t("demo.borrower.p1")}</li>
                <li>{t("demo.borrower.p2")}</li>
                <li>{t("demo.borrower.p3")}</li>
              </ul>
              <button
                type="button"
                className="rq-btn rq-btn-green"
                onClick={(e) => {
                  e.stopPropagation();
                  enter("borrower");
                }}
              >
                {t("demo.borrower.cta")}
                <ArrowRight size={15} aria-hidden />
              </button>
            </div>
          </Reveal>

          {/* Admin demo card */}
          <Reveal delay={140}>
            <div
              className="rq-demo-card"
              data-active={peek === "admin"}
              onMouseEnter={() => setPeek("admin")}
              onClick={() => setPeek("admin")}
            >
              <MiniFigure kind="admin" />
              <h3>{t("demo.admin.title")}</h3>
              <ul>
                <li>{t("demo.admin.p1")}</li>
                <li>{t("demo.admin.p2")}</li>
                <li>{t("demo.admin.p3")}</li>
              </ul>
              <button
                type="button"
                className="rq-btn rq-btn-pink"
                onClick={(e) => {
                  e.stopPropagation();
                  enter("admin");
                }}
              >
                {t("demo.admin.cta")}
                <ArrowRight size={15} aria-hidden />
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="rq-peek" aria-live="polite">
            <div className="rq-peek-head">
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span className="lp-chip lp-chip--royal">
                  <Eye size={12} aria-hidden />
                  {t("demo.peek.label")}
                </span>
                <strong style={{ fontSize: 15, color: "var(--text-1)" }}>
                  {peek === "banker" ? `${t("demo.banker.title")} · ${t(`role.${bankerRole}`)}` : t(`demo.${peek}.title`)}
                </strong>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <div className="seg" role="tablist" aria-label={t("demo.peek.label")}>
                  {(["banker", "borrower", "admin"] as DemoKind[]).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      role="tab"
                      aria-selected={peek === kind}
                      data-on={peek === kind}
                      onClick={() => setPeek(kind)}
                    >
                      {t(`demo.${kind}.title`)}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="rq-btn rq-btn-primary rq-btn-sm"
                  onClick={() => enter(peek)}
                >
                  {t("demo.peek.open")}
                  <ArrowRight size={13} aria-hidden />
                </button>
              </div>
            </div>

            <div className="rq-peek-body">
              <div className="rq-peek-stat">
                <span>
                  <Layers size={11} style={{ display: "inline", verticalAlign: -1, marginRight: 5 }} aria-hidden />
                  {t("demo.peek.screens")}
                </span>
                <strong>{t(`demo.peek.${peek}.screens`)}</strong>
                <small>{t(`demo.peek.${peek}.screensNote`)}</small>
              </div>
              <div className="rq-peek-stat">
                <span>
                  <Lock size={11} style={{ display: "inline", verticalAlign: -1, marginRight: 5 }} aria-hidden />
                  {t("demo.peek.masking")}
                </span>
                <strong>{t(`demo.peek.${peek}.masking`)}</strong>
                <small>{t(`demo.peek.${peek}.maskingNote`)}</small>
              </div>
              <div className="rq-peek-stat">
                <span>
                  <ShieldCheck size={11} style={{ display: "inline", verticalAlign: -1, marginRight: 5 }} aria-hidden />
                  {t("demo.peek.actions")}
                </span>
                <strong>{t(`demo.peek.${peek}.actions`)}</strong>
                <small>{t(`demo.peek.${peek}.actionsNote`)}</small>
              </div>
            </div>
          </div>

          <p
            className="lp-small"
            style={{
              marginTop: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 7,
              textAlign: "center",
            }}
          >
            <Info size={14} style={{ color: "var(--royal-600)", flex: "none" }} aria-hidden />
            {t("demo.storageNote")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
