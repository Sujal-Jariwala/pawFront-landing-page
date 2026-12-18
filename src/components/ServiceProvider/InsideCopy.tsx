import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  bullet: Pic;
  tab: string;
  title: string;
  subtitle: string;
  points: string[];
  active?: boolean;
}

/**
 * The copy block for one desktop tab. Every tab's copy is rendered and only
 * the active one shown: un-hiding restarts its CSS entrance animation, so
 * the copy animates in on every tab change with no script involved.
 */
export default function InsideCopy({ tab, title, subtitle, points, active = false, bullet }: Props) {
  return (
    <div className="sp__inside-copy" data-inside-copy={tab} hidden={!active}>
      <div className="sp__inside-header">
        <h3 className="sp__inside-heading">{title}</h3>
        <p className="sp__inside-sub">{subtitle}</p>
      </div>
      <ul className="sp__inside-list">
        {points.map((point, i) => (
          <li key={i} className="sp__inside-point">
            <Img src={bullet} alt="" className="sp__inside-bullet" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
