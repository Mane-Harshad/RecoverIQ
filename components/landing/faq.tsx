"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useApp } from "@/components/providers";
import { Reveal, SectionHead } from "./shared";

const QUESTIONS = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

export function Faq() {
  const { t } = useApp();
  const [open, setOpen] = useState<string | null>("q1");

  return (
    <section className="lp-section" id="faq" aria-labelledby="lp-faq-title">
      <div className="lp-container">
        <Reveal>
          <SectionHead eyebrow={t("landing.faq.eyebrow")} title={t("landing.faq.heading")} />
        </Reveal>

        <Reveal delay={80}>
          <div className="lp-faq">
            {QUESTIONS.map((key) => {
              const expanded = open === key;
              const id = `faq-panel-${key}`;
              return (
                <div className="lp-faq-item" key={key}>
                  <h3 style={{ margin: 0 }}>
                    <button
                      type="button"
                      className="lp-faq-q"
                      id={`faq-q-${key}`}
                      aria-expanded={expanded}
                      aria-controls={id}
                      onClick={() => setOpen(expanded ? null : key)}
                    >
                      {t(`landing.faq.${key}`)}
                      <Plus size={20} aria-hidden />
                    </button>
                  </h3>
                  {expanded ? (
                    <div className="lp-faq-a" id={id} role="region" aria-labelledby={`faq-q-${key}`}>
                      {t(`landing.faq.a${key.slice(1)}`)}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
