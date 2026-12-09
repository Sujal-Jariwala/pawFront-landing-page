import { zoomFactor } from '../../core/zoom.js';

/* ── Who-main page stack (Figma node 2663:12094) ────────────────────────
   Three full-width layers with staggered top edges — teal (back), yellow
   (middle), white (front) — all flush with the card's bottom edge. Teal's
   spring chases scroll progress directly; yellow's spring chases teal's
   live (already-smoothed) position; white chases yellow — a 3-link chain,
   loosening slightly down the links, so a fast scroll stretches the chain
   out and it snaps back together as it settles. */
const STACK_REST_TOP = 0; // % — the stack rests flush with the card's top edge: teal caps the card, no white band above
const STACK_HEIGHT = 100; // % — the stack spans the full card, so stagger offsets are raw card percentages
const STACK_HIDDEN_TOP = 130; // % — pushed below the card, clipped by its overflow
// Entry progress is tied 1:1 to the section's natural scroll-into-view
// distance (rect.top going from one viewport down to 0) — so the stack
// finishes forming (all 3 colors staggered into place) at the exact scroll
// position where the section becomes sticky, instead of settling early and
// then continuing to scroll normally for a stretch before it locks in.

const stackLayerGeometry = (localTop) => {
  const restTop = STACK_REST_TOP + (localTop * STACK_HEIGHT) / 100;
  return {
    restTop,
    height: 100 - restTop, // bottom stays flush with the card's bottom (100%)
    hiddenTop: STACK_HIDDEN_TOP + (localTop * STACK_HEIGHT) / 100,
  };
};

const STACK_LAYERS = [
  { key: 'teal',   className: 'who-main__layer who-main__layer--teal',   ...stackLayerGeometry(0),    stiffness: 210, damping: 22 },
  { key: 'yellow', className: 'who-main__layer who-main__layer--yellow', ...stackLayerGeometry(2.79), stiffness: 150, damping: 19 },
  { key: 'white',  className: 'who-main__layer who-main__layer--white',  ...stackLayerGeometry(7.41), stiffness: 115, damping: 17 },
];

/**
 * Who-main page stack: teal → yellow → white spring chain, plus the
 * highlight sweep across "Pawfront" and "pet world" while the card is pinned.
 *
 * @param {HTMLElement} section  .who-main
 */
