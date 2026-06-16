import {useStagger} from '../lib/animation';
import type {SceneProps} from '../presentations/types';

export type CodeLine = {text: string; mark?: 'good' | 'bad' | 'note'};

// Bright marks — correct on the dark code surface (they'd wash out on paper).
const MARK: Record<NonNullable<CodeLine['mark']>, string> = {
  good: '#7fd18b',
  bad: '#e5604d',
  note: '#f2a65a',
};

/**
 * CodeReveal — a dark code/terminal panel whose lines reveal in sequence on
 * enter, with optional per-line highlight (good/bad/note). The "walk the code"
 * scene. Frame-free; pure stagger.
 */
export function CodeReveal({
  active,
  filename,
  lines,
}: SceneProps & {filename?: string; lines: CodeLine[]}) {
  const shown = useStagger(lines.length, active, 120);
  return (
    <div className="code">
      {filename && <div className="code__bar">{filename}</div>}
      <pre className="code__body">
        {lines.map((l, i) => {
          const accent = l.mark ? MARK[l.mark] : undefined;
          return (
            <div
              key={i}
              className={`code__line${i < shown ? ' is-in' : ''}`}
              style={accent ? {borderLeftColor: accent, background: `${accent}1A`} : undefined}
            >
              <span className="code__bar-mark" style={{background: accent ?? 'transparent'}} />
              {l.text}
            </div>
          );
        })}
      </pre>
    </div>
  );
}
