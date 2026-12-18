import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { desktopImage: Pic; mobileImage: Pic };
}

/**
 * "Built For Pet Lovers" — Figma 3384:435 (desktop) / 3384:508 (mobile): a red
 * hand-holding-phone banner with the two lines overlaid.
 */
export default function PetLovers({ images }: Props) {
  const { desktopImage, mobileImage } = images;
  const alt = 'Hand holding a phone showing the Pawfront Events screen';
  return (
    <section className="comm-pet-lovers">
      <div className="comm-pet-lovers__card">
        <Img src={desktopImage} mobile={mobileImage} alt={alt} className="comm-pet-lovers__image" />
        <div className="comm-pet-lovers__copy desktop:hidden!">
          <p className="comm-pet-lovers__copy-line">
            Available on
            <br />
            Both Apps.
          </p>
          <p className="comm-pet-lovers__copy-line">Built For Pet Lovers</p>
        </div>
        <p className="comm-pet-lovers__heading comm-pet-lovers__heading--left phone:hidden!">
          Available on
          <br />
          Both Apps.
        </p>
        <p className="comm-pet-lovers__heading comm-pet-lovers__heading--right phone:hidden!">
          Built For
          <br />
          Pet Lovers.
        </p>
      </div>
    </section>
  );
}
