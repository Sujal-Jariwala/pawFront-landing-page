import Img from '../Shared/Img';
import NavButton from '../Shared/NavButton';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  images: { bannerBg: Pic; bannerText: Pic; mobileBannerBg: Pic; mobileLockup: Pic };
}

/**
 * "Find pet events you'll both love." — the community corkboard. Each card
 * hangs from a pin with spring physics (community-pins.js). Below 760px the
 * corkboard steps aside for the phone stage (Figma 2290:11597): a banner
 * and a plain stack of three cards. `--home` scopes this page's rules so they
 * don't leak onto the Community page.
 */
export default function CommunityPreview({ images }: Props) {
  const { bannerBg, bannerText, mobileBannerBg, mobileLockup } = images;
  return (
    <section className="comm-preview comm-preview--home">
      <div className="comm-preview__header" data-motion-group="">
        <p className="comm-preview__tag" data-motion="fade">
          For Pet Lovers
        </p>
        {/* Phones carry their own heading (Figma 3162:246); CSS shows one. */}
        <h2 className="comm-preview__title" data-motion="mask">
          <span className="comm-preview__title-desk">Find pet events you'll both love.</span>
          <span className="comm-preview__title-phone">Find Events you’ll both love</span>
        </h2>
      </div>

      <div className="comm-preview__stage">
        {/* The cards live inside the banner so their percentage offsets resolve
         against it — that is what pins them to its bottom edge. */}
        <div className="comm-preview__banner">
          <Img src={bannerBg} alt="" className="comm-preview__banner-bg" aria-hidden="true" />
          <Img src={bannerText} alt="Pawfront Community" className="comm-preview__banner-text" />

          <div className="comm-preview__cards" data-comm-cards="">
            <div className="comm-preview__card-slot comm-preview__card-slot--1">
              <div className="comm-preview__pin" aria-hidden="true"></div>
              <div
                className="comm-preview__card comm-preview__card--1"
                data-pin-rest="-8"
                data-pin-stiffness="7"
                data-pin-damping="0.9"
                data-pin-scroll="1.3"
              >
                <h3 className="comm-preview__card-title">Plan your next day out</h3>
                <p className="comm-preview__card-body">Browse pet events in your area and book your place in a tap</p>
              </div>
            </div>
            <div className="comm-preview__card-slot comm-preview__card-slot--2">
              <div className="comm-preview__pin" aria-hidden="true"></div>
              <div
                className="comm-preview__card comm-preview__card--2"
                data-pin-rest="0"
                data-pin-stiffness="12"
                data-pin-damping="1.3"
                data-pin-scroll="1"
              >
                <h3 className="comm-preview__card-title">Bring people together</h3>
                <p className="comm-preview__card-body">
                  Organise your own pet event, big or small, free or ticketed, for your local pet community.
                </p>
              </div>
            </div>
            <div className="comm-preview__card-slot comm-preview__card-slot--3">
              <div className="comm-preview__pin" aria-hidden="true"></div>
              <div
                className="comm-preview__card comm-preview__card--3"
                data-pin-rest="7"
                data-pin-stiffness="18"
                data-pin-damping="1.7"
                data-pin-scroll="0.75"
              >
                <h3 className="comm-preview__card-title">Make friends along the way</h3>
                <p className="comm-preview__card-body">
                  Meet pet lovers in your neighbourhood and grow your network, while your pets make friends of their own.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="comm-preview__bottom">
          <div className="comm-preview__cta-col">
            <NavButton href="/community" className="comm-preview__cta">
              Explore Pawfront Community
            </NavButton>
          </div>
        </div>
      </div>

      {/* Phone stage. The curtain is drawn off the banner rather than sliding it
       in: the only wide picture on the phone page. */}
      <div className="comm-mobile">
        <div className="comm-mobile__banner" data-motion="sweep">
          <Img src={mobileBannerBg} alt="" aria-hidden="true" className="comm-mobile__banner-bg" />
          <Img src={mobileLockup} alt="Pawfront Community" className="comm-mobile__banner-lockup" />
        </div>

        <div className="comm-mobile__cards">
          <div className="comm-mobile__card comm-mobile__card--1" data-motion="tilt" style={css('--rv-i: 0')}>
            <div className="comm-mobile__card-text">
              <h3 className="comm-mobile__card-title">Plan your next day out</h3>
              <p className="comm-mobile__card-body">Browse pet events in your area and book your place in a tap</p>
            </div>
          </div>
          <div className="comm-mobile__card comm-mobile__card--2" data-motion="tilt" style={css('--rv-i: 1')}>
            <div className="comm-mobile__card-text">
              <h3 className="comm-mobile__card-title">Bring people together</h3>
              <p className="comm-mobile__card-body">
                Plan and host your own pet gathering, from casual park meetups to organized adoption days.
              </p>
            </div>
          </div>
          <div className="comm-mobile__card comm-mobile__card--3" data-motion="tilt" style={css('--rv-i: 2')}>
            <div className="comm-mobile__card-text">
              <h3 className="comm-mobile__card-title">Make friends along the way</h3>
              <p className="comm-mobile__card-body">
                Meet pet lovers in your neighbourhood and grow your network, while your pets make friends of their own.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
