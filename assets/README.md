# assets/

Drop-in design assets. Self-contained — keep everything the presentations need here.

- **`svg/`** — logos, marks, icons, decorative shapes. Inline them in scenes or reference by path.
- **`images/`** — backgrounds, screenshots, photos, textures.
- **`fonts/`** — custom faces (`.woff2` preferred). Wire them up with `@font-face` in
  [`../design/tokens.css`](../design/tokens.css), then point `--ssp-font-sans` / `--ssp-font-mono` at them.

To use an asset in the player, copy or symlink it under `app/public/` (served at the app root) or import it from
the app. Keep the originals here as the source of truth; `assets/` is the library, `app/public/` is what ships.
