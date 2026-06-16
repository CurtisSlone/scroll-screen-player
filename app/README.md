# app/ — the scroll-scene player engine

Vite + React 19. One app, many presentations. Plays a presentation's scene media scroll-paced: scroll into a
beat, it seeks + plays, then holds. Styled entirely by the shared tokens in
[`../design/tokens.css`](../design/tokens.css).

## Run

```
cd scroll-scene-player/app
pnpm install      # first time
pnpm dev          # open the printed localhost URL
```

With no presentations registered yet, it shows onboarding. Add one (below), then open `?p=<slug>`.

## Add a presentation

1. Drop the scene media: `public/<slug>.mp4`.
2. `pnpm new-presentation <slug> "Title"` → writes `src/presentations/<slug>.ts`.
3. Fill `scenes[]` — one beat per scene. Either:
   - **Duration mode:** `durationInFrames` per scene + `fps` + `transitionFrames` (e.g. from a Remotion
     `TransitionSeries`), or
   - **Timestamp mode:** a `start` (seconds) per scene (when you only know timecodes).
4. Register it in `src/presentations/index.ts` (import + push onto `PRESENTATIONS`).
5. `pnpm dev` → `?p=<slug>`.

Start times are **computed** (`src/lib/timeline.ts`); the last beat ends at the media's real duration. No
hand-authored timeline to drift.

## Layout

```
src/
  App.tsx                  # viewer + picker + onboarding; seek-and-hold scroll logic
  main.tsx                 # imports ../../design/tokens.css then app.css
  app.css                  # chrome, all colors/fonts via --ssp-* tokens
  lib/timeline.ts          # scenes → start times (duration or timestamp mode)
  presentations/
    types.ts               # Presentation shape + accent → token map
    index.ts               # registry (ships empty)
public/                    # <slug>.mp4 per presentation (+ any assets to serve)
scripts/new-presentation.mjs
```

## Build / preview

```
pnpm build      # tsc + vite build
pnpm preview
```

> Runs from a dev/preview server. The app imports `../design/tokens.css` (allowed via `server.fs.allow` in
> `vite.config.ts`), so editing the design tokens restyles the whole player.
