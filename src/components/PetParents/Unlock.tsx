import Img from '../Shared/Img';
import RegisterButton from '../Shared/RegisterButton';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { logo: Pic; mark: Pic; phone: Pic };
}

/**
 * "Stay up to date with Pawfront". Desktop shows the full logo; phones —
 * Figma 3899:419 — the cat mark beside "Pawfront" set in type. CSS shows one
 * lockup or the other.
 */
export default function Unlock({ images }: Props) {
  const { logo, mark, phone } = images;
  return (
    <section className="pp-unlock">
      <div className="pp-unlock__card pp-reveal" data-reveal="">
        <div className="pp-unlock__content">
          <Img src={logo} alt="Pawfront" className="pp-unlock__logo" />
          <div className="pp-unlock__lockup">
            <Img src={mark} alt="" className="pp-unlock__lockup-mark" />
            <span className="pp-unlock__lockup-text">Pawfront</span>
          </div>
          <div className="pp-unlock__text">
            <h3 className="pp-unlock__title">Stay up to date with Pawfront</h3>
            <p className="pp-unlock__desc">
              Register your interest and we'll send you everything you need to get started, plus the latest news and offers.
            </p>
          </div>
          <RegisterButton className="pp-unlock__cta" source="pet-parents-early-access" />
        </div>
        <div className="pp-unlock__phone" aria-hidden="true">
          <Img src={phone} alt="" />
        </div>
      </div>
    </section>
  );
}
