import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  images: { letsTalkArrow: Pic };
}

/** "Let's talk" */
export default function Contact({ images }: Props) {
  const { letsTalkArrow } = images;
  return (
    <section className="au-contact">
      <div className="au-contact-title-wrap rv-up" data-reveal="">
        <span className="au-contact-arrow" aria-hidden="true">
          <Img src={letsTalkArrow} alt="" />
        </span>
        <h2 className="au-contact-title">Let's talk</h2>
      </div>
      <div className="au-contact-chips rv-up" data-reveal="" style={css('--rv-delay: 0.15s')}>
        <a href="tel:+41764438453" className="au-contact-chip">
          +41 76 443 84 53
        </a>
        <a href="mailto:hello@littersoft.com" className="au-contact-chip">
          hello@littersoft.com
        </a>
      </div>
    </section>
  );
}
