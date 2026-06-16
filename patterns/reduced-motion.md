# Pattern — Reduced motion (accessibility)

Some viewers set "reduce motion" at the OS level (vestibular sensitivity). Honor it: show the **final state**
instead of animating. It's a small habit that makes the player usable for everyone — and it's just good
engineering.

## How
The kit hooks already do this: `useTypewriter`, `useCountUp`, and `useStagger` all check `useReducedMotion()` and
jump straight to the finished state when it's true. So scenes built on those hooks are covered for free.

For **hand-rolled** animation (a CSS transition, a draw-on SVG), gate it yourself:

```tsx
const reduced = useReducedMotion();
// skip the transition / render at the end state when reduced
<path strokeDashoffset={active || reduced ? 0 : LEN}
      style={{transition: reduced ? 'none' : 'stroke-dashoffset 0.6s var(--ssp-ease)'}} />
```

## Rule
If you add motion that isn't driven by the kit hooks, check `useReducedMotion()` and provide a static end state.
Never trap meaning *only* in the motion — the held frame should read fine without having seen it animate.
