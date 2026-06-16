# Workflow — Theme it

**Run when:** making the player look like the operator's brand (or just changing the look).

All look lives in `design/` so the whole player stays consistent (CLAUDE.md rule 2). Don't put one-off colors in
the app.

## Steps

1. **Edit the tokens.** Open `design/tokens.css` and set the `--ssp-*` variables: surface (`bg`/`raised`/`edge`),
   ink (`ink`/`ink-soft`/`hairline`), accent (`accent` + optional `warn`/`alarm`/`good`), and type
   (`font-sans`/`font-mono`). The app imports this file, so every screen follows.
2. **Custom fonts?** Put `.woff2` files in `assets/fonts/`, add `@font-face` rules at the top of
   `design/tokens.css`, then point `--ssp-font-sans` / `--ssp-font-mono` at them.
3. **Marks / backgrounds?** Put SVGs/images in `assets/`; copy any the player serves into `app/public/`.
4. **Check contrast.** Body text must clear AA on the surface. If you go to a dark surface, flip `bg` and `ink`
   together.
5. **Document intent** in `design/DESIGN.md` if you add a token or a rule, so it stays coherent.

## Pass when

The look reads as the operator's, contrast passes, and the chrome stays quiet (the held scene is the star). One
accent unless a second one *means* something.
