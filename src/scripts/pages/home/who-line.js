/**
 * Who wheel, mobile: the horizontal line.
 *
 * The stage is pinned for exactly as long as the line needs to carry its last
 * letter off the left edge, plus a screen of hold. CSS owns both terms (see
 * --h-travel / --h-screen in HomePage.css); the only thing measured here is
 * how wide the line came out. Where scroll-driven animations exist the CSS
 * owns the motion outright and this only feeds it measurements.
 */

/* Each letter drifts in tilted and dropped, then rights itself as it sweeps
   toward the middle — so what is arriving always reads a little loose and
   what has arrived is settled. Set ROT and Y to 0 for a dead-straight line. */
const HLINE_ROT = 12;      // degrees, ± per letter
const HLINE_SHIFT = 0.5;   // em, ± per letter
const HLINE_SPAN = 0.5;    // × viewport width the letter has to settle in
const HLINE_BOUNCE = 1.5;  // ease-out-back overshoot: the letter tips a touch
                           // past upright and rocks back. 0 = a flat ease-out.

/* A fixed hash instead of Math.random(): the scatter looks identical (it is
   the same uniform noise) but the line is the same on every load, so nobody
   ships an unlucky draw and a re-measure can't re-roll the tilts. */
const hlineJitter = (i, salt) => {
  const x = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1; // −1 … 1
};

