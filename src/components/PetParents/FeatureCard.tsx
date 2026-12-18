import { Fragment } from 'react';
import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  checkmark: Pic;
  id: string;
  name: string;
  description: string;
  features: string[];
  image: Pic;
  comingSoon?: string;
  active?: boolean;
}

/**
 * The desktop service card for one tab. All six are rendered and only the
 * active one shown: un-hiding restarts its CSS entrance animation
 * (pp-features__card--animated), so the card animates in on every tab change.
 */
export default function FeatureCard({ id, name, description, features, image, comingSoon, active = false, checkmark }: Props) {
  return (
    <div className="pp-features__card pp-features__card--animated" data-feature-card={id} hidden={!active}>
      <div className="pp-features__card-image">
        <Img src={image} alt={name} />
      </div>
      <div className="pp-features__card-content">
        {/* Figma 2985:553 / 2985:746: "Coming soon!" follows the name in the page's teal, on the same line. */}
        <h3 className="pp-features__card-title">
          {name}
          {comingSoon && (
            <Fragment>
              {' '}
              <span className="pp-features__soon">{comingSoon}</span>
            </Fragment>
          )}
        </h3>
        <p className="pp-features__card-desc">{description}</p>
        <ul className="pp-features__card-list">
          {features.map((feature, i) => (
            <li key={i} className="pp-features__card-item">
              <Img className="pp-features__checkmark" src={checkmark} alt="" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
