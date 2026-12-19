/**
 * The phone treatment for a section whose desktop layout is one wide row that
 * cannot survive a 390px crop: instead of cutting the row up, the row is kept
 * intact and the *camera* moves. The section pins, scroll pans the row
 * sideways, and each card deals itself in as it crosses the right edge, then
 * lifts as it passes a focus mark.
 *
 * Written for the Roles arc and reused by the Services deck. Callers start it
 * only below the desktop breakpoint and call the returned cleanup on the way
 * back up. It lives here rather than being copied into each because "the same animation" has to mean
 * the same code — two transcriptions of this much per-frame maths drift on the
 * first tuning pass, and the whole point is that the two sections move with
 * one hand.
 *
 * The section owns its own runway: this measures the row and writes the
 * sideways distance into `travelVar`, and the stylesheet derives the track's
 * height from it. That way the height reserved and the progress scrubbed
 * against can never disagree — see the note on .roles__track.
 *
 * Where the browser has scroll-driven animations the motion itself is CSS
 * ("The phone pan, scrubbed by the scroll itself" in HomePage.css), run in
 * step with the scroll: this then only measures — on load, resize and font
 * swap, never per frame — and publishes each card's scroll windows as custom
 * properties, the way the who line does. Elsewhere it paints every frame.
 *
 * @param {object}  o
 * @param {HTMLElement} o.track  the tall, scrollable section
 * @param {object}  o.sel        selectors, resolved inside the track
 * @param {object}  [o.tune]     per-section overrides for the feel constants
 */
/* Both phone rows (services, roles) move with one hand: same driver, same
   feel. No lead-in: parking the row off the right edge until the pin, with
   the cards held at opacity 0 until the section was three quarters up, left
   the header alone over a blank stage for close to a screen of scroll before
   the first card showed. Instead the first card is already in its slot and
   simply fades in as the section arrives, and every card after it is dealt
   in by the pan as it crosses the right edge. */
export const PHONE_PAN_TUNE = {
  RISE: 52,
  LIFT: 10,
  TILT: [-2.4, 1.8, -1.4, 2.1, -1.8, 2.4],
  LEAD_IN: false,
  FIRST_IN_PLACE: true,
  // Just as the first card's top edge comes up over the bottom of the screen.
  ENTRY_AT: 0.82,
};

import { scrollDriven } from './scroll-driven.js';

