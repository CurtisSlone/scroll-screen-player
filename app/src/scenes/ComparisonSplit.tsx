import type {SceneProps} from '../presentations/types';

export type Side = {label?: string; title: string; sub?: string; accent?: string};

function Panel({side, dir, shown}: {side: Side; dir: 'l' | 'r'; shown: boolean}) {
  const accent = side.accent ?? 'var(--ssp-accent)';
  return (
    <div className={`split__panel split__panel--${dir}${shown ? ' is-in' : ''}`}>
      <div className="split__cap" style={{background: accent}} />
      {side.label && (
        <div className="split__label" style={{color: accent}}>
          {side.label}
        </div>
      )}
      <div className="split__title">{side.title}</div>
      {side.sub && <div className="split__sub">{side.sub}</div>}
    </div>
  );
}

/**
 * ComparisonSplit — the two-panel "X vs Y" reframe. Panels slide in from opposite
 * sides on enter; a chip sits between them. The channel's argument visual.
 */
export function ComparisonSplit({
  active,
  left,
  right,
  divider = 'vs',
}: SceneProps & {left: Side; right: Side; divider?: string}) {
  return (
    <div className="split">
      <Panel side={left} dir="l" shown={active} />
      {divider !== '' && <div className={`split__vs${active ? ' is-in' : ''}`}>{divider}</div>}
      <Panel side={right} dir="r" shown={active} />
    </div>
  );
}
