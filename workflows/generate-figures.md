# Workflow — generate figures (static diagrams)

Produce fixed diagram PNGs from parametric SVG. The static counterpart to live
animated diagram scenes. Both share one palette and vocabulary
([`../design/diagrams.md`](../design/diagrams.md)).

## When to use

- You need a fixed image asset: a still in copy, a thumbnail, a slide.
- You want a diagram that is NOT animated in the scroll player.
- (If you want the diagram to animate in the player, build a live SVG scene instead
  via [`native-scenes.md`](native-scenes.md). If you want a still OF a live scene,
  use [`capture-stills.md`](capture-stills.md).)

## Steps

1. **Install deps** (first time): `pip install pymupdf`.
2. **Generate:**
   ```bash
   python figures/gen.py
   ```
   Writes `assets/images/fig-*.png` at 2x.
3. **Add a new figure** (if needed):
   - Write `f_yourfig()` in `figures/gen.py` returning an SVG string, built from the
     helpers (`box`, `t`, `arrow`, `lock`).
   - Append `("fig-yourfig", f_yourfig)` to `FIGURES`.
   - Re-run.

## Pass bar

- PNGs land in `assets/images/` and render at 2x (crisp type).
- Colors come from the palette constants (which mirror `--ssp-fig-*`); no one-off hex.
- The figure uses the shared shape vocabulary, so it reads as part of the set.
- Re-running produces identical output (deterministic).

## Gotchas

- Palette constants at the top of `gen.py` must stay in sync with the `--ssp-fig-*`
  tokens. If you re-theme, update both.
- These are raster PNGs. For a poster-size asset, bump `fitz.Matrix(2, 2)` to `(3, 3)`.
