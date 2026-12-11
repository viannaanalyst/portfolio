"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import commits from "@/content/commits.json";
import { contributionsSection as S } from "@/content/data";
import { easeOutCubic, prefersReducedMotion } from "@/lib/motion";
import { SectionHeading } from "./SectionHeading";

type Mode = (typeof S.filters)[number]["id"];
type Day = { ds: string; m: number; d: number; w: number; p: number };

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
// Datas lidas do texto (sem fuso), para o servidor e o navegador desenharem igual.
const DAYS: Day[] = (commits.days as Array<[string, number, number]>).map(([ds, w, p]) => ({
  ds,
  m: Number(ds.slice(5, 7)) - 1,
  d: Number(ds.slice(8, 10)),
  w,
  p,
}));
const WEEKS = Math.ceil(DAYS.length / 7);

const valueOf = (x: Day, mode: Mode) => (mode === "w" ? x.w : mode === "p" ? x.p : x.w + x.p);

/** Nível 0–4 pelos quartis dos dias com commit. */
function levels(vals: number[]) {
  const nz = vals.filter(Boolean).sort((a, b) => a - b);
  const q = (p: number) => nz[Math.floor(p * (nz.length - 1))];
  const [q1, q2, q3] = [q(0.25), q(0.5), q(0.8)];
  return vals.map((v) => (!v ? 0 : v <= q1 ? 1 : v <= q2 ? 2 : v <= q3 ? 3 : 4));
}

function stats(vals: number[]) {
  let best = 0,
    run = 0;
  vals.forEach((v) => {
    run = v ? run + 1 : 0;
    best = Math.max(best, run);
  });
  return { total: vals.reduce((a, b) => a + b, 0), active: vals.filter(Boolean).length, best };
}

function CountUp({ to, suffix = "", start }: { to: number; suffix?: string; start: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !start) return;
    const fmt = (n: number) => n.toLocaleString("pt-BR") + suffix;
    if (prefersReducedMotion()) {
      el.textContent = fmt(to);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const f = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      el.textContent = fmt(Math.round(to * easeOutCubic(k)));
      if (k < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [to, suffix, start]);
  return <b ref={ref}>0</b>;
}

export function Contributions() {
  const [mode, setMode] = useState<Mode>("all");
  const [seen, setSeen] = useState(false);
  const [tip, setTip] = useState<{ x: number; y: number; i: number } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const vals = useMemo(() => DAYS.map((x) => valueOf(x, mode)), [mode]);
  const lv = useMemo(() => levels(vals), [vals]);
  const st = useMemo(() => stats(vals), [vals]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(el);
    // No celular o mapa rola de lado: começa mostrando os meses mais recentes.
    const sc = scrollRef.current;
    if (sc) sc.scrollLeft = sc.scrollWidth;
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!tip) return;
    const hide = () => setTip(null);
    const sc = scrollRef.current;
    window.addEventListener("scroll", hide, { passive: true });
    sc?.addEventListener("scroll", hide, { passive: true });
    return () => {
      window.removeEventListener("scroll", hide);
      sc?.removeEventListener("scroll", hide);
    };
  }, [tip]);

  // Rótulos dos meses: na 1ª semana de cada mês.
  const cells: React.ReactNode[] = [];
  let lastM = -1;
  for (let w = 0; w < WEEKS; w++) {
    const f = DAYS[w * 7];
    if (f && f.m !== lastM && f.d <= 7) {
      cells.push(
        <span key={`m${w}`} className="ml" style={{ gridColumn: w + 1 }}>
          {MONTHS[f.m]}
        </span>,
      );
      lastM = f.m;
    }
    for (let r = 0; r < 7; r++) {
      const i = w * 7 + r;
      const style = { gridColumn: w + 1, gridRow: r + 2 };
      cells.push(
        DAYS[i] ? (
          <i key={i} className="c" data-i={i} data-l={lv[i]} style={{ ...style, animationDelay: `${w * 14}ms` }} />
        ) : (
          <span key={i} style={style} />
        ),
      );
    }
  }

  const onOver = (e: React.PointerEvent) => {
    const c = (e.target as HTMLElement).closest<HTMLElement>(".c");
    if (!c) return;
    const r = c.getBoundingClientRect();
    setTip({ x: r.left + r.width / 2, y: r.top, i: Number(c.dataset.i) });
  };
  const td = tip ? DAYS[tip.i] : null;

  return (
    <section className="sec" id="contribuicoes" style={{ paddingBottom: 60 }}>
      <div className="gh-top rv">
        <SectionHeading kicker={S.kicker} title={S.title} text={S.text} reveal={false} />
      </div>
      <div className="ca-filters rv" role="group" aria-label="Filtrar commits">
        {S.filters.map((f) => (
          <button key={f.id} type="button" className={mode === f.id ? "on" : undefined} aria-pressed={mode === f.id} onClick={() => setMode(f.id)}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="ca-card rv" ref={cardRef}>
        <div className="hm-scroll" ref={scrollRef}>
          {/* key muda com o filtro: remonta a grade e repete a animação de entrada */}
          <div
            key={mode}
            className="hm in"
            role="img"
            aria-label={`Mapa de calor: ${st.total.toLocaleString("pt-BR")} commits em ${st.active} dias nos últimos 12 meses`}
            onPointerOver={onOver}
            onPointerLeave={() => setTip(null)}
          >
            <div className="dl" aria-hidden="true">
              <span />
              <span />
              <span>seg</span>
              <span />
              <span>qua</span>
              <span />
              <span>sex</span>
              <span />
            </div>
            <div className="g" style={{ "--w": WEEKS } as React.CSSProperties} aria-hidden="true">
              {cells}
            </div>
          </div>
        </div>
        <div className="ca-foot">
          <div className="stats">
            <div>
              <CountUp to={st.total} start={seen} />
              <small>commits em 12 meses</small>
            </div>
            <div>
              <CountUp to={st.active} start={seen} />
              <small>dias com código</small>
            </div>
            <div>
              <CountUp to={st.best} suffix="d" start={seen} />
              <small>maior sequência</small>
            </div>
            <div>
              <b>{commits.repos}</b>
              <small>repositórios</small>
            </div>
          </div>
          <div className="lg" aria-hidden="true">
            Menos <i style={{ background: "#151515" }} />
            <i style={{ background: "#2e2e2e" }} />
            <i style={{ background: "#5c5c5c" }} />
            <i style={{ background: "#a3a3a3" }} />
            <i style={{ background: "#fafafa" }} /> Mais
          </div>
        </div>
      </div>
      {td &&
        tip &&
        createPortal(
          <div className="tip" style={{ left: tip.x, top: tip.y, opacity: 1 }} role="tooltip">
            {td.w + td.p} commits · {String(td.d).padStart(2, "0")} de {MONTHS[td.m]}.
            <small>
              trabalho {td.w} · pessoais {td.p}
            </small>
          </div>,
          document.body,
        )}
    </section>
  );
}
