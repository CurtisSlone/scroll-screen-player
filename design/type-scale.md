# Type scale

A confident, consistent scale, carried over from the carousel deck and adapted to the player's fluid (clamp)
sizing. The tokens are in [`tokens.css`](tokens.css); this is the reference for what each one is and when to
reach for it.

## The scale

| Role | Token | Family / weight | Tracking | Leading | Use for |
|---|---|---|---|---|---|
| Display headline | `--ssp-size-display` (≈48–104px) | display / 900 | `--ssp-track-tight` (-0.03em) | `--ssp-leading-tight` (1.04) | the hero line of a title beat |
| Scene title / H2 | `--ssp-size-h2` (≈34–62px) | display / 800 | — | 1.05 | the headline above a graphic/diagram scene |
| Support copy | `--ssp-size-support` (≈22–38px) | sans / 400 | — | `--ssp-leading-body` (1.5) | the secondary line under a headline |
| Label / eyebrow | `--ssp-size-label` (≈14–26px) | mono / 600 | `--ssp-track-label` (0.14em) | — | the small uppercase kicker; split-column labels |
| Caption | `--ssp-size-caption` (≈13–23px) | mono / 400 | 0.03em | — | a figure caption, a quiet footnote |

## Lessons from the carousel that this encodes

- **Headlines are heavy and tight.** Weight 900 with negative tracking (-0.03em) and tight leading (1.04) reads
  as confident and deliberate, not generic. The carousel ran headlines at a fixed 96px; the player uses a
  `clamp()` so the same proportion holds on any stage and in a portrait capture.
- **Mono carries the technical register.** Eyebrows, labels, and captions in mono with wide letter-spacing
  (0.14em, uppercase) signal "data / technical" and separate cleanly from the sans body. This is the single
  most repeatable move for a credible, engineering-grade look.
- **Two type jobs, two families.** Display for headlines, mono for labels/captions/code, sans for body. A serif
  only enters for an editorial or quote beat. Keep loaded weights minimal for load speed.
- **Support copy stays soft.** Secondary lines use `--ssp-ink-soft` (ash), not full bone. The hierarchy comes
  from weight and color, not just size.

## Rule

Reach for a token, never a one-off size in a scene. If a beat needs a size the scale does not have, add it to
the scale (and `tokens.css`) rather than hardcoding it, so the whole player stays in proportion.
