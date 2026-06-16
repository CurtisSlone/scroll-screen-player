# Pattern — Drive modes (what advances a scene)

A native scene gets `{active, step}`. Three ways to drive its animation; pick by intent.

## 1. On-enter (the default)
Animation runs when the beat lands (`active` flips true), then holds. Best for: a stat counting up, a headline
assembling, code revealing, a terminal typing. The viewer scrolls in, it plays once, it rests.

```tsx
const shown = useStagger(words.length, active); // or useTypewriter / useCountUp
```

## 2. On-step (Space)
Animation advances each time the viewer presses Space (`step` increments; resets when they scroll on). Best for:
live talks — reveal one bullet/line at a time, move a marker, fire a transition exactly when you say it.

```tsx
const revealed = Math.min(step, items.length);
```

## 3. Scroll-scrub (advanced)
Animation position tracks scroll *within* a taller, non-snapped section (scroll = the timeline). Best for: a
single scene you want to scrub forward and back. Costs the snap feel, so use sparingly and per-scene.

## Rule of thumb
Reach for **on-enter** for anything that should "just play" when seen; **on-step** when the operator wants to
control the beat live; **scrub** only when scrubbing itself is the point.
