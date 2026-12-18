import Img from '../Shared/Img';
import FeatureCard from '../Shared/FeatureCard';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  phoneFrame: Pic;
  title: string;
  description: string;
  screen: Pic;
  active?: boolean;
}

/** A phone "Introducing Pawfront App" card: title, copy and its screen in a phone. */
export default function AppSlide({ title, description, screen, active, phoneFrame }: Props) {
  return (
    <FeatureCard active={active}>
      <div className="fcc__copy">
        <h3 className="fcc__card-title">{title}</h3>
        <p className="fcc__card-desc">{description}</p>
      </div>
      <span className="fcc__blob" aria-hidden="true"></span>
      <div className="fcc__phone">
        <Img className="fcc__screen" src={screen} alt="" />
        <Img className="fcc__frame" src={phoneFrame} alt="" />
      </div>
    </FeatureCard>
  );
}
