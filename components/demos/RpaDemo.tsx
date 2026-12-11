"use client";

import { rpaDemo as R } from "@/content/data";
import { BrandIcon } from "../Icon";
import { useDemo } from "./useDemo";

export function RpaDemo() {
  const ref = useDemo<HTMLDivElement>(async (el, s, reduced) => {
    const rows = [...el.querySelectorAll<HTMLElement>(".stp")];
    const badge = el.querySelector<HTMLElement>(".okb")!;
    const bar = el.querySelector<HTMLElement>(".pbar i")!;
    const pct = el.querySelector<HTMLElement>(".pct")!;
    for (;;) {
      rows.forEach((r) => {
        r.className = "stp";
        r.querySelector(".tm")!.textContent = "—";
      });
      badge.className = "sp okb";
      badge.textContent = "rodando";
      bar.style.width = "0";
      pct.textContent = "0%";
      await s.wait(reduced ? 0 : 600);
      for (let i = 0; i < rows.length; i++) {
        rows[i].classList.add("run");
        if (!reduced) await s.wait(R.steps[i].ms);
        rows[i].className = "stp ok";
        rows[i].querySelector(".tm")!.textContent = R.steps[i].time;
        const p = Math.round(((i + 1) / rows.length) * 100);
        bar.style.width = p + "%";
        pct.textContent = p + "%";
      }
      badge.className = "sp okb ok";
      badge.textContent = "protocolado";
      if (reduced) return;
      await s.wait(4200);
    }
  });

  return (
    <div className="scr" ref={ref} aria-hidden="true">
      <div className="scr-h">
        <span className="tile">
          <BrandIcon name="playwright" fill="#0a0a0a" />
        </span>
        <span style={{ whiteSpace: "nowrap" }}>{R.title}</span>
        <span className="sp okb">rodando</span>
      </div>
      <div className="url">
        <span className="lock">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        </span>
        <span className="mono">{R.url}</span>
        <span className="mono pct">0%</span>
      </div>
      <div className="pbar">
        <i />
      </div>
      <div className="steps">
        {R.steps.map((st) => (
          <div key={st.label} className="stp">
            <span className="ck">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <span className="nm">{st.label}</span>
            <span className="tm">—</span>
          </div>
        ))}
      </div>
    </div>
  );
}
