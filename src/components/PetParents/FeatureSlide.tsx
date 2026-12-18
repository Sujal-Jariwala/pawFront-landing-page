import { Fragment } from 'react';
import Img from '../Shared/Img';
import FeatureCard from '../Shared/FeatureCard';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  name: string;
  description: string;
  features: string[];
  image: Pic;
  comingSoon?: string;
  active?: boolean;
}

/** A phone "What's available" card (Figma 3299:387): full-bleed image, then name, blurb and bullets. */
export default function FeatureSlide({ name, description, features, image, comingSoon, active }: Props) {
  return (
    <FeatureCard active={active}>
      <div className="pp-features__slide-image">
        <Img src={image} alt={name} />
      </div>
      <div className="pp-features__slide-body">
        <h3 className="pp-features__slide-title">
          {name}
          {comingSoon && (
            <Fragment>
              {' '}
              <span className="pp-features__soon">{comingSoon}</span>
            </Fragment>
          )}
        </h3>
        <p className="pp-features__slide-desc">{description}</p>
        <ul className="pp-features__slide-list">
          {features.map((feature, i) => (
            <li key={i}>{feature}</li>
          ))}
        </ul>
      </div>
    </FeatureCard>
  );
}
