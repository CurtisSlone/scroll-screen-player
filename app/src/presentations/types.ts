import type {FC} from 'react';

// A presentation is EITHER media-backed (play a finished video scroll-paced) OR
// native (scenes are React components animated with CSS/JS). One module per
// presentation under this folder, registered in index.ts.

export type AccentKey = 'accent' | 'warn' | 'alarm' | 'good' | 'ink';

/** Maps an accent key to its design token (design/tokens.css). */
export const ACCENT_VAR: Record<AccentKey, string> = {
  accent: 'var(--ssp-accent)',
  warn: 'var(--ssp-warn)',
  alarm: 'var(--ssp-alarm)',
  good: 'var(--ssp-good)',
  ink: 'var(--ssp-ink)',
};

// ── Media-backed presentations ────────────────────────────────────────────────
export type SceneInput = {
  n: string;
  label: string;
  accent?: AccentKey;
  /** DURATION mode: frames this scene runs (with presentation.fps + transitionFrames). */
  durationInFrames?: number;
  /** TIMESTAMP mode: explicit start time in seconds. */
  start?: number;
};

export type Presentation = {
  kind?: 'media';
  slug: string;
  title: string;
  /** Media filename served from app/public/. */
  media: string;
  fps?: number;
  transitionFrames?: number;
  scenes: SceneInput[];
};

export type ResolvedScene = {n: string; label: string; accent: string; start: number};

// ── Native presentations (React/CSS scenes — no video) ─────────────────────────
/**
 * Props every native scene receives:
 *  - `active`: true while this beat is the one on screen (use it to run on-enter
 *    animations like a typewriter, then hold).
 *  - `step`: increments each time the viewer presses Space while this beat is
 *    active (resets to 0 when you scroll to another beat). Use it to advance an
 *    animation on keypress — move an SVG, reveal the next line, fire a transition.
 *
 * The split: scroll = move between beats; Space = movement within a beat.
 */
export type SceneProps = {active: boolean; step: number};

export type NativeScene = {
  n: string;
  label: string;
  /** Optional on-screen headline shown above the scene (for graphic scenes). */
  title?: string;
  accent?: AccentKey;
  Component: FC<SceneProps>;
};

export type NativePresentation = {
  kind: 'native';
  slug: string;
  title: string;
  scenes: NativeScene[];
};

export type AnyPresentation = Presentation | NativePresentation;
