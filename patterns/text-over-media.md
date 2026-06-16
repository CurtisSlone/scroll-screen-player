# Pattern — Text over media (the scrim system)

Copy set directly on a photo or video is unreadable the moment the image gets busy. The fix, carried over from
the carousel deck: a **zone scrim** (a gradient that is opaque where the text sits and transparent where it
does not) plus a **text-shadow backstop**. The image still shows; the words stay legible.

This is the technique behind the `MediaFrame` scene component (`app/src/scenes/MediaFrame.tsx`).

## The two layers

1. **Scrim** — an absolutely-positioned gradient over the image, tuned per *zone* (where the text lands).
2. **Text-shadow backstop** — a soft dark halo on the text itself, so it survives even if the scrim is thin
   over a bright patch. This is a safety net, not the primary mechanism.

```css
/* backstop on the text layer */
.mediaframe__text { text-shadow: 0 2px 18px rgba(0, 0, 0, 0.65); }
```

## Three zones (pick by where the copy sits)

Opacity stops are the carousel's tuned values. Nudge by 0.05–0.10 for a specific image.

- **Upper** — headline stacked at the top. Opaque at top, fades to near-transparent mid-frame, recovers a
  little at the bottom for footer safety.
  ```
  linear-gradient(180deg, rgba(11,11,12,0.96) 0%, rgba(11,11,12,0.82) 63%, rgba(11,11,12,0.12) 82%, rgba(11,11,12,0.50) 100%)
  ```
- **Center** — copy centered vertically. Light at the edges so the image breathes top and bottom, opaque
  through the middle band where the text is.
  ```
  linear-gradient(180deg, rgba(11,11,12,0.30) 0%, rgba(11,11,12,0.95) 37%, rgba(11,11,12,0.95) 71%, rgba(11,11,12,0.32) 100%)
  ```
- **Full** — tall or two-column content. Sustained opacity top-to-bottom, easing only at the very bottom.
  ```
  linear-gradient(180deg, rgba(11,11,12,0.96) 0%, rgba(11,11,12,0.80) 87%, rgba(11,11,12,0.55) 100%)
  ```

The RGB is the stage ink (`#0b0b0c`). If the operator themes to a light surface, switch the scrim base to the
light ink and invert the text color.

## Notes

- **Tie the scrim to the zone, not the image.** Authoring stays simple: pick `upper | center | full` by where
  the words go.
- **Object-fit cover for backgrounds**, `contain` for diagrams. A background image fills the frame and may crop;
  a diagram must show whole.
- **Test with the real image.** The stops are a strong default, not a guarantee. Busy or bright photos want a
  step more opacity.
- **Reduced motion is unaffected** — a scrim is static, so it is safe in every mode and in capture stills.
