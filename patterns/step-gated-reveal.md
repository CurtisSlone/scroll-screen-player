# Pattern — Step-gated reveal

Reveal content **one piece per Space press** inside a single beat. The live-presenting workhorse: scroll to the
beat, then reveal each point as you say it, so the audience never reads ahead.

## How
The scene maps `step` to how much is shown. Items at index `< step` are visible; the rest wait.

```tsx
export function Points({step, items}: SceneProps & {items: string[]}) {
  const shown = Math.min(step, items.length);
  return (
    <ul>
      {items.map((it, i) => (
        <li key={i} className={i < shown ? 'is-in' : ''}>{it}</li>
      ))}
    </ul>
  );
}
```

CSS does the motion (`opacity`/`transform` on `.is-in`, eased). `step` resets to 0 when the viewer scrolls to a
new beat, so re-entering replays cleanly.

## Notes
- Show a quiet affordance (`<kbd>space</kbd> reveal · n/total`) so the operator knows there's more.
- `BulletReveal` and (optionally) `CodeReveal`/`Terminal` use this. Cap `shown` at the item count.
- Pair with on-enter for the title (always visible) + step for the items (revealed).
