# Routing — find what you need, fast

The dispatch map. `CLAUDE.md` sends you here; `manifest.json` is the structured backing.

## The algorithm

For every request: **classify → load the file(s) → apply in the operator's voice + design → verify.** Check in
priority order.

1. **Setting up / "build me one" / "what's next"?** → §1 the build path.
2. **Voice / tone / vibe?** → §2.
3. **Writing a script (beats, narration)?** → §3.
4. **Design (look, palette, type, motion)?** → §4.
5. **Adding a presentation to the player (media + timing)?** → §5.
6. **Building an animated scene with code (terminal, SVG, chart, "move it on space")?** → §5b.
7. **Running / previewing it?** → §6.
8. **Nothing matches?** → §7 fallback.

---

## 1. The build path (end to end)

**Triggers:** set this up, build a presentation, make a scroll deck, start one, what's next, where do I begin.

→ **[`workflows/build-a-presentation.md`](workflows/build-a-presentation.md)** — the full path: define voice →
write the script in that voice → set the design → drop the media → define the scenes → run. Work it top to bottom
the first time; resume at the operator's current step after that.

---

## 2. Voice / vibe

**Triggers:** my voice, tone, vibe, how I sound, persona, who's talking, make it sound like me.

→ **[`voice/VOICE.md`](voice/VOICE.md)** — the operator's voice definition. If it's unfilled, run
**[`workflows/define-your-voice.md`](workflows/define-your-voice.md)** to fill it before writing any copy. All
script writing defers to this (CLAUDE.md rule 1).

---

## 3. Writing a script

**Triggers:** write the script, draft the beats, narration, what do I say, script for X.

→ **[`workflows/write-a-script.md`](workflows/write-a-script.md)** using **[`templates/script.md`](templates/script.md)**.
Author into **[`voice/scripts/<slug>.md`](voice/scripts/)** — one beat per scene, **in the operator's voice**
(`voice/VOICE.md`). One idea per beat.

---

## 4. Design

**Triggers:** colors, palette, fonts, type, motion, layout, theme, make it look like…, style.

→ **[`design/DESIGN.md`](design/DESIGN.md)** (the system) + **[`design/tokens.css`](design/tokens.css)** (the live
variables the player consumes) + **[`design/fonts.md`](design/fonts.md)** (the font menu — swap display/serif/mono
via tokens). Edit tokens here; the player follows. Use **[`workflows/theme-it.md`](workflows/theme-it.md)**.
Logos / marks / backgrounds / custom faces go in **[`assets/`](assets/)** (`svg/`, `images/`, `fonts/`).

Going deeper on look: **[`design/type-scale.md`](design/type-scale.md)** (the headline/label/caption scale and
its tokens), **[`design/diagrams.md`](design/diagrams.md)** (the diagram palette + shape vocabulary shared by live
scenes and generated figures), and the **[`patterns/text-over-media.md`](patterns/text-over-media.md)** scrim
system for legible copy on a photo/video (the `MediaFrame` scene).

---

## 5. Add a presentation to the player

**Triggers:** add my video, new presentation, hook up the media, register it, set the scene timing.

→ **[`workflows/add-a-presentation.md`](workflows/add-a-presentation.md)**: drop the media in `app/public/`,
stamp a definition (`app/src/presentations/<slug>.ts`) from **[`templates/presentation.ts`](templates/presentation.ts)**
with the scene list, and register it. Timing is **computed** from the scene list (`app/src/lib/timeline.ts`) —
don't hand-author start times.

---

## 5b. Build a native scene (animated with code)

**Triggers:** animate it, make it move, typing terminal, animated SVG, on space / on keypress, chart, code
reveal, no video, render it in the browser.

→ **[`workflows/native-scenes.md`](workflows/native-scenes.md)** + **[`patterns/`](patterns/)** (the techniques)
+ the snippet hooks in `app/src/lib/animation.ts`. A scene is a React + CSS component taking `{active, step}` —
animate on `active` (enter), advance on `step` (Space). Build it in `app/src/scenes/`, style from the `--ssp-*`
design tokens. **Kit:** `Terminal`, `TitleCard`, `BulletReveal`, `BigNumber`, `CodeReveal`, `ComparisonSplit`,
`MoveOnSpace`. Type menu: `design/fonts.md`.

---

## 5c. Capture stills (PNG / PDF export)

**Triggers:** export, still, screenshot, PNG, PDF, LinkedIn carousel, slides, thumbnail, get an image out.

→ **[`workflows/capture-stills.md`](workflows/capture-stills.md)**: `cd app && pnpm capture --slug <slug>`
(`--format pdf` for a multi-page carousel). Renders each held beat at 2x with reduced motion emulated — a
deliberate, opt-in still path. The live player itself is not an exporter; this is the way to get static images.

---

## 5d. Generate figures (static diagrams)

**Triggers:** make a diagram, figure, static SVG/PNG diagram, regenerate figures.

→ **[`workflows/generate-figures.md`](workflows/generate-figures.md)** + **[`figures/gen.py`](figures/gen.py)**:
`python figures/gen.py` writes `assets/images/fig-*.png` from parametric SVG. Stay in the vocabulary in
**[`design/diagrams.md`](design/diagrams.md)**. For an *animated* diagram in the player, build a live scene
(§5b) instead.

---

## 6. Run / preview

**Triggers:** run it, preview, open it, see it, dev server, scroll through it.

→ From `app/`: `pnpm install` (first time) then `pnpm dev`. Open `?p=<slug>` to pick a presentation. See
**[`app/README.md`](app/README.md)**.

---

## 7. Fallback

Say plainly it's not covered. Re-read **[`METHODOLOGY.md`](METHODOLOGY.md)** and work from first principles. Don't
invent a space or a convention that isn't here; if a real one is missing, propose adding it in the right place.
