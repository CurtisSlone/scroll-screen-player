import {useCountUp} from '../lib/animation';
import type {SceneProps} from '../presentations/types';

/**
 * BigNumber — a hero figure that counts up on enter, then holds. For stats:
 * "$40 /month", "85% of the time", "10 years". Pure tween, reduced-motion aware.
 */
export function BigNumber({
  active,
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  label,
  accent = 'var(--ssp-accent)',
}: SceneProps & {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label?: string;
  accent?: string;
}) {
  const v = useCountUp(value, active);
  return (
    <div className="bignum">
      <div className="bignum__v" style={{color: accent}}>
        {prefix}
        {v.toFixed(decimals)}
        {suffix}
      </div>
      {label && <div className="bignum__label">{label}</div>}
    </div>
  );
}
