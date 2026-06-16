# Workflow — Add a presentation to the player

**Run when:** the script + scene media exist and you want them playing in the scroll player.

## Steps

1. **Drop the media:** `app/public/<slug>.<ext>` (mp4/webm). Keep originals in `assets/`; `app/public/` is what
   ships.
2. **Scaffold the def** (from `app/`): `pnpm new-presentation <slug> "Title"` → `app/src/presentations/<slug>.ts`.
3. **Fill `scenes[]`** — one entry per beat in the script, in order. Choose a timing mode:
   - **Duration mode:** `durationInFrames` per scene + `fps` + `transitionFrames` (e.g. straight from a Remotion
     `TransitionSeries` — same numbers).
   - **Timestamp mode:** a `start` (seconds) per scene, when you only know timecodes.
   Set each scene's `label` (HUD text) and `accent` (a design token: accent/warn/alarm/good/ink).
4. **Register** in `app/src/presentations/index.ts` (import the module, push onto `PRESENTATIONS`).
5. **Run:** `pnpm dev` → `?p=<slug>`. Scroll through; confirm beats land where the script expects.

## Pass when

It loads at `?p=<slug>`, scrolling plays-then-holds each beat, labels match the script, and `pnpm build` is green.

## Keep in sync

`scenes[]` is the single source of truth for timing (the player computes starts). If the media is recut, update
the durations/timestamps here and re-drop the file. Don't hand-author a separate timeline.
