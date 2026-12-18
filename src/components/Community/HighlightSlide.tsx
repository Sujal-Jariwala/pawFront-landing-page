import Img from '../Shared/Img';
import FeatureCard from '../Shared/FeatureCard';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  title: string;
  body: string;
  image: Pic;
  active?: boolean;
}

/** A phone highlights card: full photo, then title and copy. */
export default function HighlightSlide({ title, body, image, active }: Props) {
  return (
    <FeatureCard active={active}>
      <div className="comm-highlights__slide-image">
        <Img src={image} alt="" />
      </div>
      <div className="comm-highlights__slide-body">
        <h3 className="comm-highlights__slide-title">{title}</h3>
        <p className="comm-highlights__slide-desc">{body}</p>
      </div>
    </FeatureCard>
  );
}
