import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  id: string;
  title: string;
  desc: string;
  photo: Pic;
  imageAlt: string;
  width: string;
  gap: string;
  ratio: string;
  delay: number;
}

/**
 * A desktop "What's in it for you" photo card. Width, gutter and ratio ride
 * in as custom properties (not inline declarations) so the stylesheet's
 * breakpoints can still re-stack the cards.
 */
export default function BenefitCard({ id, title, desc, photo, imageAlt, width, gap, ratio, delay }: Props) {
  return (
    <figure
      className={`sp__benefit-card sp__benefit-card--${id} sp__animate sp__animate--rise`}
      data-animate=""
      style={css(`--sp-card-w: ${width}; --sp-card-gap: ${gap}; --sp-card-ratio: ${ratio}; transition-delay: ${delay}ms`)}
    >
      <Img src={photo} alt={imageAlt} className="sp__benefit-photo" loading="lazy" />
      <figcaption className="sp__benefit-text">
        <h3 className="sp__benefit-title">{title}</h3>
        <p className="sp__benefit-desc">{desc}</p>
      </figcaption>
    </figure>
  );
}
