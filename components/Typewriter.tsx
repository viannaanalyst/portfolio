"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

export function Typewriter({ words }: { words: readonly string[] }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.textContent = words[0];
      return;
    }
    let r = 0,
      i = 0,
      del = false,
      id = 0;
    const tick = () => {
      const w = words[r];
      el.textContent = w.slice(0, i);
      if (!del && i < w.length) {
        i++;
        id = window.setTimeout(tick, 55);
      } else if (!del) {
        del = true;
        id = window.setTimeout(tick, 1700);
      } else if (i > 0) {
        i--;
        id = window.setTimeout(tick, 28);
      } else {
        del = false;
        r = (r + 1) % words.length;
        id = window.setTimeout(tick, 250);
      }
    };
    tick();
    return () => clearTimeout(id);
  }, [words]);

  return (
    <span>
      <span className="sr-only">{words.join(", ")}</span>
      <span ref={ref} aria-hidden="true" />
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
