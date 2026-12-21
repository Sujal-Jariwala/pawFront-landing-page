import { createWashRule } from './WashRule.js';

/**
 * Premium momentum ("inertia") scrolling for the whole document.
 *
 * The wheel doesn't move the page directly and it doesn't chase a target — it
 * pushes **velocity** into the page, like giving a heavy flywheel a shove. Every
 * frame, friction bleeds a little of that velocity off and the leftover is
 * integrated into the scroll position. So while you keep spinning the wheel the
 * page glides along, and the moment you let go it keeps coasting and eases to a
 * slow, soft stop over roughly a second instead of halting on the spot.
 *
 * Why a velocity model and not the old target-chase: chasing a target only ever
 * has the small remaining gap to close on release, so it "arrives and stops" —
 * that's the shock stop. Real momentum carries the built-up speed past the last
 * wheel tick and decays it gradually, which is the gliding feel we want.
 *
 * It drives the *native* scroll position on purpose (rather than translating a
 * wrapper on the GPU): the pages rely on `position: sticky` scroll-pinned
 * sections, and only real scrolling keeps those working.
 *
 * Mount it exactly once (at the App root) — it drives `window`, so every route
 * inherits the behaviour with no per-page wiring.
 *
 * Deliberately scoped so it never fights the platform where the platform is
 * already better:
 *   - Touch / coarse pointers keep their native rubber-band momentum.
 *   - `prefers-reduced-motion` disables it entirely.
 *   - Wheels aimed at an inner scroll area (menus, modals, code blocks) fall
 *     through to native scrolling.
 *   - Horizontal wheels and ctrl+wheel (zoom) are left alone.
 *   - Keyboard / scrollbar / anchor scrolls run natively; we just resync so the
 *     coast doesn't yank the page back afterwards.
 *
 * In a phone-width window the homepage's teal wash is passed through but never
 * rested in, the same as on touch: see ./WashRule.js.
 */
