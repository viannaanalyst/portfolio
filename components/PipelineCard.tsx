"use client";

import { useEffect, useRef } from "react";
import { pipeline } from "@/content/data";
import { createScheduler, easeInOutCubic, onIntroDone, prefersReducedMotion, watchVisibility } from "@/lib/motion";

const PATHS: Record<string, string> = {
  hook: '<path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"/><path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"/><path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8"/>',
  py: '<path d="M12 3c-4 0-4 1.6-4 3v2h4v1H6c-2 0-3 1.5-3 4s1 4 3 4h2v-2.5c0-1.4 1.1-2.5 2.5-2.5h4c1.4 0 2.5-1.1 2.5-2.5V6c0-1.4-1-3-5-3z"/><path d="M12 21c4 0 4-1.6 4-3v-2h-4v-1h6c2 0 3-1.5 3-4"/>',
  chk: '<path d="M9 12l2 2 4-4"/><path d="M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  bi: '<path d="M3 3v18h18"/><path d="M8 16v-4M12 16V8M16 16v-6M20 16V5"/>',
  msg: '<path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z"/>',
  flow: '<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M9 6h4a2 2 0 0 1 2 2v7"/>',
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="3"/>',
};

function Stroke({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: PATHS[name] }}
    />
  );
}

// Fios entre os nós: [path, porta de saída, porta de chegada] (viewBox 560×250).
const WIRES: Array<[string, [number, number], [number, number]]> = [
  ["M175 62 C190 62 185 62 200 62", [175, 62], [200, 62]],
  ["M360 62 C375 62 370 62 385 62", [360, 62], [385, 62]],
  ["M465 90 L465 160", [465, 90], [465, 160]],
  ["M385 188 C370 188 375 188 360 188", [385, 188], [360, 188]],
  ["M200 188 C185 188 190 188 175 188", [200, 188], [175, 188]],
];

const fmt = (n: number) => n.toLocaleString("pt-BR");

