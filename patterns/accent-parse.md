# Pattern — Accent parsing (`*word*` → accent color)

A small, high-leverage authoring convention from the carousel: wrap a word or phrase in `*asterisks*` in
headline copy, and it renders in the accent color. The author controls emphasis from plain text, no markup, no
per-scene styling.

```
"Zero Trust, based on *proof*."   →   Zero Trust, based on [proof in amber].
```

## How

The helper `accentize()` (`app/src/lib/text.tsx`) splits on `*` and wraps the odd-indexed segments in an accent
span. Scenes that render headlines (e.g. `TitleCard`) run their text through it.

```tsx
import {accentize} from '../lib/text';
// ...
<h1 className="title__h">{accentize(text, accent)}</h1>
```

## Rules (enforce in the script + voice layer)

- **Balanced pairs only.** An odd number of `*` breaks the split. One accent per headline is usually plenty.
- **Accent the noun that matters**, not a verb or filler. The emphasis should survive being read alone.
- **House style still applies.** No em dashes. Confident, present tense. (This mirrors the `// No em dashes.`
  note that rode along in the carousel content model, and the operator's voice in `voice/VOICE.md`.)

## Notes

- Purely a render-time transform, so it is reduced-motion and capture safe.
- The accent defaults to `--ssp-accent`; pass a semantic accent (`var(--ssp-warn)`, etc.) for a beat that means
  caution or success.