function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Coarse / touch pointers already have superior native momentum; leave them.
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  // --- Feel. Tune here. -----------------------------------------------------
  // GAIN     — velocity added per pixel of wheel delta. Higher = each notch
  //            shoves harder (page travels further per notch).
  // FRICTION — how fast velocity bleeds off, per second. LOWER = longer, more
  //            floaty glide after you let go; HIGHER = it settles sooner.
  //            This is the main "how long does it keep gliding" knob.
  // With GAIN ≈ FRICTION, one wheel notch coasts about its own delta in
  // distance — natural reach, but delivered as a ~0.7s glide instead of a jump.
  const GAIN = 4.6;
  const FRICTION = 4.2;
  const MAX_VELOCITY = 6000; // px/s ceiling so a fast spin can't run away
  const STOP_VELOCITY = 24; // px/s below which we snap to rest (imperceptible)
  const MAX_STEP = 600; // clamp a single wheel event's delta (px)
  // Line-mode wheels (mostly Firefox) report a few "lines"; scale them up to
  // roughly match the ~100px/notch that pixel-mode browsers send.
  const LINE_TO_PX = 30;
  // The wheel's version of "the finger is up": this long without an event (ms)
  // before the wash rule may judge where the coast will stop.
  const WHEEL_QUIET = 80;
  // A trackpad goes on sending the tail of its own inertia after a carry has
  // landed. Swallow it while it is unbroken (gaps under 100ms), this long.
  const AFTER_CARRY = 400;
  // -------------------------------------------------------------------------

  // Kill the CSS smooth-scroll so it can't double-animate our per-frame
  // writes. Restored on cleanup.
  const rootStyle = document.documentElement.style;
  const prevScrollBehavior = rootStyle.scrollBehavior;
  rootStyle.scrollBehavior = 'auto';

  let current = window.scrollY;
  let velocity = 0; // px/s
  let limit = 0;
  let rafId = null;
  let lastTime = 0;
  // True while our own rAF loop is the one moving the page, so the scroll
  // listener can tell our writes apart from outside scrolls.
  let driving = false;

  const wash = createWashRule();
  let lastWheel = 0;
  let carriedAt = -Infinity;

  // Cache the scrollable range so the hot wheel path never reads layout.
  const refresh = () => {
    limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    wash.measure(limit);
  };
  refresh();

  // Walk up from the wheel's target for an ancestor that can itself scroll in
  // the wheel's direction. If one exists, this wheel belongs to it (a dropdown,
  // dialog, overflow panel…) and we must not steal it. The cheap size test
  // gates the expensive getComputedStyle so we don't force a reflow per wheel.
  const scrollableAncestor = (node, deltaY) => {
    let el = node instanceof Element ? node : null;
    while (el && el !== document.body && el !== document.documentElement) {
      if (el.scrollHeight > el.clientHeight) {
        const oy = getComputedStyle(el).overflowY;
        if (oy === 'auto' || oy === 'scroll') {
          const atTop = el.scrollTop <= 0;
          const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
          if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return el;
        }
      }
      el = el.parentElement;
    }
    return null;
  };

  const tick = (now) => {
    const rest = current
      + Math.sign(velocity) * (Math.max(0, Math.abs(velocity) - STOP_VELOCITY) / FRICTION);
    if (wash.carrying() || (now - lastWheel > WHEEL_QUIET && wash.take(current, velocity, rest))) {
      current = wash.step(now);
      window.scrollTo(0, current);
      velocity = 0;
      if (wash.carrying()) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      carriedAt = now;
      driving = false;
      rafId = null;
      lastTime = 0;
      return;
    }

    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = now;

    // Frame-rate independent friction, then integrate what's left into
    // position. Velocity decaying smoothly toward 0 *is* the glide-to-stop.
    velocity *= Math.exp(-FRICTION * dt);
    current += velocity * dt;

    // Stop dead at the document edges — no rubber-band overshoot.
    if (current <= 0) {
      current = 0;
      velocity = 0;
    } else if (current >= limit) {
      current = limit;
      velocity = 0;
    }

    window.scrollTo(0, current);

    // Slowing down inside the wash is not a stop; the next frames carry it out.
    if (Math.abs(velocity) < STOP_VELOCITY && !wash.inside(current)) {
      velocity = 0;
      driving = false;
      rafId = null;
      lastTime = 0;
      return;
    }
    rafId = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (rafId != null) return;
    lastTime = 0;
    driving = true;
    rafId = requestAnimationFrame(tick);
  };

  const onWheel = (e) => {
    // A panel that owns the screen locks the body, and the page behind it
    // must not move. `document.body.style.overflow === 'hidden'` exactly,
    // because that literal is the lock every overlay here sets — the nav
    // menu and the Register Your Interest dialog — and the same signal
    // useTouchScrollDamping reads for the touch half of this problem.
    //
    // Returning early rather than trusting the lock on its own: `hidden`
    // stops the *user* scrolling the viewport, but the box stays
    // programmatically scrollable, and this loop drives window.scrollTo()
    // after preventDefault()ing the wheel. So the lock alone left the page
    // gliding along underneath an open dialog. Falling through to native
    // instead lets the overlay's own scroll area work and leaves the
    // document where it was.
    if (document.body.style.overflow === 'hidden') return;
    // Let the browser own zoom, horizontal intent, and inner scroll regions.
    if (e.ctrlKey) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (limit <= 0) return; // Nothing to scroll — don't swallow the event.
    if (scrollableAncestor(e.target, e.deltaY)) return;

    e.preventDefault();

    const now = performance.now();
    const tail = now - carriedAt < AFTER_CARRY && now - lastWheel < 100;
    lastWheel = now;
    if (wash.carrying() || tail) return;

    let unit = 1;
    if (e.deltaMode === 1) unit = LINE_TO_PX;
    else if (e.deltaMode === 2) unit = window.innerHeight;

    let delta = e.deltaY * unit;
    delta = Math.max(-MAX_STEP, Math.min(MAX_STEP, delta));

    // Already pinned against an edge and pushing further into it — nothing to
    // add, and building velocity there would only waste a frame or two.
    if ((current <= 0 && delta < 0) || (current >= limit && delta > 0)) return;

    // Shove velocity in the scroll direction and cap it.
    wash.aim(current, Math.sign(delta));
    velocity += delta * GAIN;
    velocity = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, velocity));
    startLoop();
  };

  // Any scroll we didn't cause (keyboard, scrollbar drag, anchor jump,
  // ScrollToTop on navigation) re-baselines the animator and drops any coast,
  // otherwise the next frame would fight the jump.
  const onScroll = () => {
    if (driving) return;
    current = window.scrollY;
    velocity = 0;
    wash.track(current);
    wash.whenIdle(settle);
  };

  // The page at rest in the wash without a coast to steer.
  const settle = () => {
    if (driving || document.body.style.overflow === 'hidden') return;
    current = window.scrollY;
    if (wash.inside(current)) startLoop();
  };

  // Content/height can change without a window resize (images finishing
  // load), so watch the body too.
  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refresh) : null;
  resizeObserver?.observe(document.body);

  // Another script taking over the scroll (the homepage's wheel → sheet
  // glide) asks the coast to stop dead, so the two never write at once.
  const halt = () => {
    if (rafId != null) cancelAnimationFrame(rafId);
    rafId = null;
    velocity = 0;
    driving = false;
    lastTime = 0;
    current = window.scrollY;
    wash.cancel();
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', refresh);
  window.addEventListener('pawfront:halt-scroll', halt);

  // A reload can restore the page mid-wash before this script is listening.
  wash.whenIdle(settle);
}

