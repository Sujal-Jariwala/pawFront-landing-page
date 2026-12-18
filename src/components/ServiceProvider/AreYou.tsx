import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { banner: Pic; bannerMobile: Pic };
}

/**
 * "Are you a business or freelancer?" banner — two crops of the same board:
 * the wide desktop strip and Figma 3247:12506's 390 × 844 portrait for phones.
 * Img's `mobile` puts both in one <picture>, so only the matching one loads.
 */
export default function AreYou({ images }: Props) {
  const { banner, bannerMobile } = images;
  return (
    <section className="sp__are-you">
      <Img
        src={banner}
        mobile={bannerMobile}
        alt="Are you a business or freelancer? Pawfront Provider is for you."
        className="sp__are-you-img"
      />
    </section>
  );
}