export function initWhoSheet(section) {

  const layers = Array.from(section.querySelectorAll('.who-main__layer'));
  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const springs = STACK_LAYERS.map(() => ({ value: 0, velocity: 0 }));
  let primed = false;
  let lastTime = 0;
  let active = false;
  let raf;

  // Compositor-only motion: each layer sits at its rest `top` (inline, set
  // at render) and the spring writes a px translate3d every frame instead
  // of animating `top` — transforms skip layout and paint entirely, so the
  // chain stays smooth even while the page itself is scrolling.
  // `cardHeight` must be the card's unscaled height: the offset it produces is
  // written straight back out as a px transform, which lives in the same
  // unscaled space. See zoomFactor().
  const applyLayer = (i, value, cardHeight) => {
    const el = layers[i];
    if (!el) return;
    const { hiddenTop, restTop } = STACK_LAYERS[i];
    const offset = ((hiddenTop - restTop) / 100) * cardHeight * (1 - value);
    el.style.transform = `translate3d(0, ${offset}px, 0)`;
  };

  // Every link's target ultimately bottoms out at the same scroll progress
  // (teal chases it directly; yellow chases teal; white chases yellow) —
  // so snapping every spring straight to `progress` is exactly the state
  // the chain would reach on its own if given enough time to settle.
  // Highlights sweep during the HOLD phase: the text rides up on the sheet
  // already visible; once the card is pinned, continued scroll fills
  // "Pawfront" (yellow) straight away and then "pet world" (teal), left to
  // right. Teal finishes at 0.8, leaving a short fully-colored pause before
  // the section releases so "pet world" registers as colored.
  const highlights = [
    { el: section.querySelector('.who-hl-accent'), start: 0.02, end: 0.38 },
    { el: section.querySelector('.who-hl-teal'),   start: 0.44, end: 0.8 },
  ];

  const applyHighlights = (hold) => {
    highlights.forEach((hl) => {
      if (!hl.el) return;
      const span = hl.end - hl.start;
      const t = span > 0 ? (hold - hl.start) / span : (hold >= hl.start ? 1 : 0);
      const clampedT = Math.max(0, Math.min(1, t));
      hl.el.style.backgroundSize = (clampedT * 100) + '% 100%';
      hl.el.classList.toggle('is-on', clampedT >= 0.5);
    });
  };

  // The card pins below the sticky navbar (`top` in CSS, cleared per
  // breakpoint) rather than flush at the viewport edge — otherwise the
  // navbar (z-index 100) paints over the card's top edge and clips its
  // rounded corners. Read it live so the hold math matches whatever the
  // active media query set.
  // Scaled, so it can be compared against rects: computed lengths are unscaled
  // but every value it is measured against here comes from a rect.
  const stickTop = () => (parseFloat(getComputedStyle(section).top) || 0) * zoomFactor();

  // 0 until the card pins below the navbar, then tracks how far the
  // wrapper's extra height has been scrolled through while pinned.
  const wrap = section.parentElement; // .who-main-wrap
  const currentHoldProgress = () => {
    const wrapRect = wrap.getBoundingClientRect();
    const top = stickTop();
    const pinnable = wrapRect.height - section.getBoundingClientRect().height;
    if (pinnable <= 0) return wrapRect.top <= top ? 1 : 0;
    return Math.max(0, Math.min(1, (top - wrapRect.top) / pinnable));
  };

  const settle = (progress) => {
    const cardHeight = section.offsetHeight;
    STACK_LAYERS.forEach((layer, i) => {
      springs[i].value = progress;
      springs[i].velocity = 0;
      applyLayer(i, progress, cardHeight);
    });
    applyHighlights(currentHoldProgress());
  };

  const currentProgress = () => {
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const top = stickTop();
    const span = Math.max(1, vh - top);
    return Math.max(0, Math.min(1, 1 - (rect.top - top) / span));
  };

  // Leaving view mid-chase (a fast scroll past the section, in either
  // direction) must not freeze the chain wherever it was — that leaves a
  // permanent gap between links since the rAF loop stops touching them.
  // Snap to the fully-settled state first so there's nothing left mid-lag.
  const observer = new IntersectionObserver(
    ([entry]) => {
      const wasActive = active;
      active = entry.isIntersecting;
      if (wasActive && !entry.isIntersecting) settle(currentProgress());
    },
    { rootMargin: '50% 0px 50% 0px' }
  );
  observer.observe(section);

  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    if (!active) return;

    // One layout read per frame; transform writes below never invalidate
    // layout, so this read is cheap (no forced reflow).
    const rect = section.getBoundingClientRect();
    const cardHeight = section.offsetHeight;
    const vh = window.innerHeight || 1;
    const top = stickTop();
    const span = Math.max(1, vh - top);
    const progress = Math.max(0, Math.min(1, 1 - (rect.top - top) / span));

    if (reducedMq.matches) {
      // no chain lag — every link snaps straight to scroll progress
      settle(progress);
      return;
    }

    const first = !primed;
    primed = true;
    const dt = first ? 0 : Math.min((now - lastTime) / 1000, 1 / 30);
    lastTime = now;

    let leaderValue = progress; // teal chases scroll; each next link chases the previous link's live value

    STACK_LAYERS.forEach((layer, i) => {
      const target = leaderValue;
      const state = springs[i];

      if (first) {
        state.value = target;
        state.velocity = 0;
      } else {
        const accel = (target - state.value) * layer.stiffness - state.velocity * layer.damping;
        state.velocity += accel * dt;
        state.value += state.velocity * dt;
      }

      applyLayer(i, state.value, cardHeight);
      leaderValue = state.value;
    });

    applyHighlights(currentHoldProgress());
  };

  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    observer.disconnect();
  };
}
