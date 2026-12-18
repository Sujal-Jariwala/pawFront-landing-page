import Img from '../Shared/Img';
import RegisterButton from '../Shared/RegisterButton';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  images: { mark: Pic; catMegaphone: Pic };
}

/** "Stay updated on nearby events" — Figma 3565:20476: the cat mark and a "Pawfront & Pawfront Provider" wordmark. */
export default function Unlock({ images }: Props) {
  const { mark, catMegaphone } = images;
  return (
    <section className="sp__unlock">
      <div className="sp__unlock-card">
        <div className="sp__unlock-content" data-motion-group="">
          <div className="sp__unlock-logo" data-motion="pop">
            <Img src={mark} alt="" className="sp__unlock-logo-mark" />
            <span className="sp__unlock-logo-text">Pawfront &amp; Pawfront Provider</span>
          </div>
          <div className="sp__unlock-text" data-motion="up">
            <h3 className="sp__unlock-title">Stay updated on nearby events</h3>
            <p className="sp__unlock-description">Discover what’s happening around you and never miss an event you’d love to join.</p>
          </div>
          <RegisterButton className="sp__unlock-button" source="community-early-access" data-motion="up" />
        </div>
        <div className="sp__unlock-image" data-motion="right" style={css('--rv-delay: 120ms')}>
          <Img src={catMegaphone} alt="Cat wearing sunglasses announcing Pawfront's early access with a megaphone" />
        </div>
      </div>
    </section>
  );
}
