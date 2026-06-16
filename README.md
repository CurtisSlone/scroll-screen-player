# Scroll-Scene Player

A self-contained **ICM (Interpreted Context Methodology)** for building **scroll-paced scene presentations**: each
beat fills one scroll section, and scrolling down seeks the media to that beat, plays it, then holds on its last
frame until you scroll again. Scrollytelling meets teleprompter, driven by the scroll wheel. (See
[`METHODOLOGY.md`](METHODOLOGY.md).)

It is routable like a companion: an AI agent reads [`CLAUDE.md`](CLAUDE.md) → [`ROUTING.md`](ROUTING.md) →
[`manifest.json`](manifest.json) to help you build one. And it is self-contained: voice, design, assets, and the
player engine all live in this folder.

## The spaces

- **[`voice/`](voice/)** — who's talking. Define your voice in `VOICE.md`; write scripts in it under `scripts/`.
- **[`design/`](design/)** — how it looks. `DESIGN.md` + the live `tokens.css` the player consumes.
- **[`assets/`](assets/)** — `svg/`, `images/`, `fonts/` for logos, marks, backgrounds, custom faces.
- **[`app/`](app/)** — the engine. Vite + React scroll player; one app, many presentations.
- **[`workflows/`](workflows/)** — runbooks. **[`templates/`](templates/)** — script + presentation skeletons.

## Quick start

```
cd scroll-scene-player/app && pnpm install && pnpm dev
```

Empty on first run. To add a presentation: define your voice, write a script (`voice/scripts/<slug>.md`), drop
the scene media (`app/public/<slug>.mp4`), `pnpm new-presentation <slug>`, fill the scenes, register it, open
`?p=<slug>`. Full path: [`workflows/build-a-presentation.md`](workflows/build-a-presentation.md).

## Layout

```
CLAUDE.md · ROUTING.md · manifest.json · METHODOLOGY.md   # the ICM brain
voice/     (VOICE.md, scripts/)        # operator voice + scripts
design/    (DESIGN.md, tokens.css)     # the look the player consumes
assets/    (svg/, images/, fonts/)     # drop-in design assets
app/       (Vite + React engine)       # the scroll player + public/ media
workflows/ · templates/
```
