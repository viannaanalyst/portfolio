"use client";

import { useEffect } from "react";

/** Liga a classe "on" nos elementos .rv quando entram na tela (uma vez). */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("on");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.2 },
    );
    document.querySelectorAll(".rv:not(.on)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
