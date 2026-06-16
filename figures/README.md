# figures — static diagram generator

Parametric SVG -> PNG diagrams, rendered at 2x for crisp type. The **static** path
for figures; the **live** path is animated SVG scenes in `app/src/scenes/`. Both
share one palette and one shape vocabulary (see [`../design/diagrams.md`](../design/diagrams.md)).

Reach for this when you need a fixed image asset (a still in copy, a thumbnail, a
slide). Reach for a live scene when the diagram should animate in the scroll player.
A third option: capture a still of a live scene with
[`../workflows/capture-stills.md`](../workflows/capture-stills.md).

## Run

```bash
pip install pymupdf
python figures/gen.py
```

Writes `assets/images/fig-*.png`. Re-running is deterministic (same input, same PNG).

## Why parametric

- **Reproducible** — re-run gives identical output; no hand-tweaking in a design tool.
- **Maintainable** — change one palette constant at the top of `gen.py`, regenerate
  everything. The constants mirror the `--ssp-fig-*` design tokens; keep them in sync.
- **Version-controllable** — the source is code, so diffs are readable.

## Add a figure

1. Write a `f_yourfig()` that returns an SVG string, built from the helpers
   (`H`, `ground`, `defs`, `box`, `t`, `arrow`, `lock`).
2. Add `("fig-yourfig", f_yourfig)` to the `FIGURES` list.
3. Stay in the vocabulary in `design/diagrams.md` so it reads as part of the set.

## Helpers

- `box(x, y, w, h, fill, stroke, rx, dash, sw)` — rounded container.
- `t(x, y, text, fill, size, weight, anchor)` — text.
- `arrow(x1, y1, x2, y2, accent=True)` — neutral or accent arrow (markers from `defs()`).
- `lock(cx, cy, s, body, sh)` — scalable padlock (signed/sealed marker).
