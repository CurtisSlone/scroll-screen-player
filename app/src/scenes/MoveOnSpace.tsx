import type {SceneProps} from '../presentations/types';

/**
 * MoveOnSpace — a native scene demonstrating input-driven motion: an SVG marker
 * advances one stop along a track each time you press Space (`step`), easing into
 * place via CSS. Pure React + CSS. Shows the "scroll = beats, space = movement
 * within a beat" model. `stops` = how many presses to reach the end.
 */
export function MoveOnSpace({
  step,
  stops = 4,
  label = 'press space to move',
  accent = 'var(--ssp-accent)',
}: SceneProps & {stops?: number; label?: string; accent?: string}) {
  const at = Math.min(step, stops);
  const pct = (at / stops) * 100;

  return (
    <div className="mover">
      <div className="mover__track">
        <div className="mover__fill" style={{width: `${pct}%`, background: accent}} />
        <svg
          className="mover__dot"
          style={{left: `${pct}%`}}
          width="64"
          height="64"
          viewBox="0 0 64 64"
          aria-hidden
        >
          <circle cx="32" cy="32" r="14" fill={accent} />
          <circle cx="32" cy="32" r="26" fill="none" stroke={accent} strokeWidth="3" opacity="0.35" />
        </svg>
      </div>
      <div className="mover__hint">
        <kbd>space</kbd> {label} · {at}/{stops}
      </div>
    </div>
  );
}
