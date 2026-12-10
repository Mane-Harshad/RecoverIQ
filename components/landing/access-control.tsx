"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  Check,
  Database,
  Eye,
  FileCheck2,
  Lock,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useApp } from "@/components/providers";
import { ROLES, ROLE_BY_ID } from "@/lib/landing/roles";
import { PERMISSIONS } from "@/lib/landing/permissions";
import { MASKING, isMaskedToken, maskLabel } from "@/lib/landing/masking";
import { LANDING_ROLE_IDS, type LandingRoleId, type PermissionGrant } from "@/lib/landing/types";
import { Reveal } from "./shared";

function grantKind(value: PermissionGrant): string {
  if (value === "—") return "none";
  if (value.startsWith("R")) return "R";
  if (value === "W") return "W";
  if (value === "A") return "A";
  return "scope";
}

function scopeLabel(role: LandingRoleId, t: (key: string) => string): string {
  if (role === "borrower") return t("landing.access.sees.loan");
  return t(`landing.access.sees.${ROLE_BY_ID[role].dashboardScope}`);
}

export function AccessControl() {
  const { t, lang, role, setRole } = useApp();
  // Initialize role from localStorage if available, otherwise default to "exec"
  const persistedRole = typeof window !== "undefined" ? localStorage.getItem("rq-role") : null;
  const defaultRole = persistedRole as LandingRoleId || "exec";
  const [currentRole, setCurrentRole] = useState<LandingRoleId>(defaultRole);
  
  // Sync state with context role when it changes
  useEffect(() => {
    setCurrentRole(role as LandingRoleId);
  }, [role]);
  const [changed, setChanged] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  function choose(next: LandingRoleId) {
    if (next === currentRole) return;
    const fields = MASKING.filter((row) => row[currentRole] !== row[next]).map((row) => row.field);
    setChanged(fields);
    setCurrentRole(next);
    // Persist role choice to localStorage
    try { localStorage.setItem("rq-role", next); } catch {}
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setChanged([]), 650);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let target: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") target = (index + 1) % ROLES.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") target = (index - 1 + ROLES.length) % ROLES.length;
    if (event.key === "Home") target = 0;
    if (event.key === "End") target = ROLES.length - 1;
    if (target === null) return;
    event.preventDefault();
    choose(ROLES[target].id);
    buttons.current[target]?.focus();
  }

  const selectedIndex = LANDING_ROLE_IDS.indexOf(currentRole);
  const selected = ROLE_BY_ID[currentRole];
  const canDo = lang === "hi" ? selected.canDoHi : selected.canDo;
  const cannotDo = lang === "hi" ? selected.cannotDoHi : selected.cannotDo;
  const purpose = lang === "hi" ? selected.purposeHi : selected.purpose;
  const scope = lang === "hi" ? selected.scopeHi : selected.scope;
  const visiblePermissions = showAll ? PERMISSIONS : PERMISSIONS.slice(0, 6);

  return (
    <section className="lp-section lp-band" id="access" aria-labelledby="lp-access-title">
      <div className="lp-container">
        <div className="lp-access-head">
          <Reveal>
            <div className="lp-section-head">
              <span className="lp-eyebrow">
                <ShieldCheck size={14} aria-hidden />
                {t("landing.access.eyebrow")}
              </span>
              <h2 className="lp-h2" id="lp-access-title">
                {t("landing.access.heading")}
              </h2>
              <p className="lp-lead">{t("landing.access.support")}</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div
              className="lp-role-seg"
              role="radiogroup"
              aria-label={t("landing.access.choose")}
            >
              {ROLES.map((item, index) => (
                <button
                  key={item.id}
                  ref={(node) => {
                    buttons.current[index] = node;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={currentRole === item.id}
                  tabIndex={currentRole === item.id ? 0 : -1}
                  data-on={currentRole === item.id}
                  onClick={() => choose(item.id)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                >
                  {lang === "hi" ? item.labelHi : item.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="lp-access-grid">
          <Reveal delay={60}>
            <div className="lp-access-card" key={`role-${currentRole}`}>
              <div className="lp-fade-swap">
                <div className="lp-chips">
                  <span className="lp-chip lp-chip--royal">
                    <UserRound size={12} aria-hidden />
                    {lang === "hi" ? selected.labelHi : selected.label}
                  </span>
                </div>
                <h3 className="lp-h3" style={{ marginTop: 14 }}>
                  {scope}
                </h3>
                <p className="lp-access-purpose">{purpose}</p>

                <div className="lp-access-meta">
                  <div>
                    <span>{t("landing.access.scope")}</span>
                    <strong>{scope}</strong>
                  </div>
                  <div>
                    <span>{t("landing.access.sees")}</span>
                    <strong>{scopeLabel(currentRole, t)}</strong>
                  </div>
                </div>

                <div className="lp-access-lists">
                  <div>
                    <div className="lp-access-list-label">
                      <Check size={12} aria-hidden />
                      {t("landing.access.can")}
                    </div>
                    <ul className="lp-access-list">
                      {canDo.map((item) => (
                        <li key={item}>
                          <Check size={13} aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="lp-access-list-label">
                      <Lock size={12} aria-hidden />
                      {t("landing.access.cannot")}
                    </div>
                    <ul className="lp-access-list lp-access-list--no">
                      {cannotDo.map((item) => (
                        <li key={item}>
                          <Lock size={13} aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="lp-access-card" aria-live="polite">
              <div className="lp-mask-head">
                <h3 className="lp-h3">{t("landing.access.preview")}</h3>
                <span className="lp-chip">
                  <Eye size={12} aria-hidden />
                  {lang === "hi" ? selected.labelHi : selected.label}
                </span>
              </div>
              <div key={`mask-${currentRole}`} className="lp-fade-swap">
                {MASKING.map((row) => {
                  const token = row[currentRole];
                  const hidden = isMaskedToken(token);
                  return (
                    <div
                      className="lp-mask-row"
                      key={row.field}
                      data-flash={changed.includes(row.field)}
                    >
                      <span className="lp-mask-field">{lang === "hi" ? row.fieldHi : row.field}</span>
                      <span className="lp-mask-value" data-hidden={hidden}>
                        {hidden ? <Lock size={11} aria-hidden /> : null}
                        {maskLabel(token, lang)}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="lp-mask-note">
                <Lock size={12} aria-hidden />
                {t("landing.access.previewNote")}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="lp-matrix-wrap">
            <div className="lp-matrix-head">
              <div>
                <h3 className="lp-h3">{t("landing.access.matrix")}</h3>
                <span className="lp-small">{t("landing.access.matrixNote")}</span>
              </div>
              <span className="lp-matrix-legend">{t("landing.access.legend")}</span>
            </div>

            <table className="lp-matrix lp-matrix-table">
              <thead>
                <tr>
                  <th scope="col">{t("landing.access.capability")}</th>
                  {ROLES.map((item) => (
                    <th
                      key={item.id}
                      scope="col"
                      data-selected={item.id === currentRole}
                      aria-current={item.id === role ? "true" : undefined}
                    >
                      {lang === "hi" ? item.labelHi : item.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visiblePermissions.map((permission) => (
                  <tr key={permission.id}>
                    <th scope="row">{lang === "hi" ? permission.labelHi : permission.label}</th>
                    {permission.roles.map((value, index) => (
                      <td
                        key={`${permission.id}-${LANDING_ROLE_IDS[index]}`}
                        data-selected={index === selectedIndex}
                      >
                        <span className="lp-grant" data-kind={grantKind(value)}>
                          {value}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="lp-matrix-mobile">
              <div className="lp-matrix-mobile-row" style={{ background: "rgba(220,231,253,0.06)" }}>
                <strong style={{ fontSize: 12 }}>
                  {lang === "hi" ? selected.labelHi : selected.label}
                </strong>
                <span className="lp-small" style={{ color: "var(--lp-band-muted)" }}>
                  {t("landing.access.mobileHint")}
                </span>
              </div>
              {PERMISSIONS.map((permission) => {
                const value = permission.roles[selectedIndex];
                return (
                  <div className="lp-matrix-mobile-row" key={permission.id}>
                    <span style={{ paddingRight: 8 }}>
                      {lang === "hi" ? permission.labelHi : permission.label}
                    </span>
                    <span className="lp-grant" data-kind={grantKind(value)}>
                      {value}
                    </span>
                  </div>
                );
              })}
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", justifyContent: "center" }}>
              <button
                type="button"
                className="lp-btn lp-btn-secondary lp-btn-sm"
                onClick={() => setShowAll((value) => !value)}
                aria-expanded={showAll}
              >
                {showAll ? t("landing.access.showLess") : t("landing.access.showAll")}
              </button>
            </div>
          </div>
        </Reveal>

        <div className="lp-grid lp-grid-3 lp-access-proof">
          {[
            { Icon: Database, title: "p1" },
            { Icon: ArrowLeftRight, title: "p2" },
            { Icon: FileCheck2, title: "p3" },
          ].map(({ Icon, title }, index) => (
            <Reveal key={title} delay={index * 60}>
              <div className="lp-card">
                <div className="lp-icon-tile">
                  <Icon size={20} strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="lp-h3" style={{ marginTop: 16 }}>
                  {t(`landing.access.${title}.title`)}
                </h3>
                <p className="lp-small" style={{ marginTop: 7 }}>
                  {t(`landing.access.${title}.body`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="lp-access-try">
          {t("landing.access.try")}
          <Link href="/login">{t("landing.access.tryLink")}</Link>
        </p>
      </div>
    </section>
  );
}
