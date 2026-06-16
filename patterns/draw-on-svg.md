# Pattern — Draw-on SVG

Make an SVG stroke (a path, an underline, a connector, a diagram edge) *draw itself in* — on enter or per Space
press. The trick is animating `stroke-dashoffset` from the path's length down to 0.

## How
Set the dash array to the path length, offset by the same amount (fully "undrawn"), then transition the offset
to 0.

```tsx
export function Draw({active}: SceneProps) {
  const LEN = 320; // path length (getTotalLength() or eyeball it)
  return (
    <svg viewBox="0 0 320 80">
      <path
        d="M4 40 H316"
        fill="none"
        stroke="var(--ssp-accent)"
        strokeWidth={6}
        strokeDasharray={LEN}
        strokeDashoffset={active ? 0 : LEN}
        style={{transition: 'stroke-dashoffset 0.6s var(--ssp-ease)'}}
      />
    </svg>
  );
}
```

## Notes
- For multi-segment diagrams, give each path its own offset and stagger via `step` (segment `i` draws when
  `step > i`) or via `useStagger`.
- Get an exact length with `ref.getTotalLength()` in a `useEffect` if eyeballing drifts.
- Honor reduced motion: when `useReducedMotion()` is true, render at offset 0 (fully drawn) with no transition.
