import {useStagger} from '../lib/animation';
import type {SceneProps} from '../presentations/types';

/**
 * TitleCard — a headline beat. Words rise in one-by-one on enter (kinetic text),
 * then hold. Optional eyebrow. Uses the display font + design tokens.
 */
export function TitleCard({
  active,
  text,
  eyebrow,
  accent = 'var(--ssp-accent)',
}: SceneProps & {text: string; eyebrow?: string; accent?: string}) {
  const words = text.split(' ');
  const shown = useStagger(words.length, active, 80);
  return (
    <div className="title">
      {eyebrow && (
        <div className="title__eyebrow" style={{color: accent}}>
          {eyebrow}
        </div>
      )}
      <h1 className="title__h">
        {words.map((w, i) => (
          <span key={i} className={`title__w${i < shown ? ' is-in' : ''}`}>
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </h1>
      <div className="title__rule" style={{background: accent, transform: `scaleX(${shown >= words.length ? 1 : 0})`}} />
    </div>
  );
}
