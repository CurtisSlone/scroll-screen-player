# Scroll-Scene Player — an ICM

This directory is an **ICM (Interpreted Context Methodology)**: a self-contained, routable package an AI agent
reads as its operating context for one job. The job here is helping an **operator** build **scroll-paced scene
presentations** — and produce the scripts behind them in the operator's own voice.

> **The format (read [`METHODOLOGY.md`](METHODOLOGY.md) first):** a scroll-paced scene player breaks a piece into
> beats; each beat fills one scroll section, and scrolling down seeks the media to that beat, plays it, then
> freezes on its last frame until you scroll again. Scrollytelling meets teleprompter — the operator drives the
> pace with the scroll wheel instead of a play button.

This is self-contained. It does not depend on any outside project. Everything needed lives in this folder.

---

## Routing — do this first

**[`ROUTING.md`](ROUTING.md) is the dispatch map.** For every request:
**classify → load the file(s) → apply (in the operator's voice, on the operator's design) → verify.** Priority:

1. **First time / "set this up"?** → [`workflows/build-a-presentation.md`](workflows/build-a-presentation.md) — the
   end-to-end path (voice → script → design → media → run).
2. **Defining who's talking?** (voice, tone, vibe) → [`voice/`](voice/) (`voice/VOICE.md`).
3. **Writing a script?** (beats, narration) → [`workflows/write-a-script.md`](workflows/write-a-script.md) →
   author into [`voice/scripts/`](voice/scripts/) in the operator's voice.
4. **Styling it?** (palette, type, motion, layout) → [`design/`](design/) (`design/DESIGN.md`).
5. **Adding a presentation to the player?** (media + scene timing) →
   [`workflows/add-a-presentation.md`](workflows/add-a-presentation.md) → [`app/`](app/).
6. **No match?** → say so; don't invent. Fall back to first principles + `METHODOLOGY.md`.

`manifest.json` is the structured backing (spaces, workflows, file index) for when ROUTING.md isn't enough.

## The spaces

- **[`voice/`](voice/)** — *who's talking.* `VOICE.md` is where the operator defines their voice and vibe; every
  script is written **in that voice**. Scripts live in `voice/scripts/`. This is the authoring layer.
- **[`design/`](design/)** — *how it looks.* The presentation design system: palette, type, motion, layout
  (`DESIGN.md`) and the live tokens (`tokens.css`) the player consumes. Change design here, the player follows.
  Deeper: `type-scale.md` (the headline/label scale + tokens) and `diagrams.md` (the diagram palette + shape
  vocabulary shared by live scenes and generated figures).
- **[`assets/`](assets/)** — *what's in it.* Drop-in `svg/`, `images/`, `fonts/` for logos, marks, backgrounds,
  custom faces. The player and scenes reference these.
- **[`figures/`](figures/)** — *static diagrams.* `gen.py` renders parametric SVG to `assets/images/fig-*.png`
  at 2x, from the same palette as the live scenes. The static path for diagrams; live animated diagrams are
  scenes in `app/`. See `design/diagrams.md`.
- **[`app/`](app/)** — *the engine.* The self-contained scroll player (Vite + React). One app, many
  presentations, in two modes: **media-backed** (plays a finished video, seek + hold) and **native** (scenes are
  React + CSS components — a typing terminal, an animated SVG — rendered live, no video). It reads
  `design/tokens.css`, serves media/assets from `app/public/`, and ships a native scene kit in
  [`app/src/scenes/`](app/src/scenes/).
- **[`patterns/`](patterns/)** — the *how* of native scenes: drive modes (enter/step/scrub), step-gated reveal,
  draw-on SVG, reduced motion. The kit components and the snippet hooks (`app/src/lib/animation.ts`) are built
  from these. Read before authoring a new scene.
- **[`workflows/`](workflows/)** — runbooks you *run*, each with concrete steps + a pass bar.
- **[`templates/`](templates/)** — the skeletons (a script, a presentation definition).

The native scene kit (`app/src/scenes/`): `Terminal`, `TitleCard`, `BulletReveal`, `BigNumber`, `CodeReveal`,
`ComparisonSplit`, `MoveOnSpace`. Type is the font menu in [`design/fonts.md`](design/fonts.md).

## Behavioral rules (load-bearing)

1. **Write in the operator's voice — always.** Before authoring any script copy, load `voice/VOICE.md` and match
   it. If it's empty, help the operator fill it first (`workflows/define-your-voice.md`). Never impose a generic
   voice over theirs.
2. **Design lives in `design/`, not inline.** Style decisions go in `design/tokens.css` + `DESIGN.md` so the
   whole player stays consistent. Don't scatter one-off colors in the app.
3. **One beat, one idea.** A scene is a single beat. If a beat has two ideas, it's two scenes
   (`METHODOLOGY.md`).
4. **Timing is computed, never hand-authored.** A presentation lists scenes with durations (or explicit start
   times); `app/src/lib/timeline.ts` derives the rest. Keep the scene list as the single source of truth.
5. **Self-contained.** Don't reach outside this folder. New design → `design/`. New asset → `assets/`. New
   script → `voice/scripts/`. New presentation → `app/`.
6. **Honest pace.** The format is for the operator to go at their own speed — don't auto-advance, don't rush the
   beats. **Scroll moves between beats; Space drives movement within a beat** (native scenes get a `step` that
   increments on Space). The viewer is in control.

7. **Native scenes are React + CSS, styled by the tokens.** When building a native scene (animated SVG, terminal,
   chart…), it's a component taking `{active, step}` — animate on `active` (enter), advance on `step` (Space).
   Pull colors/type from the `--ssp-*` design tokens and assets from `assets/`. Add it to `app/src/scenes/`. See
   `workflows/native-scenes.md`.

8. **Use the design scale, never one-off styling.** Headlines/labels/captions come from the type scale
   (`design/type-scale.md`); diagrams come from the shared palette + vocabulary (`design/diagrams.md`); copy on a
   photo/video uses the scrim system (`patterns/text-over-media.md`, the `MediaFrame` scene); `*asterisk*`
   accents in a headline use `accentize()` (`patterns/accent-parse.md`). These are the carousel-deck lessons,
   codified — reach for them instead of reinventing.

9. **Capture is an opt-in still path, not the default.** The player is a live scroll system. To get static
   images out (PNG per beat, or a carousel PDF), use `workflows/capture-stills.md` (`pnpm capture`). It shoots
   each *held* beat at 2x with reduced motion emulated. Don't wire export into the live experience.

## What this is not

- Not a video *exporter* — native scenes animate live in the browser; media scenes play a file you already have.
  Nothing renders out to an mp4 here. (There IS an opt-in *still* path — `pnpm capture` shoots PNG/PDF of held
  beats — but that is a deliberate side door, not the live experience.)
- Not a fixed brand — `design/` and `voice/` are the operator's to define. Ships neutral.
- Not tied to any one project — it's a portable methodology.
