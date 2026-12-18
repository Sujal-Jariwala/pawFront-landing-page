import type { ReactNode } from 'react';
import Img from '../Shared/Img';
import FeatureCard from '../Shared/FeatureCard';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  phoneFrame: Pic;
  children?: ReactNode;
  title: string;
  subtitle: string;
  screen: Pic;
  screenAlt: string;
  active?: boolean;
}

/** A phone "A look inside the app" card (Figma 3592:294): copy, bullets, and the tab's screen in a phone. */
export default function InsideSlide({ title, subtitle, screen, screenAlt, active, children, phoneFrame }: Props) {
  return (
    <FeatureCard active={active}>
      <div className="fcc__copy">
        <h3 className="fcc__card-title">{title}</h3>
        <p className="sp__inside-m-sub">{subtitle}</p>
        <ul className="sp__inside-m-list">{children}</ul>
      </div>
      <span className="fcc__blob" aria-hidden="true"></span>
      <div className="fcc__phone">
        <Img className="fcc__screen" src={screen} alt={screenAlt} />
        <Img className="fcc__frame" src={phoneFrame} alt="" />
      </div>
    </FeatureCard>
  );
}
