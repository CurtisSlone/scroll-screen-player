# Workflow — Build a native scene

**Run when:** a beat should be animated with code instead of a video clip — a typing terminal, an animated SVG, a
chart, a code reveal, anything that moves.

A native scene is a React + CSS component. No render step, no mp4 — it animates live in the browser, styled by the
design tokens.

## The contract

A scene is a component taking **`SceneProps = { active: boolean; step: number }`**:

- **`active`** — true while this beat is on screen. Run on-enter animations here (e.g. start typing), then hold.
- **`step`** — increments each time the viewer presses **Space** while this beat is active (resets to 0 when
  they scroll to another beat). Use it to advance on keypress — move an SVG, reveal the next line, fire a
  transition.

## Steps

1. **Create the component** in `app/src/scenes/<Name>.tsx`. Take `SceneProps` (plus any content props). Pull
   colors/type from the `--ssp-*` design tokens (never hardcode); pull marks/faces from `assets/`.
2. **Animate:** on-enter via `active` (a timer, a CSS class, a transition), and/or on-input via `step` (drive a
   `transform`, an index, a count). Keep motion eased (`--ssp-ease`).
3. **Export it** from `app/src/scenes/index.ts`.
4. **Use it in a native presentation** (`app/src/presentations/<slug>.tsx`, `kind: 'native'`): each scene entry's
   `Component: ({active, step}) => <YourScene active={active} step={step} ... />`.
5. **Run:** `pnpm dev` → `?p=<slug>`. Scroll to the beat (it animates on enter); press Space to drive `step`.

## Reference scenes (the kit)

- `Terminal` — types `body` out on enter, then holds (blinking cursor). On the dark code surface.
- `MoveOnSpace` — an SVG marker that advances one stop per Space press (`step`), eased. The input-driven pattern.

## Pass when

The scene animates on enter and/or on Space, reads from the design tokens (restyles when tokens change), and
holds cleanly between inputs. `pnpm build` green.
