import Img from './Img';
import type { Pic } from '../../lib/optimize-image';
import { cx } from '../../lib/jsx';

interface Props {
  arrow: Pic;
  variant?: string;
  className?: string;
  [key: string]: unknown;
}

/**
 * The site's "Scroll" cue: a label over a looping arrow (who-scroll in
 * HomePage.css). `variant` adds the placement modifier, e.g. "wheel" → who-scroll--wheel.
 */
export default function ScrollCue({ variant, className, arrow, ...rest }: Props) {
  return (
    <div className={cx(['who-scroll', variant && `who-scroll--${variant}`, className])} aria-hidden="true" {...rest}>
      <span className="who-scroll__label">Scroll</span>
      <span className="who-scroll__arrow">
        <Img src={arrow} alt="" />
      </span>
    </div>
  );
}
