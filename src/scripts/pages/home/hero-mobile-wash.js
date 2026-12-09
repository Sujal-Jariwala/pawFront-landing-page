/**
 * Hero, mobile: the wash into the section below.
 *
 * The frame is pinned for --hm-wash of scroll and this scrubs a paused
 * timeline over that stretch. The four teal discs grow until they own the
 * screen, their tints resolving into one brand teal, the mascot is engulfed,
 * and then that teal bleaches to the #f9f9fb the line below sits on — so the
 * handover is a colour change with no seam. Every keyframe at t=0 is the
 * hero's own rest state.
 *
 * Built lazily on the first scroll off the top: a paused timeline holds its
 * t=0 keyframe and the Web Animations API outranks CSS animations, so
 * building it at load would freeze the entry animations on their first frame.
 *
 * @param {HTMLElement} section  .hero-mobile
 */
export function initHeroMobileWash(section) {
  const frame = section.querySelector('.hero-mobile__frame');
  const discs = Array.from(section.querySelectorAll('.hero-mobile__disc'));
  const mascot = section.querySelector('.hero-mobile__mascot-img');
  const spark = section.querySelector('.hero-mobile__spark');
  if (!frame || discs.length < 4) return undefined;

  const TEAL = '#1ea7a5';
  const HANDOFF = '#f9f9fb';
  const EASE_GROW = 'cubic-bezier(0.45, 0, 0.75, 0.55)';
  const EASE_SOFT = 'cubic-bezier(0.33, 1, 0.68, 1)';
  const EASE_SWALLOW = 'cubic-bezier(0.55, 0, 0.9, 0.35)';
  const EASE_BLEACH = 'cubic-bezier(0.4, 0, 0.2, 1)';

  // Read through the same query the stylesheet swaps on, so the two can
  // never disagree about which hero is on screen. Nothing under 768px
  // enters the tablet-landscape zoom band, so no zoomFactor() correction.
  const mobileMq = window.matchMedia('(max-width: 768px)');
  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  let anims = null;
  let total = 0; // the built timeline's length, ms — taken from the tracks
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
    let end = 0;
    const play = (node, frames, opts) => {
      const a = node.animate(frames, { fill: 'both', ...opts });
      a.pause();
      a.currentTime = 0;
      // Read back rather than tracked by hand, so retiming a track below
      // can't leave the scrub mapping stale.
      end = Math.max(end, a.effect.getComputedTiming().endTime || 0);
      built.push(a);
    };

    discs.forEach((d) => {
      play(d, [{ transform: 'scale(1)' }, { transform: `scale(${grown})` }],
        { duration: 900, easing: EASE_GROW });
    });

    // The two lighter rings converge on the brand teal, so what ends up
    // covering the frame is one flat colour and not a bullseye.
    play(discs[2], [{ backgroundColor: '#23adab' }, { backgroundColor: TEAL }],
      { duration: 520, delay: 180, easing: EASE_SOFT });
    play(discs[3], [{ backgroundColor: '#5cc0be' }, { backgroundColor: TEAL }],
      { duration: 520, delay: 180, easing: EASE_SOFT });

    if (mascot) play(mascot, [{ opacity: 1 }, { opacity: 0 }], { duration: 360, easing: EASE_SWALLOW });
    if (spark) play(spark, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: EASE_SWALLOW });

    // fill: 'forwards' matters. With the default 'both' this backfills the
    // brand teal from t=0 and there is no convergence above left to see.
    discs.forEach((d) => {
      play(d, [{ backgroundColor: TEAL }, { backgroundColor: HANDOFF }],
        { duration: 520, delay: 900, fill: 'forwards', easing: EASE_BLEACH });
    });

    // The frame is exactly one svh, but iOS' toolbar collapses as you
    // scroll and the visible viewport grows past it. Carrying the same two
    // colours on the section keeps the strip that opens up underneath the
    // pinned frame from flashing white.
    play(section, [{ backgroundColor: '#ffffff' }, { backgroundColor: TEAL }],
      { duration: 260, easing: EASE_GROW });
    play(section, [{ backgroundColor: TEAL }, { backgroundColor: HANDOFF }],
      { duration: 520, delay: 900, fill: 'forwards', easing: EASE_BLEACH });

    total = end;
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
    total = 0;
    section.style.visibility = '';
    section.style.backgroundColor = '';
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
      const t = p * total;
      anims.forEach((a) => { a.currentTime = t; });
    }

    // Once the wash is done the frame is a flat sheet of the handoff grey
    // and so is the section under it, so dropping the whole thing out is
    // invisible — and it has to be the whole section, not just the frame:
    // the section overlaps the line below by a full viewport and its own
    // bleached background would otherwise paint over the sweep.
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

  return () => {
    if (raf) cancelAnimationFrame(raf);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', relayout);
    if (mobileMq.removeEventListener) mobileMq.removeEventListener('change', relayout);
    if (reducedMq.removeEventListener) reducedMq.removeEventListener('change', relayout);
    teardown();
  };
}
