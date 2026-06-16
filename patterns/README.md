# Patterns

The *how* — reusable animation/interaction techniques for native scenes. The kit components in
`app/src/scenes/` are built from these; reach for them when authoring a new scene
(`workflows/native-scenes.md`). The hooks that implement them live in `app/src/lib/animation.ts`.

| Pattern | Use it for | File |
|---|---|---|
| Drive modes (enter / step / scrub) | choosing *what* advances a scene | [drive-modes.md](drive-modes.md) |
| Step-gated reveal | bullets/lines that reveal on Space | [step-gated-reveal.md](step-gated-reveal.md) |
| Count & tween on enter | numbers, bars, widths animating in | (hook: `useCountUp`) |
| Staggered children | words/items entering one after another | (hook: `useStagger`) |
| Draw-on SVG | diagrams, underlines, paths drawing in | [draw-on-svg.md](draw-on-svg.md) |
| Animated diagram | a diagram that assembles on enter (anime.js) | [animated-diagram.md](animated-diagram.md) |
| Text over media | legible copy on a photo/video (scrim + halo) | [text-over-media.md](text-over-media.md) |
| Accent parsing | `*word*` → accent color in headlines | [accent-parse.md](accent-parse.md) |
| Reduced motion | accessibility — honor `prefers-reduced-motion` | [reduced-motion.md](reduced-motion.md) |

## The snippet kit (`app/src/lib/animation.ts`)

- `useTypewriter(text, active, cps)` — type text on enter.
- `useCountUp(target, active, ms)` — tween a number on enter.
- `useStagger(count, active, perItemMs)` — reveal N children over time on enter.
- `useReducedMotion()` — true when the OS asks for less motion (the hooks above already honor it).
- `clamp` · `lerp` · `easeOutCubic` — the math primitives.

All are reduced-motion aware: when reduced, they jump to the final state instead of animating.
