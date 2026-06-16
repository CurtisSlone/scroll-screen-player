# Workflow — Build a presentation (end to end)

**Run when:** the operator wants to make a scroll-paced scene presentation from scratch. The orchestrator; it
chains the others.

## Steps

1. **Voice.** If `voice/VOICE.md` is unfilled, run `define-your-voice.md` first. Everything written downstream
   matches it.
2. **Pick a slug.** One id across all three spaces: `voice/scripts/<slug>.md`, `app/public/<slug>.<ext>`,
   `app/src/presentations/<slug>.ts`.
3. **Script.** Run `write-a-script.md` → `voice/scripts/<slug>.md`, one beat per scene, in the operator's voice.
4. **Design.** First time, set the look in `design/` (run `theme-it.md`); after that it carries over. Drop any
   logos/fonts/backgrounds in `assets/`.
5. **Media.** The operator brings the finished scene track (any tool) and drops it at `app/public/<slug>.<ext>`.
   *(This ICM presents finished media; it doesn't render it.)*
6. **Define + register.** Run `add-a-presentation.md`: stamp `app/src/presentations/<slug>.ts` with the scene
   list (matching the script's beats), register it in `index.ts`.
7. **Run.** From `app/`: `pnpm dev` → open `?p=<slug>`. Scroll through; check beats land where the script says.

## Pass when

Scrolling advances beat-by-beat (play then hold), the HUD labels match the script, the look is the operator's
design, and the copy is in the operator's voice. `pnpm build` green.
