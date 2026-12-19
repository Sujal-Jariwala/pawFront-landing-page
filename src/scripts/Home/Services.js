import { createBreakpointSwap } from '../../lib/breakpoint-swap.js';
import { PHONE_PAN_TUNE, initPinnedPan } from '../../lib/pinned-pan.js';
import { scrollDriven } from '../../lib/scroll-driven.js';

/**
 * Services, desktop, where the browser has scroll-driven animations: the deck
 * itself is CSS ("The deck, scrubbed by the scroll itself" in HomePage.css),
 * so all that is left here is which slide is current — the slide nearest the
 * deck's position — which starts its photo's settle and makes it the one that
 * takes the pointer. A class flip when that changes, read off the scroll; no
 * per-frame writes.
 *
 * @param {HTMLElement} section  .services-section
 */
function initServicesCurrent(section) {
  const slides = Array.from(section.querySelectorAll('[data-service-slide]'));
  const n = slides.length;
  if (!n) return undefined;
  // The same runway the stylesheet builds (--svc-per-card), so the deck's
  // position can be read off the section's own rect.
  const tabletQuery = window.matchMedia('(max-width: 1024px)');
  let current = -1;
  let raf = 0;

  const update = () => {
    raf = 0;
    const rect = section.getBoundingClientRect();
    const screens = 1 + (n - 1) * (tabletQuery.matches ? 0.55 : 1);
    const screen = rect.height / screens;
    const t = rect.top > 0
      ? Math.min(1, Math.max(0, screen - rect.top) / screen) - 1
      : (Math.min(1, -rect.top / (rect.height - screen)) || 0) * (n - 1);
    const index = Math.max(0, Math.min(n - 1, Math.round(t)));
    if (index === current) return;
    current = index;
    slides.forEach((el, i) => {
      el.classList.toggle('services-card__slide--active', i === index);
      el.classList.toggle('services-card__slide--before', i < index);
      el.classList.toggle('services-card__slide--after', i > index);
    });
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };

  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}

/**
 * Services, desktop: the scroll-scrubbed card train with inertial smoothing.
 * The section is one viewport tall per card and pins its stage; scroll
 * progress slides the train so each card rises over its predecessor.
 *
 * @param {HTMLElement} section  .services-section
 */
