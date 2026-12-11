"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects, projectsSection, type Project } from "@/content/data";
import { ArrowUpRight } from "./Icon";
import { SectionHeading } from "./SectionHeading";

/** 3 colunas de telas (cada uma repetida para o loop infinito do CSS). */
function Mosaic({ p }: { p: Project }) {
  const L = p.shots;
  return (
    <div className="mos-w" role="img" aria-label={`Telas do projeto ${p.title}${p.titleMuted}`}>
      <div className="mos img">
        {[0, 1, 2].map((k) => {
          // Cada coluna pega telas diferentes (k, k+3, k+6...) e completa 4 em ciclo.
          const own = L.filter((_, j) => j % 3 === k);
          const col = [0, 1, 2, 3].map((j) => (own.length ? own : L)[j % (own.length || L.length)]);
          return (
            <div key={k} className={k === 1 ? "col dn" : "col"} style={{ animationDelay: `${-k * 7}s` }}>
              {[...col, ...col].map((n, i) => {
                const mobile = n.includes("-m-");
                return (
                  <Image
                    key={i}
                    className={mobile ? "shot mob" : "shot"}
                    src={`/projetos/${n}.webp`}
                    alt=""
                    width={mobile ? 390 : 1280}
                    height={mobile ? 844 : 800}
                    sizes="(max-width: 980px) 40vw, 240px"
                  />
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Projects() {
  const listRef = useRef<HTMLDivElement>(null);

  // Os cards de cima encolhem e escurecem ao serem cobertos pelo próximo.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = [...list.children] as HTMLElement[];
    let raf = 0;
    const update = () => {
      raf = 0;
      const wide = window.innerWidth >= 980;
      // Lê tudo antes de escrever (evita layout forçado a cada card). A escala
      // tem origem no topo, então `top` não muda; a altura vem do offsetHeight,
      // que ignora o transform (sem realimentação).
      const covers = cards.map((c, i) => {
        const next = cards[i + 1];
        if (!next || !wide) return -1;
        const top = c.getBoundingClientRect().top;
        const h = c.offsetHeight;
        return Math.min(1, Math.max(0, (top + h - next.getBoundingClientRect().top) / h));
      });
      cards.forEach((c, i) => {
        const cover = covers[i];
        c.style.transform = cover < 0 ? "" : `scale(${1 - cover * 0.06})`;
        c.style.filter = cover < 0 ? "" : `brightness(${1 - cover * 0.45})`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="projs" id="projetos">
      <SectionHeading kicker={projectsSection.kicker} title={projectsSection.title} text={projectsSection.text} />
      <div className="plist" ref={listRef}>
        {projects.map((p, i) => (
          <article key={p.slug} id={`projeto-${p.slug}`} className="proj" style={{ "--i": i } as React.CSSProperties}>
            <Mosaic p={p} />
            <div className="pinfo">
              <div className="ptop">
                <span className="pcat">{p.category}</span>
                <span className="pnum" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>
                {p.title}
                <span>{p.titleMuted}</span>
              </h3>
              <p>{p.description}</p>
              <div className="ptags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="pfoot">
                {p.site && (
                  <a className="vbtn" href={p.site.href} target="_blank" rel="noopener noreferrer">
                    {p.site.label} <ArrowUpRight />
                    <span className="sr-only"> {p.title} (abre em nova aba)</span>
                  </a>
                )}
                {p.note && (
                  <span className="note">
                    <i />
                    {p.note}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