export function initPinnedPan({ track, sel, tune = {} }) {
  if (!track) return undefined;

  const stage = track.querySelector(sel.stage);
  const row   = track.querySelector(sel.row);
  const rail  = sel.rail ? track.querySelector(sel.rail) : null;
  const hint  = sel.cue  ? track.querySelector(sel.cue)  : null;
  if (!stage || !row) return undefined;

  const cards = Array.from(row.querySelectorAll(sel.card));
  if (!cards.length) return undefined;
  const medias = cards.map((c) => (sel.media ? c.querySelector(sel.media) : null));
  const dots   = rail ? Array.from(rail.children) : [];

  // Under reduced motion the stylesheet un-pins the track and lays the cards
  // back out as a grid, so there is nothing here to drive — and driving it
  // anyway would write transforms onto a static grid.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

  /* ── Feel. Tune here. ──────────────────────────────────────────────
     RISE      how far below its slot a card starts, px
     LIFT      extra lift for whichever card holds focus, px
     FOCUS     the focus mark across the frame — left of centre, so the
               leading card takes focus before it reaches the middle
     HALFLIFE  pan easing; lower trails further behind the raw scroll
     DRIFT     media parallax against the pan, as a share of the card's
               distance from the mark
     GATE_*    the one-shot deal-in: delay, per-card step, duration, all in
               seconds and all matching the motion system's tokens */
  const {
    RISE = 64,
    LIFT = 12,
    FOCUS = 0.42,
    HALFLIFE = 0.055,
    DRIFT = 0.05,
    ENTRY_AT = 0.25,     // fire the reveal this close to the pin locking
    START_FRAC = 0.99,   // a card starts rising as it crosses the right edge
    SPAN_FRAC = 0.30,    // …and is settled a third of a screen later
    GATE_DELAY = 0.36,
    GATE_STEP = 0.09,    // --stagger
    GATE_DUR = 0.82,     // --dur-lg
    // How far to the right the row sits when the section is still on its way
    // up, as a share of the screen. The first card used to be sitting in its
    // final place the moment the stage locked — the one card in the row that
    // never got dealt in. Now it arrives from the right edge like every
    // other one.
    PREROLL = 0.72,
    // Lead-in: instead of walking in while the section is still coming up
    // the screen (which a quick flick skips, so the first card seems to
    // appear in place), the row waits with its first card just past the
    // right edge until the stage pins, and the pan itself brings it in from
    // the right. The runway grows by that distance, so no card loses time.
    LEAD_IN = false,
    // First card in place: no preroll, so the row rests in its final position
    // while the section arrives, and the first card only fades in (no rise,
    // tilt or scale) — the scroll-driven deal-in is left to the cards after
    // it. Ignored with LEAD_IN, which parks the row off-screen instead.
    FIRST_IN_PLACE = false,
    TILT = [-3.5, 2.5, -2, 3, -2.5, 3.5],
  } = tune;

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  // expo-out, the same curve --ease-out-expo draws and the partners scrub
  // already uses: fast commitment, long glide.
  const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

  let vpw = 0, vph = 0, pan = 0, lead = 0, travel = 0, rate = 1;
  let lefts = [], widths = [];
  // Signed: positive is the row sitting to the right of its resting place,
  // negative is the pan proper. One number across both phases, so there is
  // no seam between them.
  let shiftPos = 0, entered = false, entryT0 = 0, activeDot = -1;
  let last = 0, primed = false, running = false, raf = 0;

  const layout = () => {
    vpw = stage.clientWidth || window.innerWidth;
    vph = stage.clientHeight || window.innerHeight;
    // offsetLeft/offsetWidth are layout values, so the live transforms on
    // the row and the cards cannot contaminate the measurement.
    lefts  = cards.map((c) => c.offsetLeft);
    widths = cards.map((c) => c.offsetWidth);

    // The row's own offsetWidth is NOT the measurement to trust. A card that
    // takes its width from `aspect-ratio` against a percentage height is
    // indefinite during the row's max-content pass, so WebKit sizes the row
    // from the cards' content contribution instead — 149px against a real
    // 940 on iOS, which makes `pan` zero and the section stops panning
    // altogether. (Blink re-resolves it once the height is known, which is
    // why this only ever showed up on iPhones.)
    //
    // The cards themselves measure correctly in both engines, so the extent
    // is taken from where the last one actually ends. offsetLeft is relative
    // to the sticky stage — the nearest positioned ancestor, and the same
    // origin the viewport comparisons below assume.
    const padRight = parseFloat(getComputedStyle(row).paddingRight) || 0;
    const extent = lefts.length
      ? lefts[lefts.length - 1] + widths[widths.length - 1] + padRight
      : row.offsetWidth;
    pan = Math.max(0, extent - vpw);

    // …and pin the row's box to what it actually holds, so the layout is not
    // quietly relying on overflow to paint the cards the box says are not
    // there. Setting a definite width also takes the intrinsic pass, and the
    // engine disagreement in it, out of the picture entirely.
    row.style.width = `${extent}px`;

    // Publish the row's usable height, for a section whose cards are sized
    // from it. CSS cannot ask for this itself: the row's height comes from
    // the column flex above it, and a card that derived its width from that
    // height via aspect-ratio would feed straight back into the row's own
    // max-content width — circular, and WebKit resolves the circle to a
    // zero-width card. Measured here it is just a number, and the row's
    // height does not depend on the cards (it is flex: 1 1 auto), so there
    // is no loop to close.
    if (sel.availVar) {
      const rs = getComputedStyle(row);
      const inner = row.clientHeight
        - (parseFloat(rs.paddingTop) || 0)
        - (parseFloat(rs.paddingBottom) || 0);
      track.style.setProperty(sel.availVar, `${Math.max(0, inner)}px`);
    }
    // With a lead-in the first card starts with its left edge on the right
    // edge of the frame, so the travel is the pan plus that distance.
    lead = LEAD_IN && lefts.length ? Math.max(0, vpw - lefts[0]) : 0;
    travel = pan + lead;
    rate = parseFloat(getComputedStyle(track).getPropertyValue(sel.rateVar)) || 1;
    track.style.setProperty(sel.travelVar, `${travel}px`);
  };

  /* ── Composited: the CSS animates, this measures ─────────────────────
     Only the variant both callers use (no lead-in, first card in place, no
     rail, cue or media parallax) is written for CSS; anything else stays on
     the per-frame path below.

     Scroll offsets here are measured from the track's top reaching the top
     of the screen (the timeline's exit-crossing 0%), where the pan starts.
     The row then moves 1 / rate px per px of scroll for `travel * rate` and
     holds. Every card value the per-frame path computes is piecewise linear
     in that offset, so each linear piece is published as a window — two
     offsets and the values at either end, clipped to the pan, since nothing
     moves before it or after it. */
  if (scrollDriven && !LEAD_IN && FIRST_IN_PLACE && !rail && !hint && !medias.some(Boolean)) {
    const START_ = () => vpw * START_FRAC;
    const piece = (prefix, el, ya, yb, va, vb, end) => {
      const at = (y) => (yb === ya ? vb : va + (vb - va) * clamp01((y - ya) / (yb - ya)));
      const a = Math.min(Math.max(ya, 0), end);
      const b = Math.max(Math.min(Math.max(yb, 0), end), a + 1);
      el.style.setProperty(`--${prefix}-a`, `${a.toFixed(1)}px`);
      el.style.setProperty(`--${prefix}-b`, `${b.toFixed(1)}px`);
      el.style.setProperty(`--${prefix}-0`, at(a).toFixed(4));
      el.style.setProperty(`--${prefix}-1`, at(b).toFixed(4));
    };
    const publish = () => {
      layout();
      const end = travel * rate;
      const reach = vpw * 0.62; // the focus lift's half-width, as in paint()
      track.style.setProperty('--pan-shift', `${pan}px`);
      track.style.setProperty('--pan-end', `${Math.max(1, end).toFixed(1)}px`);
      track.style.setProperty('--pan-rise', `${RISE}px`);
      track.style.setProperty('--pan-lift', `${LIFT}px`);
      cards.forEach((card, i) => {
        card.style.setProperty('--pan-i', i);
        card.style.setProperty('--pan-tilt', `${TILT[i % TILT.length]}deg`);
        // Rise: 0 as the card's left edge crosses START, 1 a SPAN later.
        const y0 = rate * (lefts[i] - START_());
        const y1 = rate * (lefts[i] - START_() + vpw * SPAN_FRAC);
        if (i === 0) piece('pr', card, 0, 1, 1, 1, end); // already in its slot
        else piece('pr', card, y0, y1, 0, 1, end);
        // The deal-in lifts the share of the rise the card already had on
        // arrival (none for the first, which only fades).
        card.style.setProperty('--pg', i === 0 ? '0' : clamp01(-y0 / (y1 - y0)).toFixed(4));
        // Lift: a tent, peaking as the card's centre crosses the focus mark.
        const peak = rate * (lefts[i] + widths[i] / 2 - vpw * FOCUS);
        piece('pu', card, peak - rate * reach, peak, 0, 1, end);
        piece('pd', card, peak, peak + rate * reach, 0, 1, end);
      });
    };

    track.setAttribute('data-pan-track', '');
    row.setAttribute('data-pan-row', '');
    cards.forEach((c) => c.setAttribute('data-pan-card', ''));
    publish();

    // The one-shot deal-in: as the section comes up the screen, the cards
    // already in frame fade in on a stagger (the CSS times it).
    const enter = () => {
      if (track.getBoundingClientRect().top >= (stage.clientHeight || window.innerHeight) * ENTRY_AT) return;
      stage.classList.add(sel.inClass);
      track.setAttribute('data-pan-in', '');
      window.removeEventListener('scroll', enter);
    };
    window.addEventListener('scroll', enter, { passive: true });
    enter();

    window.addEventListener('resize', publish);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(publish);

    return () => {
      window.removeEventListener('scroll', enter);
      window.removeEventListener('resize', publish);
      row.style.width = '';
      track.style.removeProperty(sel.travelVar);
      if (sel.availVar) track.style.removeProperty(sel.availVar);
      ['--pan-shift', '--pan-end', '--pan-rise', '--pan-lift'].forEach((v) => track.style.removeProperty(v));
      ['data-pan-track', 'data-pan-in'].forEach((a) => track.removeAttribute(a));
      row.removeAttribute('data-pan-row');
      stage.classList.remove(sel.inClass);
      const props = ['--pan-i', '--pan-tilt', '--pg'];
      ['pr', 'pu', 'pd'].forEach((k) => ['a', 'b', '0', '1'].forEach((x) => props.push(`--${k}-${x}`)));
      cards.forEach((c) => {
        c.removeAttribute('data-pan-card');
        props.forEach((v) => c.style.removeProperty(v));
      });
    };
  }

  const paint = (now) => {
    const first = !primed; primed = true;
    const dt = first ? 0 : Math.min((now - last) / 1000, 1 / 30);
    last = now;

    // READ first, WRITE after — interleaving them forces a synchronous
    // layout flush per card and turns the pan into a stutter.
    const rect = track.getBoundingClientRect();
    const dedicated = rect.height - vph;

    if (!entered && rect.top < vph * ENTRY_AT) {
      entered = true;
      entryT0 = now;
      stage.classList.add(sel.inClass);
    }

    const p = dedicated > 0 ? clamp01(-rect.top / dedicated) : 0;
    // The pan finishes inside the first panFrac of the track; the rest is
    // hold, so the last card gets a beat on screen before the pin lets go.
    const panFrac = dedicated > 0 ? (travel * rate) / dedicated : 1;
    const panP = clamp01(panFrac > 0 ? p / panFrac : 1);

    // Two phases of one continuous travel. While the section is still coming
    // up the screen the row is parked to the right and walks in at exactly
    // one pixel per pixel of scroll — the same rate the pan itself runs at,
    // which is what keeps the handover from showing: the row does not change
    // speed and never changes direction, it just crosses zero.
    // With a lead-in the row is simply parked at `lead` until the pin, and
    // the pan starts from there — still one continuous number, so there is
    // no seam at rect.top = 0.
    const preroll = FIRST_IN_PLACE ? 0 : vpw * PREROLL;
    let shiftTarget;
    if (lead > 0) shiftTarget = rect.top > 0 ? lead : lead - panP * travel;
    else shiftTarget = rect.top > 0 ? Math.min(preroll, rect.top) : -panP * pan;
    if (dt > 0) shiftPos += (shiftTarget - shiftPos) * (1 - Math.pow(0.5, dt / HALFLIFE));
    else shiftPos = shiftTarget;

    const elapsed = entered ? (now - entryT0) / 1000 : 0;
    const START = vpw * START_FRAC;
    const SPAN  = vpw * SPAN_FRAC;
    const MARK  = vpw * FOCUS;

    const out = [];
    for (let i = 0; i < cards.length; i += 1) {
      const left = lefts[i] + shiftPos;
      // Rises as it crosses in from the right edge, settled by the time
      // roughly a third of a screen has gone by…
      const posRise = clamp01((START - left) / SPAN);
      // …gated by the one-shot entry stagger, so the cards already in frame
      // when the section arrives deal themselves in rather than just being
      // there.
      const gate = entered
        ? easeOutExpo(clamp01((elapsed - (GATE_DELAY + i * GATE_STEP)) / GATE_DUR))
        : 0;
      const rise = posRise * gate;

      const off = left + widths[i] / 2 - MARK;
      const centred = 1 - Math.min(1, Math.abs(off) / (vpw * 0.62));

      if (FIRST_IN_PLACE && i === 0) {
        out.push({ y: -centred * LIFT, s: 1, r: 0, o: gate, m: -off * DRIFT });
        continue;
      }

      out.push({
        y: (1 - rise) * RISE - centred * LIFT,
        s: 0.945 + 0.055 * rise,
        r: (1 - rise) * TILT[i % TILT.length],
        o: gate,
        m: -off * DRIFT,
      });
    }

    const best = Math.max(0, Math.min(dots.length - 1, Math.round(panP * (cards.length - 1))));

    /* ── WRITE ── */
    row.style.transform = `translate3d(${shiftPos}px,0,0)`;
    for (let i = 0; i < cards.length; i += 1) {
      const v = out[i];
      cards[i].style.transform =
        `translate3d(0, ${v.y.toFixed(2)}px, 0) rotate(${v.r.toFixed(2)}deg) scale(${v.s.toFixed(4)})`;
      cards[i].style.opacity = v.o.toFixed(3);
      if (medias[i]) medias[i].style.transform = `translate3d(${v.m.toFixed(2)}px,0,0)`;
    }

    if (dots.length && best !== activeDot) {
      if (activeDot > -1) dots[activeDot].classList.remove(sel.dotOnClass);
      dots[best].classList.add(sel.dotOnClass);
      activeDot = best;
    }
    if (hint) hint.classList.toggle('who-scroll--gone', p > 0.04);
  };

  const loop = (now) => {
    paint(now);
    raf = requestAnimationFrame(loop);
  };

  // Only burn frames while the section is anywhere near the viewport — the
  // same gate the partners scrub uses.
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        primed = false;
        raf = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    },
    { rootMargin: '60% 0px 60% 0px' }
  );
  observer.observe(track);

  const onResize = () => { layout(); };
  layout();
  paint(performance.now());

  window.addEventListener('resize', onResize);
  // The card art landing changes nothing about the row's width (the cards
  // are sized by CSS), but a late font swap moves the label, and the header
  // above the row is what sets the stage's usable height.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', onResize);
    // Inline transforms outrank any breakpoint rule, so crossing back up to
    // the desktop layout has to wipe everything written here.
    row.style.transform = '';
    row.style.width = '';
    track.style.removeProperty(sel.travelVar);
    if (sel.availVar) track.style.removeProperty(sel.availVar);
    stage.classList.remove(sel.inClass);
    cards.forEach((c) => { c.style.transform = ''; c.style.opacity = ''; });
    medias.forEach((m) => { if (m) m.style.transform = ''; });
    dots.forEach((d) => d.classList.remove(sel.dotOnClass));
    if (hint) hint.classList.remove('who-scroll--gone');
  };
}
