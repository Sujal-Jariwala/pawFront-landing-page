import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { partnerWoman: Pic; sparkle: Pic; mobileBloom: Pic; mobileArrow: Pic };
}

/** Service Provider hero — desktop, then the phone composition. */
export default function Hero({ images }: Props) {
  const { partnerWoman, sparkle, mobileBloom, mobileArrow } = images;
  return (
    <>
      <section className="sp__hero">
        <div className="sp__hero-inner sp__animate sp__animate--rise" data-animate="">
          <h1 className="sp__hero-title">Run your business from your phone.</h1>
          <p className="sp__hero-subtitle">
            Pawfront Provider brings you new customers and keeps your calendar, chats and earnings in one app. You focus on the pets. We
            help with the rest.
          </p>
        </div>
        <div className="sp__hero-visual sp__animate sp__animate--zoom" data-animate="">
          <div className="sp__hero-img-wrap">
            <Img src={partnerWoman} alt="Pet groomer brushing a dog" className="sp__hero-img" />
            <Img src={sparkle} alt="" className="sp__hero-sparkle" aria-hidden="true" />
          </div>
        </div>
        <div className="sp__hero-gradient" aria-hidden="true"></div>
      </section>

      <section className="sp__hero-mobile">
        <div className="sp__hero-mobile__bloom" aria-hidden="true">
          <Img src={mobileBloom} alt="" />
        </div>

        <div className="sp__hero-mobile__content">
          <h1 className="sp__hero-mobile__title">Run your business from your phone.</h1>
          <p className="sp__hero-mobile__subtitle">
            Pawfront Provider brings you new customers and keeps your calendar, chats and earnings in one app. You focus on the pets. We
            help with the rest.
          </p>
        </div>

        <div className="sp__hero-mobile__image-container">
          <div className="sp__hero-mobile__img-wrap">
            <Img src={partnerWoman} alt="Pet groomer brushing a dog" />
          </div>
          <div className="sp__hero-mobile__arrow" aria-hidden="true">
            <Img src={mobileArrow} alt="" />
          </div>
        </div>
      </section>
    </>
  );
}
