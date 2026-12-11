"use client";

import { iaDemo as J } from "@/content/data";
import { useDemo } from "./useDemo";

const DOC_LINES = ["w80", "w60 f", "w70 f", "w90", "w50", "w40 f", "w60 f", "w85", "w55 f", "w75", "w65"];

const jsonHtml = (n: number) =>
  "{\n" +
  J.slice(0, n)
    .map(([k, v], i) => `  <span class="tk">"${k}"</span>: <span class="ts">${v.replace(/</g, "&lt;")}</span>${i < J.length - 1 ? "," : ""}`)
    .join("\n") +
  (n === J.length ? "\n}" : "");

export function IaDemo() {
  const ref = useDemo<HTMLDivElement>(async (el, s, reduced) => {
    const out = el.querySelector<HTMLElement>(".json")!;
    const doc = el.querySelector<HTMLElement>(".doc")!;
    const scan = el.querySelector<HTMLElement>(".scan")!;
    const lines = [...doc.querySelectorAll<HTMLElement>("i")];
    for (;;) {
      out.innerHTML = "{";
      lines.forEach((l) => l.classList.remove("hl"));
      if (reduced) {
        out.innerHTML = jsonHtml(J.length);
        return;
      }
      scan.style.opacity = "1";
      const H = doc.offsetHeight - 20;
      await s.tween(1600, (k) => (scan.style.top = k * H + "px"));
      scan.style.opacity = "0";
      for (let n = 1; n <= J.length; n++) {
        const li = J[n - 1][2];
        if (li >= 0 && lines[li]) lines[li].classList.add("hl");
        out.innerHTML = jsonHtml(n);
        await s.wait(380);
      }
      await s.wait(4000);
    }
  });

  return (
    <div className="scr" ref={ref} aria-hidden="true">
      <div className="ia">
        <div className="doc">
          <div className="dh">
            <b>NF-e</b>
            <span>004.821</span>
          </div>
          {DOC_LINES.map((c, i) => (
            <i key={i} className={c} />
          ))}
          <span className="scan" />
        </div>
        <div className="iar">
          <div className="pipe">
            <span className="chip2">OCR</span>
            <span className="arr">→</span>
            <span className="chip2">LLM</span>
            <span className="arr">→</span>
            <span className="chip2">JSON</span>
          </div>
          <div className="json" />
        </div>
      </div>
    </div>
  );
}
