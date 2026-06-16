import {useTypewriter} from '../lib/animation';
import type {SceneProps} from '../presentations/types';

/**
 * Terminal — a native scene that types `body` out on enter (when active), then
 * holds with a blinking cursor. Pure React + CSS on the dark code surface
 * (design tokens). No video.
 */
export function Terminal({
  active,
  title = 'bash',
  body,
  cps = 38,
}: SceneProps & {title?: string; body: string; cps?: number}) {
  const shown = useTypewriter(body, active, cps);
  const done = shown.length >= body.length;
  return (
    <div className="term">
      <div className="term__bar">
        <span />
        <span />
        <span />
        <em>{title}</em>
      </div>
      <pre className="term__body">
        {shown}
        <span className={`term__cursor${done ? ' term__cursor--blink' : ''}`} />
      </pre>
    </div>
  );
}
