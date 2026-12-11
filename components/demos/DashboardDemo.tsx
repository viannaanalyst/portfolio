"use client";

import { dashboardDemo as D } from "@/content/data";
import { easeOutCubic } from "@/lib/motion";
import { useDemo } from "./useDemo";

export function DashboardDemo() {
  const ref = useDemo<HTMLDivElement>(async (el, s, reduced) => {
    const bars = [...el.querySelectorAll<HTMLElement>(".bars2 i")];
    const k1 = el.querySelector<HTMLElement>("[data-k1]")!;
    const k2 = el.querySelector<HTMLElement>("[data-k2]")!;
    const k2b = el.querySelector<HTMLElement>(".prog i")!;
    const line = el.querySelector<SVGPathElement>(".plot path")!;
    const L = line.getTotalLength();
    const money = (v: number) => "R$ " + v.toFixed(2).replace(".", ",") + " mi";
    const count = (e: HTMLElement, to: number, f: (v: number) => string, d: number) =>
      s.tween(d, (k) => (e.textContent = f(to * easeOutCubic(k))));

    for (;;) {
      bars.forEach((b) => (b.style.height = "0"));
      line.style.transition = "none";
      line.style.strokeDasharray = String(L);
      line.style.strokeDashoffset = String(L);
      k2b.style.transition = "none";
      k2b.style.width = "0";
      k1.textContent = "R$ 0";
      k2.textContent = "0%";
      await s.wait(400);
      if (reduced) {
        bars.forEach((b, i) => (b.style.height = D.values[i] + "%"));
        line.style.strokeDashoffset = "0";
        k2b.style.width = D.goal + "%";
        k1.textContent = money(D.revenue);
        k2.textContent = D.goal + "%";
        return;
      }
      bars.forEach((b, i) => s.later(() => (b.style.height = D.values[i] + "%"), i * 70));
      line.style.transition = "stroke-dashoffset 1.8s ease .3s";
      line.style.strokeDashoffset = "0";
      k2b.style.transition = "width 1.4s cubic-bezier(.22,1,.36,1)";
      k2b.style.width = D.goal + "%";
      void count(k1, D.revenue, money, 1400);
      await count(k2, D.goal, (v) => Math.round(v) + "%", 1400);
      await s.wait(4500);
    }
  });

  return (
    <div className="scr" ref={ref} aria-hidden="true">
      <div className="scr-h">
        {D.title}
        <span className="sp chip2">{D.period}</span>
      </div>
      <div className="dmain">
        <div className="kp">
          <small>Faturamento</small>
          <b data-k1="">R$ 0</b>
          <div className="dl">▲ 12,4% vs. nov</div>
        </div>
        <div className="kp">
          <small>Meta do time</small>
          <b data-k2="">0%</b>
          <div className="prog">
            <i />
          </div>
        </div>
        <div className="chart">
          <div className="ct">
            <span>Receita por mês</span>
            <span className="mono">R$ mil</span>
          </div>
          <div className="plot">
            <div className="bars2">
              {D.months.map((m, i) => (
                <i key={m} className={i === D.months.length - 1 ? "hi" : undefined} />
              ))}
            </div>
            <svg viewBox="0 0 300 100" preserveAspectRatio="none">
              <path d="M12 78 C40 70 52 74 76 64 S118 66 138 54 S178 52 200 42 S240 36 262 26 S286 14 300 10" />
            </svg>
          </div>
          <div className="mx">
            {D.months.map((m) => (
              <span key={m}>{m[0]}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
