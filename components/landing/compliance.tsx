"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  FileText,
  Link2,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { useApp } from "@/components/providers";
import { Reveal, SectionHead } from "./shared";

type Phase = "idle" | "checking" | "ok" | "bad";

const HASHES = ["9f2a…c14e", "41bd…88a0", "c7e1…2b93", "08fa…71cd"];
const HASHES_BROKEN = ["9f2a…c14e", "41bd…88a0", "3f9a…00d1", "08fa…71cd"];

export function Compliance() {
  const { t } = useApp();
  const [phase, setPhase] = useState<Phase>("idle");
  const [checked, setChecked] = useState(0);
  const [broken, setBroken] = useState(false);
  const timers = useRef<number[]>([]);

  function clearTimers() {
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
  }

  useEffect(() => clearTimers, []);

  function verify() {
    clearTimers();
    setChecked(0);
    setPhase("checking");
    const stopAt = broken ? 3 : 4;
    for (let step = 1; step <= stopAt; step += 1) {
      timers.current.push(
        window.setTimeout(() => {
          setChecked(step);
          if (step === stopAt) setPhase(broken ? "bad" : "ok");
        }, step * 140)
      );
    }
  }

  function toggleBreak() {
    clearTimers();
    const next = !broken;
    setBroken(next);
    setChecked(next ? 3 : 0);
    setPhase(next ? "bad" : "idle");
  }

  const entries = ["entry1", "entry2", "entry3", "entry4"];

  function rowState(index: number): "idle" | "checking" | "ok" | "bad" {
    if (phase === "ok") return "ok";
    if (phase === "bad") return index < 2 ? "ok" : index === 2 ? "bad" : "idle";
    if (phase === "checking") {
      if (index < checked - 1) return "ok";
      if (index === checked - 1) return "checking";
    }
    return "idle";
  }

  const statusTone = phase === "ok" ? "ok" : phase === "bad" ? "bad" : "idle";

  return (
    <section className="lp-section lp-section--surface" id="compliance" aria-labelledby="lp-comp-title">
      <div className="lp-container lp-two-col">
        <Reveal>
          <SectionHead eyebrow={t("landing.comp.eyebrow")} title={t("landing.comp.heading")} />

          <div style={{ display: "grid", gap: 20, marginTop: 26 }}>
            {[
              { key: "1", Icon: ShieldCheck },
              { key: "2", Icon: Link2 },
              { key: "3", Icon: FileText },
            ].map(({ key, Icon }) => (
              <div className="lp-fact" key={key}>
                <div className="lp-icon-tile">
                  <Icon size={19} strokeWidth={1.75} aria-hidden />
                </div>
                <div>
                  <strong style={{ fontSize: 15 }}>{t(`landing.comp.${key}.title`)}</strong>
                  <span style={{ fontSize: 14 }}>{t(`landing.comp.${key}.body`)}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="lp-audit">
            <div className="lp-audit-head">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                <Link2 size={14} aria-hidden />
                {t("landing.comp.audit")}
              </span>
              <span className="mono" style={{ fontSize: 10 }}>
                2026-12-02 · 18:04
              </span>
            </div>

            {entries.map((entry, index) => {
              const state = rowState(index);
              return (
                <div className="lp-audit-row" key={entry} data-state={state}>
                  <span className="lp-audit-index">{index + 1}</span>
                  <div className="lp-audit-main">
                    <strong>
                      {index === 2 && broken ? t("landing.comp.entry3") : t(`landing.comp.${entry}`)}
                    </strong>
                    <span className="lp-audit-hash">
                      {broken ? HASHES_BROKEN[index] : HASHES[index]}
                    </span>
                  </div>
                  {state === "ok" ? (
                    <span className="lp-audit-result" data-tone="ok">
                      <CheckCircle2 size={12} aria-hidden />
                      {t("landing.comp.verified")}
                    </span>
                  ) : state === "bad" ? (
                    <span className="lp-audit-result" data-tone="bad">
                      <TriangleAlert size={12} aria-hidden />
                      {t("landing.comp.unverified")}
                    </span>
                  ) : (
                    <span className="lp-audit-result" data-tone="idle">
                      ·
                    </span>
                  )}
                </div>
              );
            })}

            <div className="lp-audit-foot">
              <span className="lp-audit-status" data-tone={statusTone} aria-live="polite">
                {phase === "ok" ? (
                  <>
                    <CheckCircle2 size={15} aria-hidden />
                    {t("landing.comp.intact")}
                  </>
                ) : phase === "bad" ? (
                  <>
                    <TriangleAlert size={15} aria-hidden />
                    {t("landing.comp.broken")}
                  </>
                ) : phase === "checking" ? (
                  <>
                    <Link2 size={15} aria-hidden />
                    {t("landing.comp.verify")}…
                  </>
                ) : (
                  <>
                    <ShieldCheck size={15} aria-hidden />
                    {t("landing.platform.v5.entries")}
                  </>
                )}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button
                  type="button"
                  className="lp-break-toggle"
                  data-on={broken}
                  onClick={toggleBreak}
                  aria-pressed={broken}
                >
                  <span className="lp-switch" aria-hidden />
                  {broken ? t("landing.comp.restore") : t("landing.comp.break")}
                </button>
                <button
                  type="button"
                  className="lp-btn lp-btn-secondary lp-btn-sm"
                  onClick={verify}
                  disabled={phase === "checking"}
                >
                  <ShieldCheck size={14} aria-hidden />
                  {t("landing.comp.verify")}
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
