import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { lines: Pic; heart: Pic; dog: Pic; gradient: Pic; mobileBloom: Pic; mobileHeart: Pic };
}

/** Pet Parents hero — desktop, then the phone composition. */
export default function Hero({ images }: Props) {
  const { lines, heart, dog, gradient, mobileBloom, mobileHeart } = images;
  return (
    <>
      <section className="pp-hero">
        <div className="pp-hero__content pp-reveal" data-reveal="">
          <Img className="pp-hero__lines" src={lines} alt="" aria-hidden="true" />
          <h1 className="pp-hero__title">For the one who's always happy to see you.</h1>
          <p className="pp-hero__subtitle">Pawfront connects you with trusted pet care, whenever you need it.</p>
        </div>

        <div className="pp-hero__dog pp-reveal pp-reveal--zoom" data-reveal="">
          <span className="pp-hero__dog-frame">
            <Img src={dog} alt="Happy dog" />
          </span>
          <Img className="pp-hero__heart" src={heart} alt="" aria-hidden="true" />
        </div>

        <div className="pp-hero__gradient" aria-hidden="true">
          <Img src={gradient} alt="" />
        </div>
      </section>

      <section className="pp-hero-mobile">
        <div className="pp-hero-mobile__bloom" aria-hidden="true">
          <Img src={mobileBloom} alt="" />
        </div>

        <div className="pp-hero-mobile__content">
          <h1 className="pp-hero-mobile__title">For the one who's always happy to see you.</h1>
          <p className="pp-hero-mobile__subtitle">Pawfront connects you with trusted pet care, whenever you need it.</p>
        </div>

        <div className="pp-hero-mobile__image-container">
          <div className="pp-hero-mobile__dog">
            <Img src={dog} alt="Happy dog" />
          </div>
          <div className="pp-hero-mobile__heart" aria-hidden="true">
            <span className="pp-hero-mobile__heart-leaf">
              <Img src={mobileHeart} alt="" />
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