function initServicesDeck(section) {
  const card = section.querySelector('[data-services-card]');
  if (!card) return undefined;
  const slides = Array.from(card.querySelectorAll('[data-service-slide]'));
  const cardCount = slides.length;

  /* One viewport of runway per card. Desktop only: on a phone the panned
     row sizes its own track. On a tablet a full screen per card was most of
     a screen of thumb for each one, so each card after the first gets
     TABLET_PER_CARD of a screen there instead; the scrub below reads the
     same figure back, so the height and the mapping cannot disagree. */
  const TABLET_PER_CARD = 0.55;
  const tabletQuery = window.matchMedia('(max-width: 1024px)');
  let screens = cardCount;
  const sizeRunway = () => {
    screens = 1 + (cardCount - 1) * (tabletQuery.matches ? TABLET_PER_CARD : 1);
    section.style.height = `${screens * 100}vh`;
  };
  sizeRunway();

  /* Which slide reads as current: drives the --active/--before/--after
     classes the stylesheet styles. */
  let activeIndex = 0;
  const setActive = (index) => {
    activeIndex = index;
    slides.forEach((el, i) => {
      el.classList.toggle('services-card__slide--active', i === index);
      el.classList.toggle('services-card__slide--before', i < index);
      el.classList.toggle('services-card__slide--after', i > index);
    });
  };
  const goTo = (index) => setActive((index + cardCount) % cardCount);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Half a screen of travel, half of dwell. It also lands the first card's
  // rise on the same point of the section's entrance that the old one-shot
  // trigger fired at, so the section still opens the way it used to.
  const SLIDE_SHARE = 0.5;

  // Read through the same media query the stylesheet uses rather than
  // comparing window.innerWidth, so the two can never disagree about which
  // treatment is showing — innerWidth counts a classic scrollbar and can be
  // fractional under DPR scaling, either of which puts JS on the
  // desktop path while the mobile CSS is the one actually painting.
  const mobileQuery = window.matchMedia('(max-width: 768px)');
  let desktop  = !mobileQuery.matches;
  let step     = 0;    // px between consecutive card centers (card width + gap)
  let target   = -1;   // where the scroll position wants the train to be
  let rendered = -1;   // where the train actually is (eased toward target)
  let applied  = null; // last value written to the DOM, to skip idle frames
  let lastTime = null;
  let raf;

  const measure = () => {
    desktop = !mobileQuery.matches;
    // No inline clearing across the breakpoint any more: both treatments
    // write their own transform every frame, and `applied = null` below
    // forces the first frame after a switch to rewrite it.
    const cardWidth = card.offsetWidth;
    const layoutWidth = window.innerWidth;
    const gap = Math.max(16, layoutWidth * (24 / 1440)); // 24px gap at the 1440 design width
    step = cardWidth + gap;
    applied = null;
  };

  const readTarget = () => {
    // rect and the scroll offsets below are all in the scaled space, so the
    // section's height is read from the rect too rather than from offsetHeight.
    const rect        = section.getBoundingClientRect();
    // One screen, derived rather than measured. The section is styled as
    // exactly `screens` screens tall, so its own rect gives the figure
    // without touching the stage — and unlike a measurement of the stage it
    // cannot move mid-scroll. That matters more than it used to: the stage
    // is sized in dvh now so the card always fills the visible screen, which
    // makes its height change every time iOS' toolbar collapses. Measured,
    // that is a denominator sliding under the scrub, and the deck jumps a
    // card mid-gesture — backwards on collapse, forwards again on expand.
    const stageH      = rect.height / screens;
    // The section stays pinned for exactly its own height minus one screen.
    const extraScroll = rect.height - stageH;

    // Seamless unified calculation: treat the entire scroll range as one
    // continuous curve instead of switching abruptly between "entrance" and
    // "pinned" at rect.top === 0. This eliminates the shock when the section
    // becomes sticky.
    const scrolledIntoSection = Math.max(0, stageH - rect.top); // 0 when section is below, stageH when it reaches top
    const scrolledThroughSection = Math.max(0, -rect.top); // 0 at top, increases as it scrolls

    if (rect.top > 0) {
      // Pre-sticky: first card slides in from off-screen (left: -1)
      const entrance = Math.min(1, scrolledIntoSection / stageH);
      target = entrance - 1;
    } else {
      // Sticky: continuous scrub through cards based on how much has scrolled past the top
      const progress = extraScroll > 0 ? Math.max(0, Math.min(1, scrolledThroughSection / extraScroll)) : 0;
      target = progress * (cardCount - 1);
    }

    // While the section is fully off-screen, snap into place so scrolling
    // back to it never replays a catch-up animation. Against whichever
    // figure is larger, so neither one being the short viewport can call a
    // section that is still on screen gone.
    const offScreen = rect.bottom < 0 || rect.top > Math.max(stageH, window.innerHeight);
    if (offScreen) rendered = target;
  };

  const apply = () => {
    if (rendered === applied) return;
    applied = rendered;
    if (desktop) {
      slides.forEach((el, i) => {
        if (el) el.style.transform = `translate3d(${(i - rendered) * step}px, 0, 0)`;
      });
    } else {
      // The same train, turned on its side, and driven straight off the
      // scroll position rather than off a rounded index and a fixed-duration
      // transition — so the deck moves with the finger, stops when it stops
      // and runs backwards when it does, instead of playing out a card per
      // flick on its own clock. `rendered` is still eased toward the scroll
      // by the same 45ms constant as desktop, which is what keeps a hard
      // flick a glide rather than a jerk.
      //
      // Each card owns one unit of `rendered`, which is one screenful of
      // scroll, and SLIDE_SHARE is how much of that it spends travelling.
      // Spending all of it would mean a card is only ever fully uncovered at
      // a single exact scroll position — and its title sits along the bottom
      // edge, which is precisely where the next card comes up, so the copy
      // would be under something for the whole rest of the section. The rest
      // of the unit is dwell: the card sits still and readable while the
      // scroll runs on, and only then does the next one start to rise.
      slides.forEach((el, i) => {
        if (!el) return;
        const below = i - rendered;                 // 1 = a screen down, 0 = arrived
        const offset = Math.min(1, Math.max(0, below / SLIDE_SHARE));
        el.style.transform = `translate3d(0, ${offset * 100}%, 0)`;
      });
    }
    const idx = Math.max(0, Math.min(cardCount - 1, Math.round(rendered)));
    if (idx !== activeIndex) setActive(idx);
  };

  const tick = (now) => {
    const dt = lastTime === null ? 16 : Math.min(64, now - lastTime);
    lastTime = now;
    readTarget();
    // Track the scroll target tightly (short 45ms time constant). The
    // page-wide smooth scroll (useSmoothScroll) is now the single source of
    // glide; a heavier ease here would stack on top of it and make this
    // section feel laggier than the rest of the page. A little smoothing is
    // kept so touch/keyboard scrolls (which bypass the page-wide glide) don't
    // step. Frame-rate independent via dt.
    const alpha = reduceMotion ? 1 : 1 - Math.exp(-dt / 45);
    rendered += (target - rendered) * alpha;
    if (Math.abs(target - rendered) < 0.0004) rendered = target;
    apply();
    raf = requestAnimationFrame(tick);
  };

  measure();
  readTarget();
  rendered = target; // land exactly where the page loads — no fly-in on refresh
  apply();
  raf = requestAnimationFrame(tick);

  // Re-measure whenever the card itself changes size (resize, style
  // hot-reload), not just on window resize — a stale step pushes the
  // neighbouring cards clean off-screen.
  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(card);
  window.addEventListener('resize', measure);
  tabletQuery.addEventListener('change', sizeRunway);
  // A horizontal swipe on the card steps the deck one card either way.
  let touchStartX = null;
  let touchStartY = null;
  const onTouchStart = (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  };
  const onTouchEnd = (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) goTo(activeIndex + (dx < 0 ? 1 : -1));
    touchStartX = null;
    touchStartY = null;
  };
  card.addEventListener('touchstart', onTouchStart);
  card.addEventListener('touchend', onTouchEnd);

  return () => {
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    window.removeEventListener('resize', measure);
    tabletQuery.removeEventListener('change', sizeRunway);
    card.removeEventListener('touchstart', onTouchStart);
    card.removeEventListener('touchend', onTouchEnd);
    section.style.height = '';
  };

}

/* The two variants are different markup, stamped from their templates by
   breakpoint. Desktop: the deck is CSS where the browser can scrub it
   (initServicesCurrent), else the script scrubs it with inertial smoothing
   (initServicesDeck). Phones pan a pinned row (lib/pinned-pan.js, which
   makes the same choice). */
document.querySelectorAll('[data-services]').forEach((section) => {
  const swap = createBreakpointSwap(section);
  let variant = null;
  const arm = () => {
    variant?.();
    variant = swap.isDesktop()
      ? (scrollDriven ? initServicesCurrent(section) : initServicesDeck(section))
      : initPinnedPan({
          track: section,
          sel: {
            stage: '.services-section__sticky',
            row: '.spanel__row',
            card: '.spanel__card',
            inClass: 'spanel--in',
            travelVar: '--s-travel',
            rateVar: '--s-rate',
            availVar: '--s-avail',
          },
          tune: PHONE_PAN_TUNE,
        });
  };
  arm();
  swap.onChange(arm);
});
