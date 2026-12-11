"use client";

import { useEffect, useRef } from "react";
import { stack, stackSection } from "@/content/data";
import { prefersReducedMotion, watchVisibility } from "@/lib/motion";
import { BrandIcon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

const ROT = [-7, 4, -3, 6, -5, 2, -6, 5, -2, 7, -4, 3, -6, 4, -3, 5];
const LIFT = [10, -6, 14, -2, 8, -10, 4, 12, -4, 6, -8, 10, 0, -6, 12, -2];

/** "Com o que eu trabalho": cartas inclinadas num carrossel contínuo. */
export function Stack() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = [...track.querySelectorAll<HTMLElement>(".card")];
    const onMove = (e: PointerEvent) => {
      const c = e.currentTarget as HTMLElement;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    };
    cards.forEach((c) => c.addEventListener("pointermove", onMove));
    const cleanupCards = () => cards.forEach((c) => c.removeEventListener("pointermove", onMove));
    if (prefersReducedMotion()) return cleanupCards;

    let x = 0,
      v = 0.35,
      target = 0.35,
      half = 0,
      raf = 0,
      visible = false;
    const measure = () => (half = track.scrollWidth / 2);
    measure();
    const enter = () => (target = 0);
    const leave = () => (target = 0.35);
    window.addEventListener("resize", measure);
    track.addEventListener("pointerenter", enter);
    track.addEventListener("pointerleave", leave);
    const frame = () => {
      v += (target - v) * 0.06;
      x -= v;
      if (-x >= half) x += half;
      track.style.transform = `translateX(${x}px)`;
      raf = visible ? requestAnimationFrame(frame) : 0;
    };
    const stopVis = watchVisibility(track.parentElement!, (vis) => {
      visible = vis;
      if (vis && !raf) raf = requestAnimationFrame(frame);
    });
    return () => {
      cancelAnimationFrame(raf);
      stopVis();
      cleanupCards();
      window.removeEventListener("resize", measure);
      track.removeEventListener("pointerenter", enter);
      track.removeEventListener("pointerleave", leave);
    };
  }, []);

  const deck = [...stack, ...stack];
  return (
    <>
      <section className="sec" id="stack" style={{ paddingBottom: 160 }}>
        <SectionHeading kicker={stackSection.kicker} title={stackSection.title} text={stackSection.text} />
        <ul className="sr-only">
          {stack.map((t) => (
            <li key={t[0]}>
              {t[1]}: {t[2]}
            </li>
          ))}
        </ul>
      </section>
      <div className="deck" style={{ marginTop: -150, marginBottom: 140 }} aria-hidden="true">
        <div className="track" ref={trackRef}>
          {deck.map(([icon, name, text, color], i) => (
            <div
              key={i}
              className="card"
              style={
                {
                  "--r": `${ROT[i % ROT.length]}deg`,
                  "--y": `${LIFT[i % LIFT.length]}px`,
                  "--ry": `${(i % 2 ? 1 : -1) * 6}deg`,
                  "--c": color,
                } as React.CSSProperties
              }
            >
              <BrandIcon name={icon} />
              <h4>{name}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