/** @param {HTMLElement} wrap  .who-hline-wrap */
export function initWhoLine(wrap) {
  const stage = wrap.querySelector('.who-hline__stage');
  const line = wrap.querySelector('.who-hline');
  if (!stage || !line) return undefined;

  // Read through the same media query the stylesheet swaps on, so the two
  // can never disagree about which treatment is on screen (see the note in
  // the services effect). Nothing below 768px can enter the tablet-landscape
  // zoom band, which starts at 900px, so every measurement here is 1:1 and
  // needs no zoomFactor() correction.
  const mobileMq = window.matchMedia('(max-width: 768px)');
  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Where scroll-driven animations exist the CSS block in HomePage.css owns
  // the motion outright and this effect does nothing per frame — it only
  // measures, and feeds the numbers over as custom properties. That is the
  // whole fix for the judder on iOS: a JS transform lands a frame after the
  // compositor has already scrolled the pinned stage, and no amount of
  // trimming the loop closes that gap.
  const composited = typeof CSS !== 'undefined'
    && CSS.supports
    && CSS.supports('animation-timeline', 'view()');

  const letters = Array.from(line.querySelectorAll('.who-hline__ltr')).map((el, i) => ({
    el,
    rot: hlineJitter(i, 1) * HLINE_ROT,
    shift: hlineJitter(i, 2) * HLINE_SHIFT,
    off: 0,   // this letter's centre, measured from the line's left edge
    last: -1, // last eased value written out, so settled letters cost nothing
  }));

  // Static per letter, so they are written once rather than per measure.
  // The keyframes multiply them up into deg and em, which keeps the drop
  // proportional to the font size the way the JS path's fontPx term does.
  if (composited) {
    letters.forEach((L) => {
      L.el.style.setProperty('--l-rot', L.rot);
      L.el.style.setProperty('--l-shift', L.shift);
    });
  }

  let mobile = false;
  let travel = 0;   // px the line has to move to clear the left edge
  // Scroll spent per px of that travel. Read from --h-rate rather than
  // duplicated here, so the stylesheet stays the single place the sweep's
  // pace is set and the runway it reserves can never disagree with the
  // mapping this path scrubs against.
  let rate = 1;
  let baseLeft = 0; // the line's untransformed left edge, in viewport px
  let vpw = 0;
  let fontPx = 16;
  let span = 1;
  let painted = null; // last translate written to the line
  let lastWidth = -1;
  let active = false;
  let disposed = false;
  let raf;

  // Inline transforms outrank any breakpoint rule, so crossing back up to
  // the desktop treatment has to wipe everything this path wrote: left
  // behind, the line and its letters stay frozen mid-sweep and the section
  // keeps a stale px of runway it no longer uses.
  const clearInline = () => {
    line.style.transform = '';
    letters.forEach((L) => {
      L.el.style.transform = '';
      L.el.style.removeProperty('--l-from');
      L.el.style.removeProperty('--l-to');
      L.last = -1;
    });
    wrap.style.removeProperty('--h-travel');
    painted = null;
  };

  const measure = () => {
    const wasMobile = mobile;
    mobile = mobileMq.matches;
    if (!mobile) {
      if (wasMobile) clearInline();
      return;
    }

    line.style.transform = 'translate3d(0,0,0)'; // measure it untransformed
    // offsetWidth ignores transforms, and the stage is full-bleed, so these
    // two are the line and the viewport in the same (unscaled) space.
    vpw = stage.clientWidth || window.innerWidth;
    travel = Math.max(0, line.offsetWidth - vpw);
    rate = parseFloat(getComputedStyle(wrap).getPropertyValue('--h-rate')) || 1;
    baseLeft = line.getBoundingClientRect().left;
    fontPx = parseFloat(getComputedStyle(line).fontSize) || 16;
    span = Math.max(1, vpw * HLINE_SPAN);

    // offsetLeft, not a rect: a letter that happens to be tilted right now
    // reports its *rotated* bounding box, which would poison these cached
    // offsets a little more on every re-measure.
    const lineLeft = line.offsetLeft;
    letters.forEach((L) => {
      L.off = L.el.offsetLeft - lineLeft + L.el.offsetWidth / 2;
      L.last = -1;
    });

    wrap.style.setProperty('--h-travel', `${travel}px`);

    // The same p as paintLetters() computes, re-expressed as the scroll
    // offsets where it hits 0 and 1 so the compositor can sample it:
    //   p = (vpw - (off - swept)) / span
    // is 0 at swept = off - vpw and 1 one span later. Negative for the
    // letters already on screen at rest, which is intended — that is what
    // leaves them part-settled rather than snapping on the first frame.
    if (composited) {
      letters.forEach((L) => {
        // …and scaled by the rate, because these are scroll offsets on the
        // same timeline the sweep is mapped onto: shortening that mapping
        // without shortening these would leave every letter settling at the
        // wrong point on the line.
        L.el.style.setProperty('--l-from', `${(L.off - vpw) * rate}px`);
        L.el.style.setProperty('--l-to', `${(L.off - vpw + span) * rate}px`);
      });
    }

    // The measuring transform above would otherwise sit on the element for
    // good. A running animation outranks an inline style so it changes
    // nothing on screen, but leaving it there would pin the line at 0 in
    // the one case the animation does not apply.
    if (composited) line.style.transform = '';

    painted = null;
  };

  // A letter is fully tilted as it crosses the right edge and has righted
  // itself one HLINE_SPAN later. Both ends of the line clamp flat and then
  // stop writing, so only the handful of letters actually crossing the
  // screen cost anything per frame.
  const paintLetters = (lineLeft) => {
    for (let i = 0; i < letters.length; i += 1) {
      const L = letters[i];
      const p = Math.max(0, Math.min(1, (vpw - (lineLeft + L.off)) / span));
      // ease-out-back: passes 1 before returning to it, which is where the
      // spring in the settle comes from.
      const u = p - 1;
      const eased = 1 + (HLINE_BOUNCE + 1) * u * u * u + HLINE_BOUNCE * u * u;
      if (Math.abs(eased - L.last) < 0.004) continue; // skip no-op writes
      L.last = eased;
      const k = 1 - eased;
      L.el.style.transform = k === 0
        ? ''
        : `translateY(${L.shift * fontPx * k}px) rotate(${L.rot * k}deg)`;
    }
  };

  // One layout read, then only transform writes — interleaving them would
  // make the browser flush layout again for every letter, which with ~60 of
  // them pending is the whole difference between a glide and a stutter.
  const paint = () => {
    const wrapTop = wrap.getBoundingClientRect().top;
    // Against the *rated* travel, not the wrap's full pinnable height: the
    // hold past it is deliberate blank runway and the line just stays
    // parked, and the rate is what makes the line outrun the scroll.
    const runway = travel * rate;
    const p = runway > 0 ? Math.max(0, Math.min(1, -wrapTop / runway)) : 0;
    const tx = -p * travel;

    if (tx !== painted) {
      painted = tx;
      line.style.transform = `translate3d(${tx}px,0,0)`;
    }
    // The tilt is decoration on top of the sweep; the sweep itself is how
    // the words are read at all, so it stays even under reduced motion.
    if (!reducedMq.matches) paintLetters(baseLeft + tx);
  };

  // Width-only: a phone fires `resize` every time the URL bar slides away,
  // and re-reading ~60 letter offsets mid-scroll costs a forced reflow for
  // a line whose width did not move. Height changes are CSS's problem here
  // (the runway is sized in --svh), so they need nothing from us.
  const remeasure = (force) => {
    if (disposed) return;
    if (!force && window.innerWidth === lastWidth && mobileMq.matches === mobile) return;
    lastWidth = window.innerWidth;
    measure();
    if (mobile && !composited) paint();
  };

  const tick = () => {
    raf = requestAnimationFrame(tick);
    if (mobile && active) paint();
  };

  // Scrolling clean past the section in either direction must still leave
  // the line at an end state rather than frozen wherever the loop stopped
  // touching it — so paint once more on the way out, not just on the way in.
  // Neither this nor the loop exists on the composited path: there is no
  // per-frame state to keep in sync, and an observer whose only job is to
  // gate a loop that never runs is just an extra callback on every scroll.
  let observer = null;
  if (!composited) {
    observer = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        if (mobile) paint();
      },
      { rootMargin: '20% 0px 20% 0px' }
    );
    observer.observe(wrap);
  }

  remeasure(true);
  if (!composited) raf = requestAnimationFrame(tick);

  const onResize = () => remeasure(false);
  window.addEventListener('resize', onResize);
  if (mobileMq.addEventListener) mobileMq.addEventListener('change', onResize);
  // Geist swapping in changes the line's width, and with it both the travel
  // distance and the runway the section has to reserve for it.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => remeasure(true));
  }

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
    window.removeEventListener('resize', onResize);
    if (mobileMq.removeEventListener) mobileMq.removeEventListener('change', onResize);
  };
}