/**
 * Damped touch scrolling for the phone treatment (≤768px, coarse pointer).
 *
 * The desktop wheel already runs through useSmoothScroll; touch was left on the
 * platform's own momentum, which on this site is the problem rather than the
 * feature. Every long section here is scroll-scrubbed — the sideways word line,
 * the service deck, the roles arc — and one hard flick on iOS carries three to
 * six thousand pixels, so the whole choreography plays out in a blur and you
 * land somewhere near the footer having seen none of it.
 *
 * So the gesture is re-integrated here with two knobs instead of the platform's
 * one:
 *   - the drag is scaled slightly under 1, so the page trails the thumb a touch
 *     rather than matching it, and
 *   - the fling that follows keeps only a fraction of the release velocity and
 *     bleeds it off against a heavier friction than the platform's.
 * The second is where nearly all of the slowdown comes from — dragging still
 * reads as direct manipulation, but letting go coasts about a screen and a half
 * instead of most of the document. Both are constants below; they are the only
 * things to reach for if the feel needs another pass.
 *
 * Like the wheel hook it drives the *native* scroll position rather than
 * translating a wrapper, because the page is built out of `position: sticky`
 * pinned sections and only real scrolling keeps those working.
 *
 * Deliberately narrow so it can only ever affect the phone layout:
 *   - Above 768px, or on any fine pointer, it never claims a touch. Desktop and
 *     tablet keep exactly what they had.
 *   - `prefers-reduced-motion` disables it entirely.
 *   - A gesture that starts out horizontal is left alone, so the service deck's
 *     own swipe handler still gets its events.
 *   - Touches inside a scrollable element (the open nav menu, any overflow
 *     panel) fall through to native scrolling.
 *   - Multi-touch (pinch-zoom) is never claimed.
 *
 * The one place it steers rather than follows is the homepage hero's teal
 * wash, which the page passes through but never rests in: see ./WashRule.js.
 */
