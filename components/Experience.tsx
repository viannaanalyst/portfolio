"use client";

import { useEffect, useRef } from "react";
import { certificates, education, experience, experienceSection as S } from "@/content/data";
import { onScrollFrame, prefersReducedMotion } from "@/lib/motion";
import { ArrowUpRight, Check } from "./Icon";
import { SectionHeading } from "./SectionHeading";

/** Linha do tempo que acende conforme a rolagem. */
export function Experience() {
  const hostRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const rail = railRef.current;
    if (!host || !rail) return;
    const items = [...host.querySelectorAll<HTMLElement>(".it")];
    return onScrollFrame(() => {
      const r = host.getBoundingClientRect();
      const mid = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      rail.style.height = p * 100 + "%";
      items.forEach((it) => it.classList.toggle("on", it.getBoundingClientRect().top < mid));
    });
  }, []);

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    const card = document.getElementById(`projeto-${slug}`);
    if (!card) return;
    e.preventDefault();
    const smooth = !prefersReducedMotion();
    // Os cards são sticky no desktop: a posição "presa" engana o scrollIntoView.
    // Calcula a posição natural somando a altura dos cards anteriores.
    const list = card.parentElement;
    let y = card.getBoundingClientRect().top + window.scrollY - 84;
    if (list && window.innerWidth >= 980) {
      const cards = [...list.children] as HTMLElement[];
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
      y = list.getBoundingClientRect().top + window.scrollY - 84;
      for (const c of cards) {
        if (c === card) break;
        y += c.offsetHeight + gap;
      }
    }
    window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
    history.replaceState(null, "", `#projeto-${slug}`);
  };

  return (
    <section className="sec" id="experiencia">
      <SectionHeading kicker={S.kicker} title={S.title} text={S.text} />
      <div className="ta" ref={hostRef}>
        <div className="rail" aria-hidden="true">
          <i ref={railRef} />
        </div>
        {experience.map((x) => (
          <div key={x.org} className="it">
            <div className="yr">
              <b>{x.year}</b>
              <small>
                {x.from} → {x.to}
              </small>
            </div>
            <div className="bd">
              <span className="dot" aria-hidden="true" />
              <div className="crd">
                <h3>
                  {x.org}
                  <span>{x.role}</span>
                </h3>
                <p>{x.description}</p>
                <ul className="acts">
                  {x.activities.map((a) => (
                    <li key={a}>
                      <Check />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
                <div className="tg">
                  {x.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                {x.related && (
                  <div className="rel">
                    <small>Projetos aqui</small>
                    {x.related.map((r) => (
                      <a key={r.slug} href={`#projeto-${r.slug}`} onClick={(e) => goTo(e, r.slug)}>
                        {r.label} <ArrowUpRight />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="edu rv">
        <div className="eb">
          <h4>Formação</h4>
          {education.map((e) => (
            <div key={e.course} className="it">
              {e.course}
              <span>{e.date}</span>
            </div>
          ))}
        </div>
        <div className="eb">
          <h4>Certificados</h4>
          {certificates.map((c) => (
            <div key={c} className="it">
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
