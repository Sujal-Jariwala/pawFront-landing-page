/**
 * Hero, mobile: the wash into the section below.
 *
 * The frame is pinned for --hm-wash of scroll and this scrubs a paused
 * timeline over that stretch. The four teal discs grow until they own the
 * screen, the lighter ones fading into the brand teal, the pets sink and fade,
 * and then the whole frame fades out over the line's stage, which by then is
 * already pinned underneath it with the line gliding in (--hm-overlap) — so
 * the teal dissolves straight into the next section with no empty beat
 * between them. Every keyframe at t=0 is the hero's own rest state.
 *
 * Built lazily on the first scroll off the top: a paused timeline holds its
 * t=0 keyframe and the Web Animations API outranks CSS animations, so
 * building it at load would freeze the entry animations on their first frame.
 *
 * @param {HTMLElement} section  .hero-mobile
 */
function initHeroMobileWash(section) {
  const frame = section.querySelector('.hero-mobile__frame');
  const discs = Array.from(section.querySelectorAll('.hero-mobile__disc'));
  const mascot = section.querySelector('.hero-mobile__mascot');
  if (!frame || discs.length < 4) return;

  // Track times are thousandths of the wash. The same tracks, at the same
  // points, are in the scroll-driven block in HomePage.css: keep them in step.
  const TOTAL = 1000;
  const EASE_GROW = 'cubic-bezier(0.36, 0.02, 0.78, 0.62)'; // progress ^ 1.7

  // Read through the same query the stylesheet swaps on, so the two can
  // never disagree about which hero is on screen.
  const mobileMq = window.matchMedia('(max-width: 768px)');
  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  let anims = null;
  let washPx = 0;
  let painted = -1;
  let hidden = false;
  let raf = 0;

  // The scale at which the smallest disc — the one painted on top — still
  // reaches every corner of the frame. Solved as ellipse containment
  // rather than taken as a constant: these are not perfect circles, and
  // the frame's aspect ratio is the phone's, not the mock's.
  const coverScale = () => {
    const f = frame.getBoundingClientRect();
    const corners = [[f.left, f.top], [f.right, f.top], [f.left, f.bottom], [f.right, f.bottom]];
    let need = 1;
    discs.forEach((d) => {
      const r = d.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      corners.forEach(([px, py]) => {
        need = Math.max(need, Math.hypot((2 * (px - cx)) / r.width, (2 * (py - cy)) / r.height));
      });
    });
    return need * 1.02;
  };

  const build = () => {
    const grown = coverScale();
    const built = [];
    const play = (node, frames, opts) => {
      const a = node.animate(frames, { fill: 'both', ...opts });
      a.pause();
      a.currentTime = 0;
      built.push(a);
    };

    discs.forEach((d) => {
      play(d, [{ transform: 'scale(1)' }, { transform: `scale(${grown})` }],
        { duration: 620, easing: EASE_GROW });
    });

    // The two lighter rings fade into the brand teal behind them, so what ends
    // up covering the frame is one flat colour and not a bullseye.
    discs.slice(2).forEach((d) => {
      play(d, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 100 });
    });

    if (mascot) {
      play(mascot, [{ opacity: 1 }, { opacity: 0 }], { duration: 220, delay: 20 });
      play(mascot, [{ transform: 'none' }, { transform: 'translateY(24px)' }], { duration: 300 });
    }

    // The frame fades out, and what shows through is the line's stage, pinned
    // underneath with the line already moving. The copy is under the discs by
    // now, so the fade only ever reveals the next section.
    play(frame, [{ opacity: 1 }, { opacity: 0 }],
      { duration: 320, delay: 500, fill: 'forwards' });

    // The part of the frame that covers the strip iOS' collapsing toolbar
    // opens underneath it: see the box-shadow in HomePage.css.
    play(frame, [{ boxShadow: '0 200px 0 0 #ffffff' }, { boxShadow: '0 200px 0 0 #1ea7a5' }],
      { duration: 220 });

    anims = built;
  };

  // Inline state written by this path outranks any breakpoint rule, so
  // crossing back up to the desktop hero has to wipe all of it — left
  // behind, the section stays frozen mid-wash and invisible.
  const teardown = () => {
    if (anims) {
      anims.forEach((a) => { try { a.cancel(); } catch { /* already gone */ } });
      anims = null;
    }
    frame.classList.remove('is-washing');
    section.style.visibility = '';
    hidden = false;
    painted = -1;
  };

  const measure = () => {
    washPx = Math.max(0, section.offsetHeight - frame.offsetHeight);
  };

  const paint = () => {
    raf = 0;
    if (!mobileMq.matches || reducedMq.matches) return;

    // How far into the pin we are, which is what the wash is a function of
    // — and it stays right wherever the section itself happens to start.
    const top = section.getBoundingClientRect().top;
    const p = washPx > 0 ? Math.min(1, Math.max(0, -top / washPx)) : (top < 0 ? 1 : 0);

    if (p > 0 && !anims) build();
    // Lifts the artwork over the copy so the growing teal swallows the text
    // instead of sliding under it, and drops it back the moment the wash
    // rewinds — at rest the discs belong behind the button, not over it.
    frame.classList.toggle('is-washing', p > 0);
    if (anims && p !== painted) {
      painted = p;
      const t = p * TOTAL;
      anims.forEach((a) => { a.currentTime = t; });
    }

    // Once the wash is done the frame is fully transparent, so dropping the whole thing out is invisible — and
    // it takes the section, not just the frame, out of hit-testing over the
    // line it overlaps.
    const hide = p >= 1;
    if (hide !== hidden) {
      hidden = hide;
      section.style.visibility = hide ? 'hidden' : '';
    }
  };

  const schedule = () => { if (!raf) raf = requestAnimationFrame(paint); };

  const relayout = () => {
    // The cover scale is measured off the frame, so a resize invalidates
    // the timeline as well as the runway. Rebuilt on the next scroll.
    teardown();
    measure();
    schedule();
  };

  measure();
  schedule();

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', relayout);
  if (mobileMq.addEventListener) mobileMq.addEventListener('change', relayout);
  if (reducedMq.addEventListener) reducedMq.addEventListener('change', relayout);

}

/* Where the browser has scroll-driven animations the wash is pure CSS (see
   "the wash, scrubbed by the scroll itself" in HomePage.css). This is the
   fallback for browsers without them: the same timeline, scrubbed from JS.
   Loaded by ./ScrollFallback.js, and only in those browsers. */
document.querySelectorAll('[data-hero-mobile]').forEach((el) => initHeroMobileWash(el));
