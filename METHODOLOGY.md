# Methodology — the scroll-paced scene player

## The format, in two sentences

A **scroll-paced scene player** breaks a piece into beats; each beat occupies one scroll section, and scrolling
down seeks the media to that beat, plays it, then freezes on its last frame until you scroll again. Think
scrollytelling meets teleprompter — you drive the media's pace with the scroll wheel instead of a play button, so
it's ideal for narrating or reviewing a cut beat-by-beat at your own speed.

## Why it works

- **The operator controls time.** No fixed playback clock. You linger on a beat as long as you're talking, then
  scroll on. Perfect for pacing a voiceover, rehearsing, or walking an audience through something live.
- **Beats, not a blob.** Forcing content into discrete scenes makes the structure obvious and the pacing
  deliberate. Each scene is one idea.
- **Hold, don't loop.** A beat plays once and *holds* on its last frame. The held frame is the resting state you
  talk over; the next scroll is the cut.

## Two kinds of scene

A presentation is **either**:

- **Media-backed** — scenes are segments of a finished video. The player seeks to each beat, plays it, holds.
  Timing comes from the scene list (durations or timecodes), computed not hand-authored.
- **Native** — scenes are **React + CSS components** rendered live: a terminal that types itself, an animated
  SVG, a chart, a code reveal. No video, no render step. The component animates on enter (and on input — see
  below) and holds. This is the "make it move with code" mode.

Both share the same scroll-paced shell, design, and voice. Mix freely.

## The inputs (the spaces)

1. **Voice** (`voice/`) — who's talking. The script is written in the operator's voice, one beat per scene.
2. **Design** (`design/`) — how it looks. Palette, type, motion, layout. Both the chrome *and* native scenes read
   from these tokens. Plus **assets** (`assets/`) — SVGs, images, fonts that scenes use.
3. **Scenes** (`app/`) — what's on screen: a media track + scene list, **or** native scene components.

## Interaction model

- **Scroll** = move between beats (one beat per scroll section; play/animate then hold).
- **Space** = movement *within* a beat. Native scenes receive a `step` that increments on each Space press
  (resets when you scroll on) — advance an SVG, reveal the next line, fire a transition on keypress.

## Principles

- **One beat = one idea = one scroll section.**
- **Author in voice, style in design, never inline.**
- **The scene list is the single source of truth for timing.** Change a duration → the player re-derives the rest.
- **Self-paced by default.** Never auto-advance. The scroll is the only control that matters.
- **Honest beats.** A beat should pay off what its scroll promised; don't tease a beat the media doesn't deliver.

## What it is not

It is not a *video exporter* — native scenes animate live in the browser, and media scenes play a file you
already have; nothing renders out to an mp4 here. There is an opt-in *still* path (`pnpm capture` shoots a PNG
per held beat, or a carousel PDF, at 2x — see `workflows/capture-stills.md`), but that is a deliberate side door,
not the live experience. It's not an auto-playing video (the scroll is the control), and not bound to any one
design or voice — those are the operator's, in `design/` and `voice/`.
