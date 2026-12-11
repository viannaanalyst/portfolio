"use client";

import { useEffect, useRef } from "react";
import { createScheduler, onceVisible, prefersReducedMotion, watchVisibility, type Scheduler } from "@/lib/motion";

/**
 * Roda `run` quando o bloco aparece na tela pela primeira vez, pausa os
 * timers quando ele sai da tela e cancela tudo no unmount.
 */
export function useDemo<T extends HTMLElement>(run: (el: T, s: Scheduler, reduced: boolean) => void | Promise<void>) {
  const ref = useRef<T>(null);
  const runRef = useRef(run);
  runRef.current = run;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const s = createScheduler();
    const stopVis = watchVisibility(el, (v) => s.setVisible(v));
    const stopOnce = onceVisible(el, () => void runRef.current(el, s, prefersReducedMotion()));
    return () => {
      stopOnce();
      stopVis();
      s.cancel();
    };
  }, []);

  return ref;
}
