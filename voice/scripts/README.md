# scripts/

The operator's scripts live here, one file per presentation: `voice/scripts/<slug>.md`. Each is written **in the
operator's voice** (see [`../VOICE.md`](../VOICE.md)), broken into **beats** — one beat per scene in the player.

- Start from [`../../templates/script.md`](../../templates/script.md).
- One idea per beat. The beat's narration is what you say while its scene holds on screen.
- Keep the slug consistent across the three spaces: `voice/scripts/<slug>.md`, `app/public/<slug>.<ext>`, and
  `app/src/presentations/<slug>.ts`.

`examples/` is for keeping a couple of finished scripts around as voice references.
