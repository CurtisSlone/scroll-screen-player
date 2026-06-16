# Font menu

Type is set by tokens in [`tokens.css`](tokens.css): `--ssp-font-sans` (body/UI), `--ssp-font-display`
(headlines), `--ssp-font-serif` (editorial/quotes), `--ssp-font-mono` (code/labels). Change a token → the whole
player follows. Loaded families are listed in `app/index.html`.

## Loaded & ready (just point a token at one)

| Role | Default | Also loaded |
|---|---|---|
| Sans (body) | **Inter** | — |
| Display (headlines) | **Space Grotesk** | **Anton** (condensed impact) |
| Serif (editorial) | **Fraunces** | **DM Serif Display** (clean high-contrast) |
| Mono (code) | **JetBrains Mono** | **IBM Plex Mono** |

Example — make headlines impact-style:
```css
--ssp-font-display: 'Anton', sans-serif;
```

## Add more (one line, then use)

Strong extras worth pulling in (append to the `family=` chain in `app/index.html`, then set a token):

- **Montserrat** — geometric, confident; the safe presentation workhorse.
- **Oswald** — condensed, fits long headlines on one line in 16:9.
- **Archivo Black** — wide, punchy single-weight grotesque.
- **Playfair Display** — classic high-contrast editorial serif.
- **Space Mono** — quirky mono for labels.

```html
<!-- in index.html, add to the href chain -->
&family=Montserrat:wght@600;800&family=Oswald:wght@500;700
```

## Self-host (offline / brand faces)

Drop `.woff2` files in [`../assets/fonts/`](../assets/fonts/), `@font-face` them at the top of `tokens.css`, then
point the token at the family name:

```css
@font-face {
  font-family: 'My Brand';
  src: url('../assets/fonts/my-brand.woff2') format('woff2');
  font-weight: 400 800;
  font-display: swap;
}
:root { --ssp-font-display: 'My Brand', sans-serif; }
```

## Rules (from DESIGN.md)

One display family, one mono; a serif only when an editorial/quote beat wants it. Keep weights minimal (load
speed). Mono carries labels/eyebrows/code; display carries headlines; sans carries everything else.

Sources for the curated picks:
[Muzli — Best Free Google Fonts 2026](https://muz.li/blog/best-free-google-fonts-for-2026/) ·
[MadeGood — Best Display Fonts 2026](https://madegooddesigns.com/best-display-fonts/) ·
[FontPreview — Best Google Fonts for Presentations](https://fontpreview.online/best-google-fonts-for-presentations)
