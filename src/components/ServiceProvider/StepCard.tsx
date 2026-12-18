import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  phoneFrame: Pic;
  number: number;
  title: string;
  description: string;
  screen: Pic;
  screenAlt?: string;
}

/** One "How to start" card; the card clips the phone, so only the top of its screen shows. */
export default function StepCard({ number, title, description, screen, screenAlt = '', phoneFrame }: Props) {
  return (
    <div className="sp__step-card sp__animate sp__animate--rise" data-animate="" style={css(`transition-delay: ${(number - 1) * 80}ms`)}>
      <div className="sp__step-content">
        <div className="sp__step-number">{number}</div>
        <h3 className="sp__step-title">{title}</h3>
        <p className="sp__step-desc">{description}</p>
      </div>
      <div className="sp__step-mockup">
        <div className="sp__phone-card">
          <Img src={screen} alt={screenAlt} className="sp__phone-card__screen" />
          <Img src={phoneFrame} alt="" className="sp__phone-card__frame" />
        </div>
      </div>
    </div>
  );
}
