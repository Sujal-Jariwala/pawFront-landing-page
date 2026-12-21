/**
 * Who wheel, mobile: the horizontal line.
 *
 * The stage pins while the hero's teal is still over it. The line glides in
 * under the clearing teal and lands with "are you a" near the left edge, then
 * scrolling on sweeps it until its last letter is off that edge, plus a screen
 * of hold. CSS owns the terms (see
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
function initWhoLine(wrap) {
  const stage = wrap.querySelector('.who-hline__stage');
  const line = wrap.querySelector('.who-hline');
  if (!stage || !line) return;

  // Read through the same media query the stylesheet swaps on, so the two
  // can never disagree about which treatment is on screen (see the note in
  // the services effect).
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
  let lead = 0;     // px of scroll the glide in takes, before the sweep starts
  let baseLeft = 0; // the line's untransformed left edge, in viewport px
  let vpw = 0;
  let fontPx = 16;
  let span = 1;
  let painted = null; // last translate written to the line
  let lastWidth = -1;
  let lastHeight = -1;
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

  // The glide in lasts from the stage pinning to the end of the hero's wash.
  // Under reduced motion there is no wash and this comes out at 0.
  const hero = document.querySelector('[data-hero-mobile]');
  const measureLead = () => {
    if (!hero) return 0;
    const washEnd = hero.getBoundingClientRect().bottom
      - hero.firstElementChild.getBoundingClientRect().height;
    return Math.max(0, washEnd - wrap.getBoundingClientRect().top);
  };

  // The scroll, counted from the stage pinning, at which a letter whose centre
  // rests at `off` is at `x` on screen. The glide in is vpw * (1 - t)^3 of
  // offset over `lead`; after it the line moves 1px per `rate` px of scroll.
  const scrollWhenAt = (off, x) => {
    const right = x - off;
    if (right > 0 && lead > 0) return lead * (1 - Math.cbrt(Math.min(1, right / vpw)));
    return lead - right * rate;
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
    lead = measureLead();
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

    // Where paintLetters() has p at 0 (crossing the right edge) and at 1 (one
    // span further in), as scroll offsets the compositor can sample.
    if (composited) {
      letters.forEach((L) => {
        L.el.style.setProperty('--l-from', `${scrollWhenAt(L.off, vpw)}px`);
        L.el.style.setProperty('--l-to', `${scrollWhenAt(L.off, vpw - span)}px`);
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
    const p = runway > 0 ? Math.max(0, Math.min(1, (-wrapTop - lead) / runway)) : 0;
    const t = lead > 0 ? Math.max(0, Math.min(1, -wrapTop / lead)) : 1;
    const tx = vpw * (1 - t) ** 3 - p * travel;

    if (tx !== painted) {
      painted = tx;
      line.style.transform = `translate3d(${tx}px,0,0)`;
    }
    // The tilt is decoration on top of the sweep; the sweep itself is how
    // the words are read at all, so it stays even under reduced motion.
    if (!reducedMq.matches) paintLetters(baseLeft + tx);
  };

  // Not on every resize: a phone fires `resize` every time the URL bar slides away,
  // and re-reading ~60 letter offsets mid-scroll costs a forced reflow for
  // a line whose width did not move. The stage's height is in --svh, which
  // the toolbar doesn't change, so it only moves when `lead` really has.
  const remeasure = (force) => {
    if (disposed) return;
    const height = stage.clientHeight;
    if (!force && window.innerWidth === lastWidth && height === lastHeight
      && mobileMq.matches === mobile) return;
    lastWidth = window.innerWidth;
    lastHeight = height;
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

}

/* Why JS: where scroll-driven animations exist the CSS owns the motion and
   this only measures the line; elsewhere it drives the same variables from
   a rAF loop. */
document.querySelectorAll('[data-who-hline]').forEach((el) => initWhoLine(el));
