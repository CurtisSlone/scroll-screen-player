# Design system

How presentations look. The player's chrome (sections, HUD, progress, picker) reads from
[`tokens.css`](tokens.css) — edit the tokens here and the player follows. This file is the *why* and the rules;
`tokens.css` is the live source.

> Ships **neutral** (warm-paper light surface, dark ink, one accent). It's a starting point — make it the
> operator's. Keep changes in `tokens.css`, not scattered in the app (CLAUDE.md rule 2).

## Tokens (in `tokens.css`)

- **Surface:** `--ssp-bg` (the stage), `--ssp-raised` (cards/chips), `--ssp-edge` (vignette/depth).
- **Ink:** `--ssp-ink` (primary text), `--ssp-ink-soft` (secondary), `--ssp-hairline` (rules/borders).
- **Accent:** `--ssp-accent` (primary), plus optional semantic accents `--ssp-warn`, `--ssp-alarm`, `--ssp-good`.
- **Type:** `--ssp-font-sans`, `--ssp-font-mono`.
- **Motion:** `--ssp-ease`, transition timing notes.

## Type scale

A documented scale keeps every scene confident and consistent (see [`type-scale.md`](type-scale.md) for the
full table and the carousel lessons behind it). The tokens live in `tokens.css`:

- **Display headline** — `--ssp-size-display`, display font, weight 900, `--ssp-leading-tight`,
  `--ssp-track-tight`. The hero line.
- **Scene title / H2** — `--ssp-size-h2`, display, weight 800.
- **Support copy** — `--ssp-size-support`, sans, weight 400, `--ssp-leading-body`, color `--ssp-ink-soft`.
- **Label / eyebrow** — `--ssp-size-label`, mono, weight 600, `--ssp-track-label`, uppercase.
- **Caption** — `--ssp-size-caption`, mono, color `--ssp-ink-soft`.

Reach for the token, not a one-off `clamp()` in a scene. One display family, one mono; a serif only for an
editorial/quote beat.

## Diagrams

Diagrams (live SVG scenes and generated PNGs) share one palette and one shape vocabulary so they read as a set.
The palette is the `--ssp-fig-*` tokens; the vocabulary (boxes, the lock icon, arrow markers, the named figures)
is documented in [`diagrams.md`](diagrams.md). The Python generator in [`../figures/`](../figures/) emits PNGs
from the same palette. New diagram scene → read `diagrams.md` first.

## Rules

- **Contrast first.** Body text must clear AA on the surface. The neutral dark surface is tuned for it: amber
  accent on ink ≈ 12:1, bone text on ink ≈ 24:1, ash (soft ink) on ink ≈ 6:1, hairline ≈ 3:1 (structure only,
  never text). If you flip to a light surface, flip ink/bg together and re-check these.
- **One accent does the work.** Add semantic accents only when they *mean* something (warn / alarm / good).
- **Type: the scale above.** Mono for labels/eyebrows/code; display for headlines; sans for everything else.
- **The media is the star.** Chrome (HUD, labels, progress) stays quiet and out of the way. The held scene
  frame carries the screen.
- **Text over media needs a scrim.** Never set copy directly on a photo/video. Use the zone-scrim + text-shadow
  system in [`../patterns/text-over-media.md`](../patterns/text-over-media.md) so it stays legible.
- **Fonts & marks** live in [`../assets/`](../assets/) (`fonts/`, `svg/`, `images/`). Reference them from
  `tokens.css` (`@font-face`) or scenes.

## Where it's consumed

`app/src/main.tsx` imports `design/tokens.css`, so the whole player uses these variables. Change a token, restart
`pnpm dev` if needed, and every screen updates.
