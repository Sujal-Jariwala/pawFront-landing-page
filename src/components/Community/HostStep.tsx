import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  phoneFrame: Pic;
  number: number;
  title: string;
  description: string;
  screen: Pic;
}

export default function HostStep({ number, title, description, screen, phoneFrame }: Props) {
  return (
    <div className="comm-host__step" data-motion="up">
      <div className="comm-host__step-copy">
        <span className="comm-host__step-number">{number}</span>
        <h3 className="comm-host__step-title">{title}</h3>
        <p className="comm-host__step-desc">{description}</p>
      </div>
      <div className="comm-host__phone">
        <Img src={screen} alt="" className="comm-host__phone-screen" loading="lazy" />
        <Img src={phoneFrame} alt="" className="comm-host__phone-frame" loading="lazy" />
      </div>
    </div>
  );
}
