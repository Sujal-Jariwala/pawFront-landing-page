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
 */
export function initTouchScrollDamping() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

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

  const refresh = () => {
    limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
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

    if (Math.abs(velocity) < STOP_VELOCITY) {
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
  };

  const onTouchStart = (e) => {
    if (!phoneMq.matches) return;
    // Pinch-zoom and any other multi-touch belongs to the browser.
    if (e.touches.length !== 1) {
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

    const sample = delta / dt;
    velocity = velocity * (1 - VELOCITY_SMOOTHING) + sample * VELOCITY_SMOOTHING;
  };

  const onTouchEnd = () => {
    if (!tracking || !claimed) {
      tracking = false;
      claimed = false;
      innerScroller = null;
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
      return;
    }

    velocity *= FLING;
    velocity = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, velocity));
    if (Math.abs(velocity) < STOP_VELOCITY) {
      velocity = 0;
      driving = false;
      return;
    }
    startLoop();
  };

  // Anything that scrolled the page without us — an anchor, ScrollToTop on a
  // route change, the keyboard opening — re-baselines the animator, or the
  // next frame would drag the page back to where the coast thought it was.
  const onScroll = () => {
    if (driving) return;
    current = window.scrollY;
    velocity = 0;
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

  // Content height moves without a resize firing — route changes, images
  // landing, the word line finishing its measure — so watch the body too.
  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refresh) : null;
  resizeObserver?.observe(document.body);
  // Client-side navigation replaces <body>, so watch the new one.
  const onSwap = () => {
    resizeObserver?.disconnect();
    resizeObserver?.observe(document.body);
    refresh();
  };
  document.addEventListener('astro:after-swap', onSwap);

  const onResize = () => {
    refresh();
    applyMode();
  };

  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  if (phoneMq.addEventListener) phoneMq.addEventListener('change', applyMode);

  return () => {
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('touchcancel', onTouchEnd);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    if (phoneMq.removeEventListener) phoneMq.removeEventListener('change', applyMode);
    document.removeEventListener('astro:after-swap', onSwap);
    resizeObserver?.disconnect();
    stopLoop();
    rootStyle.scrollBehavior = prevScrollBehavior;
  };
}