function initTouchScrollDamping() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // --- Feel. Tune here. -----------------------------------------------------
  // DRAG     — page px per px of finger travel while the finger is down.
  //            *Stay at 1.* Anything under it means the page moves less than
  //            the thumb that is pushing it, and there is no value low enough
  //            to read as "slower" rather than as "laggy" — the eye is far
  //            better at spotting content sliding out from under a finger
  //            than at judging absolute speed. It was 0.78 and that mismatch
  //            was exactly what felt like lag. All of the slowing belongs in
  //            the two terms below, which govern what happens after you let
  //            go — and the fling, not the drag, is what made the platform's
  //            own scrolling feel like it crossed the whole site at once.
  // FLING    — share of the release velocity handed to the coast. The single
  //            biggest lever on "how far does one flick take me".
  // FRICTION — how fast that coast bleeds off, per second. Higher settles
  //            sooner. iOS's own is roughly 2; this is deliberately heavier.
  // Coast distance is about (release velocity × FLING) ÷ FRICTION. At these
  // numbers a hard flick — roughly 400px of finger in 120ms — tracks the
  // thumb for its 400 and coasts another 945, so about two and a half
  // screens, against the three the platform would have given it. (It was
  // 0.5 / 2.9, a 575px coast, then 0.6 / 2.6, 770px; both read as slow.) The
  // lighter friction is also what makes the glide feel expensive: the same
  // exponential ease-out, just drawn out longer, so the page settles rather
  // than stops.
  const DRAG = 1;
  const FLING = 0.68;
  const FRICTION = 2.4;
  const MAX_VELOCITY = 5400; // px/s ceiling
  // px/s at which the coast is called over. Not as low as it looks: at 60fps
  // this is still 0.75px per frame, and below roughly that the browser's own
  // rounding turns the tail of every glide into a visible 1px-at-a-time crawl
  // — which reads as the page stuttering to a halt rather than gliding to
  // one. Ending here drops about 15px of travel nobody can see and buys a
  // clean stop. (It was 20, i.e. a third of a pixel a frame, and that crawl
  // was the other half of the "laggy" feel.)
  const STOP_VELOCITY = 45;
  // How much of the newest sample a velocity estimate takes. High enough that
  // a quick flick at the end of a slow drag flings on the flick rather than
  // on the average of the whole gesture, low enough that one stuttery frame
  // can't throw the page.
  const VELOCITY_SMOOTHING = 0.34;
  // Finger px before the gesture commits to an axis. Under this we haven't
  // claimed anything, so a horizontal swipe can still reach the card deck.
  const AXIS_LOCK = 6;
  // -------------------------------------------------------------------------

  // Both have to hold: the ≤768px treatment is what this is pacing, and a
  // trackpad on a small window must not be handed touch physics.
  const phoneMq = window.matchMedia('(max-width: 768px) and (pointer: coarse)');

  // CSS smooth scrolling would animate every per-frame write we make, which
  // is a second easing stacked on ours. Restored on cleanup.
  const rootStyle = document.documentElement.style;
  const prevScrollBehavior = rootStyle.scrollBehavior;

  let current = window.scrollY;
  let velocity = 0; // px/s
  let limit = 0;
  let rafId = null;
  let lastTime = 0;
  let driving = false; // our writes vs. somebody else's scroll

  // Per-gesture state.
  let tracking = false; // a touch is down and we are watching it
  let claimed = false; // …and it turned out to be a vertical page scroll
  let startX = 0;
  let startY = 0;
  let innerScroller = null; // nearest scrollable ancestor of the touch, if any
  let lastY = 0;
  let lastMoveTime = 0; // event clock, for the velocity's dt
  // Wall clock, for "did the finger come to rest before it lifted". Kept
  // separate on purpose: Event.timeStamp and performance.now() share an
  // origin in every current engine but did not always, and subtracting one
  // from the other would then compare an epoch to a page uptime.
  let lastMoveAt = 0;

  const wash = createWashRule();
  let touching = false; // any finger down, whether or not we claimed it

  const refresh = () => {
    limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    wash.measure(limit);
  };
  refresh();

  // Same rule as the wheel hook: a touch that belongs to an inner scroll area
  // is that area's, not the page's. Split in two on purpose. The walk reads
  // scrollHeight and getComputedStyle all the way up the tree, and both flush
  // pending layout — so it runs at touchstart, while the page is still and a
  // flush costs nothing, rather than at the first moved pixel, when the
  // scroll-scrubbed sections have just dirtied style and layout for the frame
  // and the flush lands as a stall at the exact moment motion begins. That
  // stall was the hitch at the start of every scroll.
  const scrollableAncestor = (node) => {
    let el = node instanceof Element ? node : null;
    while (el && el !== document.body && el !== document.documentElement) {
      if (el.scrollHeight > el.clientHeight) {
        const oy = getComputedStyle(el).overflowY;
        if (oy === 'auto' || oy === 'scroll') return el;
      }
      el = el.parentElement;
    }
    return null;
  };

  // …and the direction test, which is only ever three cheap reads on the one
  // element the walk found, runs later once we know which way the finger went.
  const canConsume = (el, dy) => {
    if (!el) return false;
    const atTop = el.scrollTop <= 0;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    return (dy < 0 && !atTop) || (dy > 0 && !atBottom);
  };

  const write = (y) => {
    current = Math.max(0, Math.min(limit, y));
    window.scrollTo(0, current);
  };

  const tick = (now) => {
    // Asked on every frame of a coast and not only at the release, so the
    // hand-over always happens while the page is still moving.
    const rest = current
      + Math.sign(velocity) * (Math.max(0, Math.abs(velocity) - STOP_VELOCITY) / FRICTION);
    if (wash.carrying() || wash.take(current, velocity, rest)) {
      write(wash.step(now));
      velocity = 0;
      if (wash.carrying()) rafId = requestAnimationFrame(tick);
      else stopLoop();
      return;
    }

    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = now;

    // Frame-rate independent decay, then integrate what is left into
    // position — velocity easing to 0 *is* the glide to a stop.
    velocity *= Math.exp(-FRICTION * dt);
    const next = current + velocity * dt;

    // Stop dead at the document edges; there is no rubber band to return from.
    if (next <= 0 || next >= limit) {
      write(next);
      velocity = 0;
      driving = false;
      rafId = null;
      lastTime = 0;
      return;
    }

    write(next);

    // Slowing down inside the wash is not a stop; the next frame carries it out.
    if (Math.abs(velocity) < STOP_VELOCITY && !wash.inside(current)) {
      velocity = 0;
      driving = false;
      rafId = null;
      lastTime = 0;
      return;
    }
    rafId = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (rafId != null) return;
    lastTime = 0;
    driving = true;
    rafId = requestAnimationFrame(tick);
  };

  const stopLoop = () => {
    if (rafId != null) cancelAnimationFrame(rafId);
    rafId = null;
    lastTime = 0;
    driving = false;
    wash.cancel();
  };

  // The page at rest in the wash with no fling to steer: a slow release, a tap
  // that caught the coast, a sideways swipe, a reload.
  const settle = () => {
    if (touching || driving || !phoneMq.matches) return;
    if (document.body.style.overflow === 'hidden') return;
    current = window.scrollY;
    velocity = 0;
    if (wash.inside(current)) startLoop();
  };

  const onTouchStart = (e) => {
    touching = true;
    if (!phoneMq.matches) return;
    // Pinch-zoom and any other multi-touch belongs to the browser.
    if (e.touches.length !== 1) {
      if (claimed) driving = false; // the drag this interrupts was ours
      tracking = false;
      claimed = false;
      return;
    }
    // The nav menu locks the body while it is open; there is nothing for us
    // to scroll and claiming the gesture would only swallow it.
    if (document.body.style.overflow === 'hidden') return;

    stopLoop();
    refresh();
    // Whatever the coast was doing, the finger is the authority now.
    current = window.scrollY;
    velocity = 0;
    // No direction given: a tap that catches the page inside the wash sends it
    // on the way it was already going when it lifts.
    wash.aim(current);

    tracking = true;
    claimed = false;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    innerScroller = scrollableAncestor(e.target);
    lastY = startY;
    lastMoveTime = e.timeStamp;
    lastMoveAt = performance.now();
    // Note: touchstart is never preventDefault'd — that is what would break
    // taps, links and buttons.
  };

  const onTouchMove = (e) => {
    if (!tracking) return;
    if (e.touches.length !== 1) {
      tracking = false;
      claimed = false;
      driving = false;
      return;
    }

    const y = e.touches[0].clientY;

    if (!claimed) {
      const dx = Math.abs(e.touches[0].clientX - startX);
      const dy = Math.abs(y - startY);
      if (dx < AXIS_LOCK && dy < AXIS_LOCK) return; // not yet a direction
      // Horizontal intent — the card deck's swipe, not a page scroll.
      if (dx > dy) {
        tracking = false;
        return;
      }
      if (limit <= 0) {
        tracking = false;
        return;
      }
      // Sign convention below: finger up (y decreasing) scrolls down.
      if (canConsume(innerScroller, startY - y)) {
        tracking = false;
        return;
      }
      claimed = true;
      // Ours now, from here until the coast after it runs out. The flag has
      // to cover the whole gesture and not just the moment of each write:
      // `scroll` fires asynchronously, so a flag raised and lowered around
      // window.scrollTo is always back down by the time the event it caused
      // arrives, and onScroll would then read our own write as an outside
      // scroll and zero the velocity we had just built — which is a drag
      // that never flings.
      driving = true;
      // This gesture's own direction from its first pixel, not the last one's.
      wash.aim(current, Math.sign(startY - y));
      // Re-baseline past the axis-lock threshold but no further. Setting
      // lastY to the current y instead — which is the obvious thing, and what
      // this did — makes the delta below come out as exactly 0, so the frame
      // that commits the gesture moves the page not at all and the scroll
      // visibly starts one frame late. Backing the baseline off by the
      // threshold hands this frame everything the finger has travelled beyond
      // the lock, so motion starts on the first frame it is asked for without
      // the 6px of dead travel arriving as a jump.
      lastY = startY - Math.sign(startY - y) * AXIS_LOCK;
      lastMoveTime = e.timeStamp;
      lastMoveAt = performance.now();
    }

    e.preventDefault();

    const delta = (lastY - y) * DRAG;
    lastY = y;

    const dt = Math.max(0.008, (e.timeStamp - lastMoveTime) / 1000);
    lastMoveTime = e.timeStamp;
    lastMoveAt = performance.now();

    write(current + delta);
    wash.track(current);

    const sample = delta / dt;
    velocity = velocity * (1 - VELOCITY_SMOOTHING) + sample * VELOCITY_SMOOTHING;
  };

  const onTouchEnd = (e) => {
    touching = e.touches.length > 0;
    if (!tracking || !claimed) {
      tracking = false;
      claimed = false;
      innerScroller = null;
      settle();
      return;
    }
    // Past this point either a coast starts or the page is at rest; both
    // paths below clear `driving` or hand it to the loop.

    tracking = false;
    claimed = false;
    innerScroller = null;

    // A finger that came to rest before lifting means "stop here", not
    // "throw" — the stale velocity from earlier in the drag must not fire.
    if (performance.now() - lastMoveAt > 90) {
      velocity = 0;
      driving = false;
      settle();
      return;
    }

    velocity *= FLING;
    velocity = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, velocity));
    if (Math.abs(velocity) < STOP_VELOCITY) {
      velocity = 0;
      driving = false;
      settle();
      return;
    }
    wash.aim(current, Math.sign(velocity));
    startLoop();
  };

  // Anything that scrolled the page without us — an anchor, ScrollToTop on a
  // route change, the keyboard opening — re-baselines the animator, or the
  // next frame would drag the page back to where the coast thought it was.
  const onScroll = () => {
    if (driving) return;
    current = window.scrollY;
    velocity = 0;
    if (!touching) wash.track(current);
    wash.whenIdle(settle);
  };

  const applyMode = () => {
    if (phoneMq.matches) {
      rootStyle.scrollBehavior = 'auto';
    } else {
      stopLoop();
      tracking = false;
      claimed = false;
      rootStyle.scrollBehavior = prevScrollBehavior;
    }
  };
  applyMode();

  // Content height moves without a resize firing — images landing, the word line finishing its measure — so watch the body too.
  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refresh) : null;
  resizeObserver?.observe(document.body);

  const onResize = () => {
    refresh();
    applyMode();
    wash.whenIdle(settle);
  };

  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  if (phoneMq.addEventListener) phoneMq.addEventListener('change', applyMode);

  // A reload can restore the page mid-wash before this script is listening.
  wash.whenIdle(settle);
}

initSmoothScroll();
initTouchScrollDamping();
