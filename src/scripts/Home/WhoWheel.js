import { scrollDriven } from '../../lib/scroll-driven.js';

/**
 * The red highlight band is a gradient painted on each word and clipped to the
 * glyphs. Its stops are viewport offsets, so the gradient box must sit at the
 * top of the screen wherever the word is — `background-attachment: fixed`'s
 * job, which iOS Safari does not do. Slide the box up by each word's distance
 * from the top of the screen instead. Reads happen before writes, so the loop
 * costs one layout flush per frame.
 *
 * @param {HTMLElement} header  .who-header
 */
function initWhoWheelBand(header) {
  const items = Array.from(header.querySelectorAll('ul li'));
  if (!items.length) return;

  let raf;
  let active = true;

  const place = () => {
    const tops = items.map((li) => li.getBoundingClientRect().top);
    items.forEach((li, i) => {
      li.style.backgroundPositionY = `${-tops[i]}px`;
    });
  };

  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (active) place();
  };

  // The header is several viewports tall, so this mostly just stops the loop
  // once the section is well behind us.
  const observer = new IntersectionObserver(
    ([entry]) => {
      active = entry.isIntersecting;
      if (active) place();
    },
    { rootMargin: '20% 0px 20% 0px' }
  );
  observer.observe(header);

  place();
  raf = requestAnimationFrame(loop);
}

/**
 * The word wheel stays pinned behind the sheet for the whole hold, so the
 * strip above the sheet kept showing the last wheel word through the floating
 * nav. Fade the wheel out over the last stretch of the sheet's rise (and the
 * scroll cue as soon as it starts). Run off the scroll event so it holds in a
 * background tab too.
 *
 * @param {HTMLElement} header  .who-header
 * @param {HTMLElement} sheet   .who-main
 * @param {HTMLElement|null} cue  the wheel's scroll cue
 */
function initWhoWheelFade(header, sheet, cue) {
  if (!header || !sheet) return;

  const FADE_FROM = 0.7; // sheet rise progress where the fade starts
  // The cue goes as soon as the sheet starts to rise: it sits at the bottom
  // of the screen, exactly where the sheet comes in, and would otherwise
  // ride up on the sheet's top edge.
  const CUE_GONE_AT = 0.12;
  let shown = -1;
  let cueShown = -1;

  const update = () => {
    const rect = sheet.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(sheet).top) || 0;
    const span = Math.max(1, (window.innerHeight || 1) - top);
    const progress = Math.max(0, Math.min(1, 1 - (rect.top - top) / span));
    const opacity = Math.max(0, Math.min(1, (1 - progress) / (1 - FADE_FROM)));
    const rounded = Math.round(opacity * 100) / 100;
    if (rounded !== shown) {
      shown = rounded;
      header.style.opacity = rounded === 1 ? '' : String(rounded);
    }
    if (cue) {
      const cueOpacity = Math.round(Math.max(0, 1 - progress / CUE_GONE_AT) * 100) / 100;
      if (cueOpacity !== cueShown) {
        cueShown = cueOpacity;
        cue.style.opacity = cueOpacity === 1 ? '' : String(cueOpacity);
      }
    }
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

/**
 * Word wheel → sheet in one gesture. Once the last word is lit, a wheel nudge
 * anywhere in the dead stretch carries the page straight to the sheet pinned,
 * and a nudge back up returns to the finished wheel. Wheel only (desktop);
 * keyboard, scrollbar and touch keep native scrolling.
 *
 * @param {HTMLElement} header  .who-header
 * @param {HTMLElement} sheet   .who-main
 */
function initWhoWheelGlide(header, sheet) {
  const wrap = header.parentElement; // .who-header-wrap
  if (!wrap || !header || !sheet) return;

  const wheelMq = window.matchMedia('(min-width: 769px)');
  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const DURATION = 900; // ms
  const COOLDOWN = 450; // ms of swallowed wheel after landing (trackpad inertia)
  const EDGE = 4; // px of slack around each end

  let raf = 0;
  let busyUntil = 0;

  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // Both ends in document scroll positions. The header's sticky top is
  // -(words - 1) lines, so the last word reaches the band once the wrap has
  // scrolled that far; the sheet is fully up once its wrap reaches the
  // sheet's sticky top under the nav.
  const ends = () => {
    const y = window.scrollY;
    const wheelEnd = wrap.getBoundingClientRect().top + y
      - (parseFloat(getComputedStyle(header).top) || 0);
    const sheetWrap = sheet.parentElement; // .who-main-wrap
    const sheetEnd = sheetWrap.getBoundingClientRect().top + y
      - (parseFloat(getComputedStyle(sheet).top) || 0);
    return { wheelEnd: Math.round(wheelEnd), sheetEnd: Math.round(sheetEnd) };
  };

  const glide = (to) => {
    cancelAnimationFrame(raf);
    // Stop the page-wide momentum loop, or its coast fights this one.
    window.dispatchEvent(new Event('pawfront:halt-scroll'));
    const from = window.scrollY;
    if (reducedMq.matches) {
      window.scrollTo({ top: to, behavior: 'instant' });
      busyUntil = performance.now() + COOLDOWN;
      return;
    }
    const start = performance.now();
    busyUntil = start + DURATION + COOLDOWN;
    const step = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      window.scrollTo({ top: from + (to - from) * ease(t), behavior: 'instant' });
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };

  const onWheel = (e) => {
    if (!wheelMq.matches || e.ctrlKey) return;
    if (document.body.style.overflow === 'hidden') return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.deltaY === 0) return;

    const y = window.scrollY;
    const { wheelEnd, sheetEnd } = ends();
    if (sheetEnd - wheelEnd <= EDGE * 2) return;
    const inside = y >= wheelEnd - EDGE && y <= sheetEnd + EDGE;

    if (performance.now() < busyUntil) {
      // Mid-glide or just landed: eat the rest of the gesture so it does
      // not carry on past where it was taken.
      if (inside) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      return;
    }

    if (e.deltaY > 0 && y >= wheelEnd - EDGE && y < sheetEnd - EDGE) {
      e.preventDefault();
      e.stopImmediatePropagation();
      glide(sheetEnd);
    } else if (e.deltaY < 0 && y > wheelEnd + EDGE && y <= sheetEnd + EDGE) {
      e.preventDefault();
      e.stopImmediatePropagation();
      glide(wheelEnd);
    }
  };

  // Capture on window, so it runs ahead of useSmoothScroll's own listener.
  window.addEventListener('wheel', onWheel, { passive: false, capture: true });
}

/* Where the browser has scroll-driven animations, the highlight band and the
   fade are CSS ("Word wheel and sheet, scrubbed by the scroll itself" in
   HomePage.css) and only the glide runs here: it steers wheel input, which
   no stylesheet can. Elsewhere the band and the fade are driven from here,
   from each word's live distance from the top of the screen (iOS has no
   background-attachment: fixed) and the sheet's progress below it. */
document.querySelectorAll('[data-who-wheel]').forEach((header) => {
  const sheet = document.querySelector('[data-who-sheet]');
  const cue = document.querySelector('[data-who-wheel-cue]');
  if (!scrollDriven) {
    initWhoWheelBand(header);
    initWhoWheelFade(header, sheet, cue);
  }
  initWhoWheelGlide(header, sheet);
});
