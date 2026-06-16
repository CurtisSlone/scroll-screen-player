# Diagram language

How diagrams look so they read as one set, whether they are **live SVG scenes** (animated, in `app/src/scenes/`)
or **generated PNGs** (static, from [`../figures/`](../figures/)). Both pull from one palette and one shape
vocabulary. This is the carousel's figure system, codified.

## Palette (the `--ssp-fig-*` tokens)

| Token | Hex | Role |
|---|---|---|
| `--ssp-fig-ground` | `#0b0b0c` | diagram canvas (matches the stage) |
| `--ssp-fig-card` | `#1c1917` | container / box fill |
| `--ssp-fig-stroke` | `#44403c` | container stroke |
| `--ssp-fig-hair` | `#292524` | hairline; dashed "enclave" borders |
| `--ssp-fig-bone` | `#fafaf9` | primary diagram text |
| `--ssp-fig-ash` | `#a8a29e` | secondary text; neutral arrows |
| `--ssp-fig-amber` | `#b45309` | accent fill; emphasis arrows |
| `--ssp-fig-adeep` | `#92400e` | accent stroke (darker amber) |
| `--ssp-fig-soft` | `#2a1c0e` | warm-dark callout fill |
| `--ssp-fig-cream` | `#fde9c8` | text on an amber fill |
| `--ssp-fig-softtxt` | `#fbbf24` | soft-amber emphasis text |

These tokens are the canonical source. In a live SVG scene, use them directly in the SVG `fill`/`stroke`
(e.g. `fill="var(--ssp-fig-amber)"`) so a palette change ripples everywhere, rather than hardcoding a per-scene
`C = {…}` color object.

## Shape vocabulary

- **Box** — rounded rect, `rx` 14–18, `--ssp-fig-card` fill, `--ssp-fig-stroke` stroke, 1.5–2px. The default
  container for a labeled node.
- **Accent box** — amber fill (`--ssp-fig-amber`) with `--ssp-fig-adeep` stroke and cream text. Use for the one
  node the eye should land on (the proof, the enforce step).
- **Enclave** — a large dashed (`8 8`) hairline rect that wraps a group, labeled with a mono uppercase eyebrow
  ("your enclave"). Use to show a trust boundary.
- **Lock** — the parametric padlock (shackle path + body rect), scalable. Marks "signed / sealed / enforced."
  Live version: a `<path>` shackle + filled `<rect>` body. Generated version: the `lock()` helper in
  `figures/gen.py`.
- **Arrows** — two markers only: neutral (`--ssp-fig-ash`) for ordinary flow, amber (`--ssp-fig-amber`) for the
  load-bearing edge. In generated SVG these are the `#a` and `#am` markers; in live scenes, draw-on with
  `stroke-dashoffset` (see [`../patterns/draw-on-svg.md`](../patterns/draw-on-svg.md)).
- **Text** — titles in display weight 800, sub-labels in mono weight 600 ash, on-amber text in cream.

## Building a figure

Compose from the vocabulary above; a figure usually reads left-to-right or bottom-to-top. Ordinary nodes are
boxes, the one that matters is the accent box, neutral arrows carry plain flow and the amber arrow carries the
load-bearing edge, a lock marks where something is signed/sealed, and an enclave wraps a trust boundary.

The generator ships one neutral `fig-demo` that exercises every helper; copy it as a starting point
(`figures/gen.py`). For an animated version, build a live scene with the same shapes (see
[`../patterns/animated-diagram.md`](../patterns/animated-diagram.md)). Keep the metaphor identical across the live
and generated paths so a still and the animated beat match.

## Two paths, one look

- **Live (default).** Animated SVG scene that draws/assembles on enter and holds. Best for the scroll
  experience. This is what the player prefers.
- **Generated (static).** A PNG from `figures/gen.py` for when you need a fixed asset (a still image in copy, a
  slide, a thumbnail). Same palette, same vocabulary, rendered at 2× for crisp type. See
  [`../figures/README.md`](../figures/README.md).

When both exist for one figure, they must tell the same story with the same shapes. A capture still of the live
scene (see [`../workflows/capture-stills.md`](../workflows/capture-stills.md)) is a third way to get a static
image without redrawing it.
