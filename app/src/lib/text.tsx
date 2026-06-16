import type {ReactNode} from 'react';

/**
 * Accent parsing — wrap a span in *asterisks* in headline copy and it renders in
 * the accent color. Splits on '*' and accents the odd-indexed segments, so use
 * balanced pairs. A render-time transform (reduced-motion / capture safe).
 * See patterns/accent-parse.md.
 *
 *   accentize('Zero Trust, based on *proof*.')  →  …based on <span>proof</span>.
 */
export function accentize(text: string, accent = 'var(--ssp-accent)'): ReactNode[] {
  return text.split('*').map((seg, i) =>
    i % 2 === 1 ? (
      <span key={i} className="accent" style={{color: accent}}>
        {seg}
      </span>
    ) : (
      <span key={i}>{seg}</span>
    ),
  );
}
