import {useEffect, useRef} from 'react';
import {createTimeline} from 'animejs';
import {useReducedMotion} from '../lib/animation';
import type {SceneProps} from '../presentations/types';
import {accentize} from '../lib/text';

/**
 * MediaFrame — a full-bleed image with a zone scrim and legible copy on top.
 * The carousel's text-over-media system, as a native scene: pick the zone by where
 * the words sit (upper | center | full) and the scrim keeps them readable over any
 * image. Headline supports *asterisk* accents. See patterns/text-over-media.md.
 *
 * Entrance is driven by anime.js (eyebrow -> headline -> support stagger in),
 * consistent with the design-heavy scenes. Honors reduced motion and settles to a
 * clean held frame for capture. `src` is a path under app/public/ (e.g. 'images/x.jpg').
 */
export type Zone = 'upper' | 'center' | 'full';

export function MediaFrame({
  active,
  src,
  headline,
  support,
  eyebrow,
  zone = 'upper',
  accent = 'var(--ssp-accent)',
}: SceneProps & {
  src: string;
  headline: string;
  support?: string;
  eyebrow?: string;
  zone?: Zone;
  accent?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = (s: string) => el.querySelector(s) as HTMLElement | null;
    const lines = [q('[data-eyebrow]'), q('[data-h]'), q('[data-support]')].filter(Boolean) as HTMLElement[];

    // Inactive or reduced motion: jump to the resting state (held frame for capture).
    if (!active || reduced) {
      lines.forEach((n) => {
        n.style.opacity = active ? '1' : '0';
        n.style.transform = 'none';
      });
      return;
    }

    const intro = createTimeline({defaults: {ease: 'outCubic'}});
    lines.forEach((n, i) => {
      intro.add(n, {opacity: [0, 1], translateY: [18, 0], duration: 560}, i === 0 ? 0 : '-=380');
    });

    return () => {
      intro.pause();
    };
  }, [active, reduced]);

  return (
    <div className={`mediaframe mediaframe--${zone}`} ref={root}>
      <img className="mediaframe__img" src={`${import.meta.env.BASE_URL}${src}`} alt="" />
      <div className="mediaframe__scrim" />
      <div className="mediaframe__text">
        {eyebrow && (
          <div className="mediaframe__eyebrow" data-eyebrow style={{color: accent, opacity: 0}}>
            {eyebrow}
          </div>
        )}
        <h1 className="mediaframe__h" data-h style={{opacity: 0}}>
          {accentize(headline, accent)}
        </h1>
        {support && (
          <p className="mediaframe__support" data-support style={{opacity: 0}}>
            {support}
          </p>
        )}
      </div>
    </div>
  );
}
