/**
 * Utilitários de animação usados pelos componentes client.
 * Tudo que agenda timer/rAF passa por um Scheduler, que é cancelado no unmount
 * e pode ser pausado quando o bloco sai da tela.
 */

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const easeInOutCubic = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const easeOutCubic = (k: number) => 1 - Math.pow(1 - k, 3);

export type Scheduler = ReturnType<typeof createScheduler>;

/**
 * Timers e frames canceláveis. Depois de `cancel()` as promessas pendentes
 * simplesmente nunca resolvem, então os loops `async` param sem erro.
 * Com `setVisible(false)` os próximos `wait`/`frame` esperam o bloco voltar à tela.
 */
export function createScheduler() {
  let alive = true;
  let visible = true;
  const timers = new Set<number>();
  const intervals = new Set<number>();
  const rafs = new Set<number>();
  let waiters: Array<() => void> = [];

  const gate = () => (visible ? Promise.resolve() : new Promise<void>((r) => waiters.push(r)));

  const timeout = (ms: number) =>
    new Promise<void>((res) => {
      if (!alive) return;
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (alive) res();
      }, ms);
      timers.add(id);
    });

  const raf = () =>
    new Promise<number>((res) => {
      if (!alive) return;
      const id = requestAnimationFrame((t) => {
        rafs.delete(id);
        if (alive) res(t);
      });
      rafs.add(id);
    });

  return {
    get visible() {
      return visible;
    },
    async wait(ms: number) {
      await gate();
      await timeout(ms);
    },
    async frame() {
      await gate();
      return raf();
    },
    /** Anima k de 0 a 1 em `d` ms. */
    async tween(d: number, fn: (k: number) => void) {
      const t0 = performance.now();
      fn(0);
      for (;;) {
        const t = await raf();
        const k = Math.min(1, Math.max(0, (t - t0) / d));
        fn(k);
        if (k >= 1) return;
      }
    },
    later(fn: () => void, ms: number) {
      if (!alive) return;
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (alive) fn();
      }, ms);
      timers.add(id);
    },
    interval(fn: () => void, ms: number) {
      const id = window.setInterval(fn, ms);
      intervals.add(id);
      return () => {
        clearInterval(id);
        intervals.delete(id);
      };
    },
    setVisible(v: boolean) {
      visible = v;
      if (v) {
        const w = waiters;
        waiters = [];
        w.forEach((r) => r());
      }
    },
    cancel() {
      alive = false;
      timers.forEach((id) => clearTimeout(id));
      intervals.forEach((id) => clearInterval(id));
      rafs.forEach((id) => cancelAnimationFrame(id));
      timers.clear();
      intervals.clear();
      rafs.clear();
      waiters = [];
    },
  };
}

/** Chama `onChange(true|false)` quando o elemento entra/sai da tela. */
export function watchVisibility(el: Element, onChange: (v: boolean) => void, rootMargin = "100px") {
  const io = new IntersectionObserver((es) => onChange(es[es.length - 1].isIntersecting), { rootMargin });
  io.observe(el);
  return () => io.disconnect();
}

/** Dispara `fn` uma vez quando ~25% do elemento aparece. */
export function onceVisible(el: Element, fn: () => void, threshold = 0.25) {
  const io = new IntersectionObserver(
    (es) => {
      if (es.some((e) => e.isIntersecting)) {
        io.disconnect();
        fn();
      }
    },
    { threshold },
  );
  io.observe(el);
  return () => io.disconnect();
}

/** Roda `fn` agora e a cada rolagem ou redimensionamento, no máximo uma vez por quadro. */
export function onScrollFrame(fn: () => void) {
  let raf = 0;
  const onScroll = () => {
    if (!raf)
      raf = requestAnimationFrame(() => {
        raf = 0;
        fn();
      });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  fn();
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}

/* ---------- fim da intro (a esteira do hero só começa depois dela) ---------- */

let introDone = false;
const introSubs = new Set<() => void>();

export function markIntroDone() {
  if (introDone) return;
  introDone = true;
  introSubs.forEach((fn) => fn());
  introSubs.clear();
}

export function onIntroDone(fn: () => void) {
  if (introDone) {
    fn();
    return () => {};
  }
  introSubs.add(fn);
  return () => {
    introSubs.delete(fn);
  };
}
