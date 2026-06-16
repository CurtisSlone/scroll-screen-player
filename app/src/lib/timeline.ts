import {ACCENT_VAR, type Presentation, type ResolvedScene} from '../presentations/types';

/**
 * Compute each beat's start time (seconds) from a presentation.
 *
 * Two modes, auto-detected:
 *  - TIMESTAMP: every scene has an explicit `start` (seconds). Used as-is.
 *  - DURATION:  scenes have `durationInFrames`; starts are derived the way a
 *    Remotion TransitionSeries does (scene i starts where i-1 ends, minus the
 *    transition overlap). fps defaults to 30, transitionFrames to 0.
 *
 * The end of the last beat comes from the media's actual duration at runtime,
 * so no total needs to be authored here.
 */
export function buildTimeline(p: Presentation): ResolvedScene[] {
  const resolve = (s: {accent?: keyof typeof ACCENT_VAR}) => ACCENT_VAR[s.accent ?? 'accent'];

  const timestampMode = p.scenes.length > 0 && p.scenes.every((s) => typeof s.start === 'number');
  if (timestampMode) {
    return p.scenes.map((s) => ({n: s.n, label: s.label, accent: resolve(s), start: s.start as number}));
  }

  const fps = p.fps ?? 30;
  const T = p.transitionFrames ?? 0;
  let frame = 0;
  return p.scenes.map((s) => {
    const start = frame / fps;
    frame += (s.durationInFrames ?? 0) - T;
    return {n: s.n, label: s.label, accent: resolve(s), start};
  });
}
