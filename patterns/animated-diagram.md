# Pattern — Animated diagram scene (anime.js)

A diagram that **assembles on enter** (boxes fade up, connectors draw in) and then
holds, optionally with a quiet ambient loop. This is the technique behind the
heavier diagram scenes: an anime.js timeline orchestrating tagged SVG elements,
with a reduced-motion fallback that jumps straight to the held frame (so capture
stills are clean). Colors come from the `--ssp-fig-*` tokens; shapes follow the
vocabulary in [`../design/diagrams.md`](../design/diagrams.md).

## The shape

- Tag the SVG elements you animate with `data-*` attributes; query them in a
  `useEffect` keyed on `[active, reduced]`.
- Connectors draw in via `stroke-dashoffset` (see [`draw-on-svg.md`](draw-on-svg.md)).
- `!active || reduced` → set the resting/held state directly (no animation).
- Otherwise → a `createTimeline()` intro; add ambient `animate(..., {loop: true})`
  after if the scene should breathe. Pause everything in cleanup.

## Reference snippet (neutral: two nodes + a connector)

```tsx
import {useEffect, useRef} from 'react';
import {animate, createTimeline} from 'animejs';
import {useReducedMotion} from '../lib/animation';
import type {SceneProps} from '../presentations/types';

export function FlowDiagram({active}: SceneProps) {
  const root = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = (s: string) => el.querySelector(s) as SVGElement;
    const qa = (s: string) => Array.from(el.querySelectorAll(s)) as SVGElement[];
    const nodes = qa('[data-node]');
    const conn = q('[data-conn]');
    const pulse = q('[data-pulse]');
    const LEN = 120;
    conn.style.strokeDasharray = String(LEN);

    if (!active || reduced) {
      nodes.forEach((n) => (n.style.opacity = active ? '1' : '0'));
      conn.style.strokeDashoffset = active ? '0' : String(LEN);
      pulse.style.opacity = '0';
      return;
    }

    const intro = createTimeline({defaults: {ease: 'outCubic'}});
    intro
      .add(nodes[0], {opacity: [0, 1], translateY: [16, 0], duration: 460})
      .add(conn, {strokeDashoffset: [LEN, 0], duration: 420}, '-=160')
      .add(nodes[1], {opacity: [0, 1], translateY: [16, 0], duration: 460}, '-=180');

    const loop = animate(pulse, {opacity: [0.2, 0.6, 0.2], duration: 2200, loop: true, ease: 'inOutSine'});

    return () => {
      intro.pause();
      loop.pause();
    };
  }, [active, reduced]);

  return (
    <svg ref={root} viewBox="0 0 520 200" style={{width: 'min(680px, 90vw)', height: 'auto'}}>
      <rect data-pulse x="40" y="60" width="160" height="80" rx="14" fill="var(--ssp-fig-amber)" style={{opacity: 0}} />
      <g data-node style={{opacity: 0}}>
        <rect x="40" y="60" width="160" height="80" rx="14" fill="var(--ssp-fig-card)" stroke="var(--ssp-fig-stroke)" />
      </g>
      <line data-conn x1="200" y1="100" x2="320" y2="100" stroke="var(--ssp-fig-amber)" strokeWidth="2.5" strokeLinecap="round" />
      <g data-node style={{opacity: 0}}>
        <rect x="320" y="60" width="160" height="80" rx="14" fill="var(--ssp-fig-card)" stroke="var(--ssp-fig-stroke)" />
      </g>
    </svg>
  );
}
```

## Notes

- **Reduced motion / capture:** the early branch is the held frame. Keep it accurate
  (connectors drawn, nodes visible, ambient elements hidden) so a still looks right.
- **Tokens, not a `C = {…}` object.** Use `var(--ssp-fig-*)` directly so a re-theme
  ripples through.
- **Keep ambient motion quiet.** A slow pulse or a drifting dash is enough; the held
  frame is what the viewer reads.
- Pair with [`drive-modes.md`](drive-modes.md) if a diagram should advance on Space
  (`step`) instead of running on enter.
