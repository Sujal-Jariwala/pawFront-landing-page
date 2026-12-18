import Img from '../Shared/Img';
import RegisterButton from '../Shared/RegisterButton';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { mark: Pic; phone: Pic };
}

/** "Stay up to date" card — Figma 2172:21096: the cat mark beside a "Pawfront Provider" wordmark. */
export default function EarlyAccess({ images }: Props) {
  const { mark, phone } = images;
  return (
    <section className="sp__early-access">
      <div className="sp__early-access-card sp__animate sp__animate--zoom" data-animate="">
        <div className="sp__early-content">
          <div className="sp__early-logo">
            <Img src={mark} alt="" className="sp__early-logo-mark" />
            <span className="sp__early-logo-text">Pawfront Provider</span>
          </div>
          <div className="sp__early-text">
            <h3 className="sp__early-title">Stay up to date with Pawfront Provider</h3>
            <p className="sp__early-desc">
              Register your interest and we'll send you everything you need to get started, plus the latest news and offers.
            </p>
          </div>
          <RegisterButton className="sp__cta-btn" source="service-provider-early-access" />
        </div>
        <div className="sp__early-phone">
          <Img src={phone} alt="Pawfront Provider app on a phone home screen" />
        </div>
      </div>
    </section>
  );
}
