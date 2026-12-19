import Img from '../Shared/Img';
import NavButton from '../Shared/NavButton';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  images: { bannerBg: Pic; bannerText: Pic; mobileBannerBg: Pic; mobileLockup: Pic };
}

/**
 * The corkboard's behaviour, run in the browser. The component below renders
 * it as its own inline <script> (serialised with toString), so it has to be
 * self-contained: nothing from outside this function exists where it runs.
 *
 * 1. Stick-in: the cards drop onto the board once a quarter of it is on
 *    screen (the motion itself is CSS, .comm-preview__cards--stuck).
 * 2. Pins: each card hangs from its pin on a spring and idles back to its own
 *    rest angle; it can be swung around the pin with the pointer, and the
 *    scroll's acceleration jostles every card, like flicking a corkboard. The
 *    rest angle and spring constants are each card's data-pin-* attributes.
 *    The loop only runs while there is something to move — the board near
 *    the screen and a card off its rest angle, being dragged or being
 *    jostled — and sleeps once every card has settled; a scroll or a touch
 *    wakes it. So a page left open costs nothing.
 */
function corkboard(): void {
  const DEG = Math.PI / 180;
  const MAX_ANGLE = 80 * DEG;
  const SCROLL_COUPLING = 0.00045; // how strongly scroll acceleration jostles the pins
  const MAX_SCROLL_TORQUE = 9; // clamp so a big scroll jump can't spin it out

  interface Pin {
    card: HTMLElement;
    restAngle: number;
    stiffness: number;
    damping: number;
    scrollMult: number;
    angle: number;
    angularVel: number;
    dragging: boolean;
    lastDragTime: number;
  }

  const stickIn = (board: HTMLElement) => {
    const stick = () => board.classList.add('comm-preview__cards--stuck');
    if (typeof IntersectionObserver === 'undefined') {
      stick();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        stick();
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(board);
  };

  const hang = (board: HTMLElement) => {
    const pins: Pin[] = Array.from(board.querySelectorAll<HTMLElement>('.comm-preview__card')).map((card) => ({
      card,
      restAngle: Number(card.dataset.pinRest) * DEG,
      stiffness: Number(card.dataset.pinStiffness),
      damping: Number(card.dataset.pinDamping),
      scrollMult: Number(card.dataset.pinScroll),
      angle: 0,
      angularVel: 0,
      dragging: false,
      lastDragTime: 0,
    }));
    if (!pins.length) return;

    let lastTime: number | null = null;
    let prevScrollY: number | null = null;
    let prevScrollVel = 0;
    let scrollTorque = 0;
    let raf = 0;
    let near = false; // the board is on screen, or about to be
    let still = 0; // consecutive frames with every card at rest

    // The pointer's angle around the card's pin, which is its top centre.
    const angleFromPointer = (card: HTMLElement, e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const a = Math.atan2(e.clientX - (r.left + r.width / 2), e.clientY - r.top);
      return Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, a));
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (lastTime === null) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;

      // Scrolling accelerates/decelerates the "board", and that acceleration
      // jostles every pinned card.
      const scrollY = window.scrollY || 0;
      if (prevScrollY === null) prevScrollY = scrollY;
      if (dt > 0) {
        const scrollVel = (scrollY - prevScrollY) / dt;
        const scrollAccel = (scrollVel - prevScrollVel) / dt;
        scrollTorque = Math.max(-MAX_SCROLL_TORQUE, Math.min(MAX_SCROLL_TORQUE, scrollAccel * SCROLL_COUPLING));
        prevScrollVel = scrollVel;
      }
      prevScrollY = scrollY;

      pins.forEach((pin) => {
        if (!pin.dragging) {
          const displacement = pin.angle - pin.restAngle;
          const angularAcc = -pin.stiffness * Math.sin(displacement) - pin.damping * pin.angularVel + scrollTorque * pin.scrollMult;
          pin.angularVel += angularAcc * dt;
          pin.angle += pin.angularVel * dt;
        }
        pin.card.style.transform = `rotate(${pin.angle / DEG}deg)`;
      });

      const settled =
        Math.abs(scrollTorque) < 0.01 &&
        pins.every(
          (pin) => !pin.dragging && Math.abs(pin.angularVel) < 0.01 && Math.abs(pin.angle - pin.restAngle) < 0.002, // ~0.1°: invisible
        );
      still = settled ? still + 1 : 0;
      if (still > 30) sleep();
    };

    function wake() {
      if (raf || !near) return;
      lastTime = null;
      prevScrollY = null;
      prevScrollVel = 0;
      still = 0;
      raf = requestAnimationFrame(tick);
    }
    function sleep() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    pins.forEach((pin) => {
      const { card } = pin;
      card.addEventListener('pointerdown', (e) => {
        wake();
        pin.dragging = true;
        pin.lastDragTime = performance.now();
        card.setPointerCapture(e.pointerId);
        card.style.cursor = 'grabbing';
        e.preventDefault();
      });
      card.addEventListener('pointermove', (e) => {
        if (!pin.dragging) return;
        const now = performance.now();
        const dt = Math.max((now - pin.lastDragTime) / 1000, 1 / 120);
        const angle = angleFromPointer(card, e);
        pin.angularVel = (angle - pin.angle) / dt;
        pin.angle = angle;
        pin.lastDragTime = now;
      });
      const release = () => {
        if (!pin.dragging) return;
        pin.dragging = false;
        card.style.cursor = 'grab';
      };
      card.addEventListener('pointerup', release);
      card.addEventListener('pointercancel', release);
    });

    new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) wake();
        else sleep();
      },
      { rootMargin: '50% 0px 50% 0px' },
    ).observe(board);
    window.addEventListener('scroll', wake, { passive: true });
  };

  document.querySelectorAll<HTMLElement>('[data-comm-cards]').forEach((board) => {
    stickIn(board);
    hang(board);
  });
}

/**
 * "Find pet events you'll both love." — the community corkboard. Each card
 * hangs from a pin with spring physics (corkboard() above, which the section
 * carries as its own script). Below 760px the corkboard steps aside for the
 * phone stage (Figma 2290:11597): a banner and a plain stack of three cards.
 * `--home` scopes this page's rules so they don't leak onto the Community
 * page.
 */
export default function CommunityPreview({ images }: Props) {
  const { bannerBg, bannerText, mobileBannerBg, mobileLockup } = images;
  return (
    <>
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
      {/* Runs as the parser reaches it, so the board above already exists. */}
      <script dangerouslySetInnerHTML={{ __html: `(${corkboard})();` }} />
    </>
  );
}
