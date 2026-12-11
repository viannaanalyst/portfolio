"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/data";
import { markIntroDone, prefersReducedMotion } from "@/lib/motion";

/**
 * Abertura: só "Gabriel", desfoque → foco + brilho, e a folha sobe.
 * O <body> já nasce com a classe "intro" (layout.tsx), que segura as
 * animações de entrada do hero até a folha subir.
 */
export function Intro() {
  const [phase, setPhase] = useState<"show" | "out" | "gone">("show");
  const letters = [...profile.firstName];

  useEffect(() => {
    const body = document.body;
    if (prefersReducedMotion()) {
      body.classList.remove("intro");
      setPhase("gone");
      markIntroDone();
      return;
    }
    const t1 = window.setTimeout(() => setPhase("out"), 2350);
    const t2 = window.setTimeout(() => body.classList.remove("intro"), 2700);
    const t3 = window.setTimeout(() => {
      setPhase("gone");
      markIntroDone();
    }, 3450);
    // Só limpa os timers: no StrictMode (dev) o efeito monta duas vezes e a
    // abertura não pode terminar antes da hora.
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  if (phase === "gone") return null;
  return (
    <div id="intro" className={phase === "out" ? "out" : undefined} aria-hidden="true">
      <div className="sheet">
        <div className="iname">
          <span className="base">
            {letters.map((c, i) => (
              <span key={i} className="ch" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
                {c}
              </span>
            ))}
          </span>
          <span className="shine">
            {letters.map((c, i) => (
              <span key={i} style={{ display: "inline-block" }}>
                {c}
              </span>
            ))}
          </span>
        </div>
        <div className="isub">{profile.introTagline}</div>
      </div>
    </div>
  );
}
