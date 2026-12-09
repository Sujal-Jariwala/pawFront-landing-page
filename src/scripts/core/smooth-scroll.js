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
 */
export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  // Coarse / touch pointers already have superior native momentum; leave them.
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return undefined;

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

  // Cache the scrollable range so the hot wheel path never reads layout.
  const refresh = () => {
    limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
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

    let unit = 1;
    if (e.deltaMode === 1) unit = LINE_TO_PX;
    else if (e.deltaMode === 2) unit = window.innerHeight;

    let delta = e.deltaY * unit;
    delta = Math.max(-MAX_STEP, Math.min(MAX_STEP, delta));

    // Already pinned against an edge and pushing further into it — nothing to
    // add, and building velocity there would only waste a frame or two.
    if ((current <= 0 && delta < 0) || (current >= limit && delta > 0)) return;

    // Shove velocity in the scroll direction and cap it.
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
  };

  // Content/height can change without a window resize (route change, images
  // finishing load), so watch the body too.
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

  // Another script taking over the scroll (the homepage's wheel → sheet
  // glide) asks the coast to stop dead, so the two never write at once.
  const halt = () => {
    if (rafId != null) cancelAnimationFrame(rafId);
    rafId = null;
    velocity = 0;
    driving = false;
    lastTime = 0;
    current = window.scrollY;
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', refresh);
  window.addEventListener('pawfront:halt-scroll', halt);

  return () => {
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', refresh);
    window.removeEventListener('pawfront:halt-scroll', halt);
    document.removeEventListener('astro:after-swap', onSwap);
    resizeObserver?.disconnect();
    if (rafId != null) cancelAnimationFrame(rafId);
    rootStyle.scrollBehavior = prevScrollBehavior;
  };
}
