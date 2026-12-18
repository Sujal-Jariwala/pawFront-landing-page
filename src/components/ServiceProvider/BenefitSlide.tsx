import Img from '../Shared/Img';
import FeatureCard from '../Shared/FeatureCard';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  title: string;
  desc: string;
  photo: Pic;
  imageAlt: string;
  active?: boolean;
}

/** A phone "What's in it for you" card (Figma 3592:183 …): photo with copy over it. */
export default function BenefitSlide({ title, desc, photo, imageAlt, active }: Props) {
  return (
    <FeatureCard active={active}>
      <figure className="sp__benefit-m">
        <Img src={photo} alt={imageAlt} className="sp__benefit-m-photo" />
        <figcaption className="sp__benefit-m-text">
          <h3 className="sp__benefit-m-title">{title}</h3>
          <p className="sp__benefit-m-desc">{desc}</p>
        </figcaption>
      </figure>
    </FeatureCard>
  );
}
