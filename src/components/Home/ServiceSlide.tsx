import Img from '../Shared/Img';
import ScrollCue from '../Shared/ScrollCue';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  arrow: Pic;
  scrollArrow: Pic;
  index: number;
  title: string;
  body: string;
  image: Pic;
  mobileImage: Pic;
  color: string;
  scrim: string;
}

/**
 * One card of the desktop services deck. Its position follows the scroll —
 * CSS where the browser has scroll-driven animations (reading --i), the
 * script in Services.js elsewhere. The inline z-index only sets stacking
 * (later cards ride over earlier ones).
 */
export default function ServiceSlide({ index, title, body, image, mobileImage, color, scrim, arrow, scrollArrow }: Props) {
  const position = index === 0 ? 'services-card__slide--active' : 'services-card__slide--after';
  return (
    <div className={`services-card__slide ${position}`} style={css(`z-index: ${index + 1}; --i: ${index}`)} data-service-slide="">
      {/* Desktop treatment: full-bleed photo with text overlay */}
      <div className="services-card__desktop">
        <Img src={image} alt={title} className="services-card__bg" draggable="false" />
        <div className="services-card__scrim" style={css(`background: ${scrim}`)}></div>
        <div className="services-card__overlay">
          <h3 className="services-card__title">{title}</h3>
          <p className="services-card__body">{body}</p>
        </div>
      </div>

      {/* Compact treatment: photo panel over a panel in the card's colour */}
      <div className="services-card__mobile">
        <div className="services-card__mobile-image">
          <Img src={mobileImage} alt={title} draggable="false" />
        </div>
        <div className="services-card__mobile-panel" style={css(`background: ${color}`)}>
          <div className="services-card__mobile-content">
            <h3 className="services-card__mobile-title">{title}</h3>
            <p className="services-card__mobile-body">{body}</p>
          </div>
          <a href="/pet-parents" className="services-card__mobile-arrow" aria-label={`View ${title} details`}>
            <Img src={arrow} alt="" />
          </a>
          <ScrollCue arrow={scrollArrow} variant="card" />
        </div>
      </div>
    </div>
  );
}
