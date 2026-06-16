import {useEffect, useState} from 'react';
import type {SceneProps} from '../presentations/types';

/**
 * BulletReveal — points stagger in automatically on enter (`active`), then hold.
 * (Scroll/Space advance between beats; reveals play themselves.)
 */
export function BulletReveal({
  active,
  title,
  items,
  accent = 'var(--ssp-accent)',
  perItemMs = 480,
}: SceneProps & {title?: string; items: string[]; accent?: string; perItemMs?: number}) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!active) {
      setShown(0);
      return;
    }
    setShown(1);
    let i = 1;
    const id = setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= items.length) clearInterval(id);
    }, perItemMs);
    return () => clearInterval(id);
  }, [active, items.length, perItemMs]);

  return (
    <div className="bullets">
      {title && (
        <h2 className="bullets__title" style={{borderColor: accent}}>
          {title}
        </h2>
      )}
      <ul>
        {items.map((it, i) => (
          <li key={i} className={i < shown ? 'is-in' : ''}>
            <span className="bullets__dot" style={{background: accent}} />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
