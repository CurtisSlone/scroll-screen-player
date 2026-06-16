---
name: scroll-scene
description: Build scroll-paced scene presentations (scrollytelling decks) and write their scripts in the operator's voice. Invoke whenever the user wants to build, theme, script, add a scene to, run, or export stills from a scroll-scene/scrollytelling presentation, or work on the player engine. Loads the Scroll-Scene Player ICM (an Interpreted Context Methodology): voice, design system, native scene kit, patterns, workflows, a parametric figure generator, and an opt-in still-capture path.
---

# /scroll-scene

This skill is the entry point to the **Scroll-Scene Player** ICM (Interpreted Context Methodology): a
self-contained package for building scroll-paced scene presentations and the scripts behind them, in the
operator's own voice.

## How to operate

1. **Read `CLAUDE.md` first.** It is the ICM's operating context: the format, the spaces, the load-bearing
   behavioral rules.
2. **Route with `ROUTING.md`.** For every request: classify → load the file(s) → apply (in the operator's voice,
   on the operator's design) → verify. `manifest.json` is the structured backing.
3. **Stay self-contained.** Everything lives in this folder. New design → `design/`. New asset → `assets/`. New
   script → `voice/scripts/`. New presentation → `app/`. New static diagram → `figures/`.

## What it can do

- **Build a presentation** end to end (voice → script → design → scenes → run): `workflows/build-a-presentation.md`.
- **Write in the operator's voice** — always defer to `voice/VOICE.md`.
- **Native scenes** — React + CSS components animated on enter and on Space: `workflows/native-scenes.md` + `patterns/`.
- **Design** — tokens, the type scale (`design/type-scale.md`), the diagram language (`design/diagrams.md`),
  and the text-over-media scrim system (`patterns/text-over-media.md`).
- **Static figures** — parametric SVG → PNG: `figures/gen.py` (`workflows/generate-figures.md`).
- **Opt-in still capture** — PNG per beat or a carousel PDF at 2x: `workflows/capture-stills.md` (`pnpm capture`).

## Hard rules (from CLAUDE.md)

- Write in the operator's voice, always. If `voice/VOICE.md` is empty, fill it first.
- Design lives in `design/tokens.css`, never scattered inline.
- One beat = one idea = one scroll section.
- Timing is computed from the scene list, never hand-authored.
- The player is a live scroll system; capture is a deliberate opt-in still path, not the default.

## Run

```
cd app && pnpm install        # first time
cd app && pnpm dev            # open ?p=<slug>
cd app && pnpm capture --slug <slug> [--format pdf]   # stills
python figures/gen.py         # static diagrams
```