/** Card do hero: pipeline que roda em loop (Webhook → … → WhatsApp). */
export function PipelineCard() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = host.current;
    if (!root) return;
    const N = pipeline.nodes;
    const nodes = [...root.querySelectorAll<HTMLElement>(".nd")];
    const fills = [...root.querySelectorAll<SVGPathElement>(".w-fill")];
    const ports = [...root.querySelectorAll<SVGCircleElement>(".port")];
    const pk = root.querySelector<SVGCircleElement>(".pk")!;
    const pkg = root.querySelector<SVGCircleElement>(".pkg")!;
    const st = root.querySelector<HTMLElement>(".fl-s")!;
    const stTxt = st.lastElementChild as HTMLElement;
    const dur = root.querySelector<HTMLElement>("[data-dur]")!;
    const reg = root.querySelector<HTMLElement>("[data-reg]")!;
    const runsEl = root.querySelector<HTMLElement>("[data-runs]")!;
    const spark = root.querySelector<HTMLElement>(".spark")!;
    const desc = (i: number) => nodes[i].querySelector<HTMLElement>(".d")!;
    const lens = fills.map((f) => f.getTotalLength());
    fills.forEach((f, i) => {
      f.style.strokeDasharray = String(lens[i]);
      f.style.strokeDashoffset = String(lens[i]);
    });

    const final = () => {
      nodes.forEach((n, i) => {
        n.className = "nd ok";
        desc(i).textContent = N[i].done;
      });
      fills.forEach((f) => (f.style.strokeDashoffset = "0"));
      ports.forEach((p) => p.classList.add("on"));
      dur.textContent = "3,2s";
      reg.textContent = fmt(pipeline.records);
      st.className = "fl-s";
      stTxt.textContent = "concluído";
    };
    if (prefersReducedMotion()) {
      final();
      return;
    }

    const s = createScheduler();
    const stopVis = watchVisibility(root, (v) => s.setVisible(v));
    let runs = pipeline.runsToday;

    const loop = async () => {
      for (;;) {
        nodes.forEach((n, i) => {
          n.className = "nd";
          desc(i).textContent = N[i].idle;
        });
        fills.forEach((f, i) => (f.style.strokeDashoffset = String(lens[i])));
        ports.forEach((p) => p.classList.remove("on"));
        dur.textContent = "0,0s";
        reg.textContent = "0";
        st.className = "fl-s run";
        stTxt.textContent = "executando";
        // Relógio só anda com o card na tela (os passos também pausam fora dela).
        let elapsed = 0;
        const stopClock = s.interval(() => {
          if (!s.visible) return;
          elapsed += 0.1 * 0.62;
          dur.textContent = elapsed.toFixed(1).replace(".", ",") + "s";
        }, 100);
        await s.wait(400);
        for (let i = 0; i < nodes.length; i++) {
          nodes[i].classList.add("act");
          if (i === 1) void s.tween(700, (k) => (reg.textContent = fmt(Math.round(pipeline.records * easeInOutCubic(k)))));
          await s.wait(i === 1 ? 750 : 560);
          nodes[i].classList.remove("act");
          nodes[i].classList.add("ok");
          desc(i).textContent = N[i].done;
          const f = fills[i];
          if (f) {
            const L = lens[i];
            ports[i * 2].classList.add("on");
            pk.setAttribute("opacity", "1");
            pkg.setAttribute("opacity", "1");
            await s.tween(520, (k) => {
              const e = easeInOutCubic(k);
              f.style.strokeDashoffset = String(L * (1 - e));
              const p = f.getPointAtLength(L * e);
              pk.setAttribute("cx", String(p.x));
              pk.setAttribute("cy", String(p.y));
              pkg.setAttribute("cx", String(p.x));
              pkg.setAttribute("cy", String(p.y));
            });
            pk.setAttribute("opacity", "0");
            pkg.setAttribute("opacity", "0");
            ports[i * 2 + 1].classList.add("on");
          }
        }
        stopClock();
        dur.textContent = "3,2s";
        runs++;
        runsEl.textContent = String(runs);
        const b = document.createElement("i");
        b.style.height = "0%";
        spark.appendChild(b);
        spark.firstElementChild?.remove();
        await s.frame();
        await s.frame();
        b.style.height = 60 + Math.random() * 35 + "%";
        st.className = "fl-s";
        stTxt.textContent = "concluído · 3,2s";
        await s.wait(3400);
      }
    };

    const stopIntro = onIntroDone(() => void loop());
    return () => {
      stopIntro();
      stopVis();
      s.cancel();
    };
  }, []);

  return (
    <div className="fl" ref={host} role="img" aria-label="Demonstração de um pipeline de vendas: webhook, Python, validação, BigQuery, Power BI e aviso no WhatsApp rodando em sequência">
      <div className="fl-h">
        <div className="fl-t">
          <Stroke name="flow" />
          {pipeline.title} <span className="chip">{pipeline.chip}</span>
        </div>
        <div className="fl-s">
          <i />
          <span>{pipeline.idle}</span>
        </div>
      </div>
      <div className="fl-c">
        <svg viewBox="0 0 560 250" aria-hidden="true">
          {WIRES.map((w, i) => (
            <path key={"b" + i} className="w-base" d={w[0]} />
          ))}
          {WIRES.map((w, i) => (
            <path key={"f" + i} className="w-fill" d={w[0]} />
          ))}
          {WIRES.map((w, i) => [
            <circle key={"a" + i} className="port" cx={w[1][0]} cy={w[1][1]} r="3" />,
            <circle key={"z" + i} className="port" cx={w[2][0]} cy={w[2][1]} r="3" />,
          ])}
          <circle className="pk" r="3.2" opacity="0" />
          <circle className="pkg" r="9" fill="rgba(255,255,255,.18)" opacity="0" />
        </svg>
        {pipeline.nodes.map((n) => (
          <div key={n.title} className="nd" style={{ left: `${(n.x / 560) * 100}%`, top: `${(n.y / 250) * 100}%` }}>
            <span className="ic">
              <Stroke name={n.icon} />
            </span>
            <span className="tx">
              <span className="t">{n.title}</span>
              <span className="d">{n.idle}</span>
            </span>
            <span className="st">
              <Stroke name="ok" />
            </span>
          </div>
        ))}
      </div>
      <div className="fl-f">
        <div>
          <small>Duração</small>
          <b data-dur="">0,0s</b>
        </div>
        <div>
          <small>Registros</small>
          <b data-reg="">0</b>
        </div>
        <div>
          <small>Execuções hoje</small>
          <div className="runs">
            <b data-runs="">{pipeline.runsToday}</b>
            <div className="spark">
              {pipeline.spark.map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
