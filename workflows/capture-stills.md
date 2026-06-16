# Workflow — capture stills (opt-in still export)

Get static images OUT of a native presentation: one PNG per held beat, or a single
multi-page PDF (a LinkedIn-style carousel). The player stays a live scroll system;
this is a deliberate, separate path, not the default. It screenshots each beat's
**held final frame** at 2x DPI.

## When to use

- You want a LinkedIn document/carousel PDF from a deck you already built as scenes.
- You need thumbnails or stills for copy, a slide, or a preview.
- You do NOT want this for the live experience — that is just `pnpm dev`.

## Steps

1. **Have a native presentation** registered (`?p=<slug>` works in `pnpm dev`).
2. **Install deps** (first time): `cd app && pnpm install` (pulls `puppeteer` + `pdf-lib`).
3. **Run the capture:**
   ```bash
   cd app
   pnpm capture --slug <slug>                          # PNG per beat, 1080x1350
   pnpm capture --slug <slug> --format pdf             # one multi-page PDF
   pnpm capture --slug <slug> --width 1920 --height 1080   # 16:9
   pnpm capture --slug <slug> --out ./capture          # output dir
   ```
4. **Find the output** in `app/capture/` (PNGs `<slug>-01.png…` or `<slug>.pdf`).

## How it works (so you can trust it)

- Renders `?capture=<slug>&beat=N` — one beat, no chrome, no scroll.
- Emulates `prefers-reduced-motion: reduce`, so on-enter animations settle to their
  final held frame deterministically (no timing luck).
- Passes a high `step`, so step-gated content is fully revealed.
- Waits on `document.fonts.ready` before each shot; captures at `deviceScaleFactor: 2`.

## Pass bar

- One image per beat, in order, at the requested size.
- Type is crisp (2x), fonts loaded (no fallback flash).
- Each still matches the held frame you see when you scroll to that beat live.
- No HUD, progress bar, or section tags leak into the image.

## Gotchas

- The aspect ratio is the viewport you pass. Scenes are responsive, but a layout
  tuned for 16:9 may want adjustment at 4:5. Check the stills.
- Media-backed presentations are not captured here (you already have the video).
- This is a still of the *held* state. Mid-animation frames are not the goal.
