import { zoomFactor } from '../../core/zoom.js';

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
export function initWhoWheelFade(header, sheet, cue) {
  if (!header || !sheet) return undefined;

  const FADE_FROM = 0.7; // sheet rise progress where the fade starts
  // The cue goes as soon as the sheet starts to rise: it sits at the bottom
  // of the screen, exactly where the sheet comes in, and would otherwise
  // ride up on the sheet's top edge.
  const CUE_GONE_AT = 0.12;
  let shown = -1;
  let cueShown = -1;

  const update = () => {
    const rect = sheet.getBoundingClientRect();
    const top = (parseFloat(getComputedStyle(sheet).top) || 0) * zoomFactor();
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
  return () => {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
    header.style.opacity = '';
    if (cue) cue.style.opacity = '';
  };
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
export function initWhoWheelGlide(header, sheet) {
  const wrap = header.parentElement; // .who-header-wrap
  if (!wrap || !header || !sheet) return undefined;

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
  // sheet's sticky top under the nav. Computed lengths are unscaled, rects
  // scaled — see zoomFactor().
  const ends = () => {
    const zoom = zoomFactor();
    const y = window.scrollY;
    const wheelEnd = wrap.getBoundingClientRect().top + y
      - (parseFloat(getComputedStyle(header).top) || 0) * zoom;
    const sheetWrap = sheet.parentElement; // .who-main-wrap
    const sheetEnd = sheetWrap.getBoundingClientRect().top + y
      - (parseFloat(getComputedStyle(sheet).top) || 0) * zoom;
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
  return () => {
    window.removeEventListener('wheel', onWheel, { capture: true });
    cancelAnimationFrame(raf);
  };
}
