import {useEffect, useState} from 'react';

// ── math ───────────────────────────────────────────────────────────────────
export const clamp = (n: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, n));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

// ── accessibility ────────────────────────────────────────────────────────────
/** True when the OS asks for reduced motion. Hooks below honor it (jump to final). */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(m.matches);
    const fn = () => setReduced(m.matches);
    m.addEventListener('change', fn);
    return () => m.removeEventListener('change', fn);
  }, []);
  return reduced;
}

// ── typewriter ────────────────────────────────────────────────────────────────
/** Reveals `text` character-by-character once `active`. Reduced motion → full text. */
export function useTypewriter(text: string, active: boolean, cps = 38): string {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }
    if (reduced) {
      setCount(text.length);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) window.clearInterval(id);
    }, 1000 / cps);
    return () => window.clearInterval(id);
  }, [active, text, cps, reduced]);
  return text.slice(0, count);
}

// ── count up ──────────────────────────────────────────────────────────────────
/** Tweens 0 → `target` once `active` (eased). Reduced motion → target immediately. */
export function useCountUp(target: number, active: boolean, durationMs = 900): number {
  const reduced = useReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) {
      setVal(0);
      return;
    }
    if (reduced) {
      setVal(target);
      return;
    }
    let raf = 0;
    let start = 0;
    const tick = (t: number) => {
      if (!start) start = t;
      const p = clamp((t - start) / durationMs);
      setVal(target * easeOutCubic(p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, durationMs, reduced]);
  return val;
}

// ── stagger ───────────────────────────────────────────────────────────────────
/** Number of items revealed so far — grows by one every `perItemMs` once active.
 *  Reduced motion → all revealed at once. For on-enter staggered reveals. */
export function useStagger(count: number, active: boolean, perItemMs = 110): number {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!active) {
      setShown(0);
      return;
    }
    if (reduced) {
      setShown(count);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= count) window.clearInterval(id);
    }, perItemMs);
    return () => window.clearInterval(id);
  }, [active, count, perItemMs, reduced]);
  return shown;
}
