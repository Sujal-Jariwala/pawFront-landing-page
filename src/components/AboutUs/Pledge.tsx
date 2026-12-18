import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { pledgePhoto: Pic };
}

/**
 * Pet welfare pledge (Figma 3827:207): the photo edge to edge at 2:1, a yellow
 * crown doodle on the puppy (Figma 3828:211), the pledge in white on the right.
 */
export default function Pledge({ images }: Props) {
  const { pledgePhoto } = images;
  return (
    <section className="au-pledge">
      <div className="au-pledge-card">
        <Img className="au-pledge-photo" src={pledgePhoto} alt="A smiling woman sitting cross-legged and hugging a Dalmatian puppy" />
        <svg className="au-pledge-crown" viewBox="0 0 73 63" aria-hidden="true">
          <path d="M68.4564 31.8802L43.481 58.0553L6.61934 36.4435L11.0974 4.32692C11.0974 4.32692 16.8028 20.0885 25.1999 20.6466C33.2409 21.1811 41.2456 7.60759 41.2456 7.60759C41.2456 7.60759 38.5033 25.9255 46.138 31.7374C53.0751 37.0182 68.4564 31.8802 68.4564 31.8802Z"></path>
        </svg>
        <div className="au-pledge-text">
          <h2>Our promise on pet welfare.</h2>
          <p>
            A marketplace that connects people with animals carries real responsibility. We're committed to promoting responsible adoption,
            supporting shelters, and building awareness about pet welfare into the heart of the Pawfront Community - not as a feature, but
            as the point.
          </p>
        </div>
      </div>
    </section>
  );
}
