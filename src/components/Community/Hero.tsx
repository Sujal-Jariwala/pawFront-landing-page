import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  images: { car: Pic; bannerText: Pic; bloom: Pic; megaphone: Pic; burst: Pic };
}

/**
 * Community hero. Desktop: the convertible banner (Figma 3565:20202).
 * Phones (Figma 3375:21272): no banner — a blurred glow behind the header and
 * the megaphone mascot under it.
 */
export default function Hero({ images }: Props) {
  const { car, bannerText, bloom, megaphone, burst } = images;
  return (
    <section className="comm-preview">
      <Img src={bloom} alt="" aria-hidden="true" className="comm-preview__bloom desktop:hidden!" loading="lazy" />
      <div className="comm-preview__header" data-motion-group="">
        <h1 className="comm-preview__title" data-motion="mask">
          Pawfront Community, Where pet people meet
        </h1>
        <p className="comm-preview__subtitle" data-motion="up">
          Pawfront Community helps you find pet events near you, meet people who love their pets as much as you do, and host events of your
          own.
        </p>
      </div>

      {/* The two variants below are switched by CSS; their images are lazy so a
       hidden (display: none) variant never downloads. */}
      {/* Phones: the mascot photo. */}
      <div className="comm-preview__mascot desktop:hidden!" data-motion="up" style={css('--rv-delay: 120ms')}>
        <div className="comm-preview__mascot-photo">
          <Img
            src={megaphone}
            alt="Cat wearing sunglasses holding a megaphone up to a golden retriever puppy wearing a straw hat"
            className="comm-preview__mascot-img"
            loading="lazy"
          />
        </div>
        {/* After the photo, so it paints over it — the design's layer order. */}
        <Img src={burst} alt="" aria-hidden="true" className="comm-preview__mascot-burst" loading="lazy" />
      </div>

      {/* Desktop: the convertible banner. */}
      <div className="comm-preview__stage phone:hidden!">
        <div className="comm-preview__banner" data-motion="scale" style={css('--rv-delay: 120ms')}>
          <Img
            src={car}
            alt="Cat and dog wearing sunglasses riding in a vintage orange convertible"
            className="comm-preview__banner-bg"
            aria-hidden="true"
            loading="lazy"
          />
          <Img src={bannerText} alt="Pawfront Community" className="comm-preview__banner-text" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
