import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  images: { heroImage: Pic };
}

export default function Hero({ images }: Props) {
  const { heroImage } = images;
  return (
    <section className="au-hero">
      <h1 className="au-hero-title rv-up" data-reveal="">
        We are Pawfront
      </h1>
      <p className="au-hero-description rv-up" data-reveal="" style={css('--rv-delay: 0.12s')}>
        Pawfront is made by LitterSoft GmbH, a Zürich-based software company with one obsession: making life with pets simpler for the
        people who love them, and fairer for the people who serve them.
      </p>
      <div className="au-hero-image-wrap rv-up" data-reveal="" style={css('--rv-delay: 0.24s')}>
        <Img src={heroImage} alt="The Pawfront team with their pets in a park" className="au-hero-image" />
      </div>
    </section>
  );
}
