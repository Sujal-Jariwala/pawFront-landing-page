import { createBreakpointSwap } from '../../lib/breakpoint-swap.js';
import { PHONE_PAN_TUNE, initPinnedPan } from '../../lib/pinned-pan.js';
import { scrollDriven } from '../../lib/scroll-driven.js';

/**
 * Roles, desktop: the header and card row pin for an extended scroll while
 * each card rises into its arc position on its own staggered, eased,
 * lag-smoothed window (left card first). Each card's resting height on the
 * arc is its data-arc-offset. Also scales the arc down to fit short windows.
 *
 * @param {HTMLElement} track  .roles__track
 */
function initRolesArc(track) {
  const cards = Array.from(track.querySelectorAll('.roles__card'));
  const designOffsets = cards.map((el) => Number(el.dataset.arcOffset) || 0);
  // The arcOffsets are the 1440 board's, where the arc reserves 120px above
  // the cards for them to rise into. Narrower breakpoints shrink that room
  // (107px at ≤1400, 88px at ≤1100), so the rise shrinks in proportion —
  // at full size the outer cards climbed into the heading.
  const DESIGN_ARC_PAD = 120;
  let offsets = designOffsets;

  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const STAGGER = 0.15;
  const n = cards.length;
  const span = 1 - STAGGER * (n - 1);
  // Track the eased scroll closely. The page-wide smooth scroll
  // (useSmoothScroll) already supplies the glide, so heavy inertia here just
  // stacks a second, longer lag and makes this pinned section feel heavier
  // than the rest of the page. Kept slightly below 1 so touch/keyboard
  // scrolls (which bypass the page-wide glide) still ease rather than step.
  const LEAD_IN = 0.5; // screens of scroll before the pin that already count
  const SMOOTHING = 0.3; // lower = more lag/inertia, higher = snappier and closer to raw scroll

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  /* This reveal is the arc's: each card rises to its own arcOffset, which is
     the shape it is revealing. Below 768px there is no arc — the row becomes
     a two-column grid — so the loop had nothing to say there and the grid
     had to fight it off with `transform: none !important`. That `!important`
     then made the cards the one block on the phone page that could not be
     animated at all. Gating the loop instead frees the grid to carry its own
     reveal (see the data-motion on .roles__card), and takes a per-frame
     six-element write off the phone while it is at it.

     matchMedia, not innerWidth: it is the same query the stylesheet swaps
     on, so the two can never disagree about which layout is on screen. */
  const arcMq = window.matchMedia('(min-width: 769px)');

  let smoothedProgress = 0;
  let raf;
  let cleared = false;

  // Inline styles outrank any breakpoint rule, so crossing down to the grid
  // has to wipe what this wrote — left behind, every card sits frozen at the
  // opacity and offset of whatever scroll position the crossing happened at.
  const clearInline = () => {
    cards.forEach((el) => {
      if (!el) return;
      el.style.transform = '';
      el.style.opacity = '';
    });
  };

  const update = () => {
    if (!arcMq.matches) {
      if (!cleared) { clearInline(); cleared = true; }
      return;
    }
    cleared = false;

    const vh = window.innerHeight;
    const rect = track.getBoundingClientRect();
    // The rise starts while the section is still scrolling in (LEAD_IN of a
    // screen before it pins), not at the pin: starting at the pin left a
    // full screen of empty stage under "For every Profession" before the
    // first card showed, and the reveal dragged.
    const lead = vh * LEAD_IN;
    const dedicated = rect.height - vh + lead;
    let rawProgress = dedicated > 0 ? (lead - rect.top) / dedicated : (rect.top <= 0 ? 1 : 0);
    rawProgress = Math.max(0, Math.min(1, rawProgress));

    if (reducedMq.matches) {
      smoothedProgress = rawProgress;
    } else {
      // Trail smoothly behind the raw scroll position instead of tracking
      // it 1:1 — removes the jerky/instant feel on fast scrolls.
      smoothedProgress += (rawProgress - smoothedProgress) * SMOOTHING;
      if (Math.abs(rawProgress - smoothedProgress) < 0.0005) smoothedProgress = rawProgress;
    }
    const progress = smoothedProgress;
    const risePx = vh * 0.35; // how far below its rest position each card starts from

    cards.forEach((el, i) => {
      const rawLocal = (progress - i * STAGGER) / span;
      const local = Math.max(0, Math.min(1, rawLocal));
      const eased = easeOutCubic(local);
      el.style.transform = `translateY(${-offsets[i] + (1 - eased) * risePx}px)`;
      // Hidden entirely until this card's own turn begins; pops fully
      // opaque the instant its turn starts and begins sliding — no fade.
      el.style.opacity = rawLocal > 0 ? 1 : 0;
    });
  };

  /* Fit the arc to the stage. The stage is one screen tall, but the header,
     the arc's lead-in and the cards are a fixed composition (~1030px at
     1440 once the nav is cleared), so on a laptop-height window the middle
     cards ran off the bottom. Measure what is left below the header and
     scale the arc down to it — never up — from its top edge. Layout values
     (offsetTop/offsetHeight/clientHeight), so neither this scale nor the
     per-frame card transforms feed back into the measurement. */
  const stage = track.querySelector('.roles');
  const arc = track.querySelector('.roles__arc');
  const fit = () => {
    if (!stage || !arc) return;
    const pad = parseFloat(getComputedStyle(arc).paddingTop) || DESIGN_ARC_PAD;
    const k = Math.min(1, pad / DESIGN_ARC_PAD);
    offsets = designOffsets.map((o) => o * k);
    if (!arcMq.matches) { stage.style.removeProperty('--roles-fit'); return; }
    const padBottom = parseFloat(getComputedStyle(stage).paddingBottom) || 0;
    const room = stage.clientHeight - padBottom - arc.offsetTop;
    const scale = Math.min(1, Math.max(0.4, room / arc.offsetHeight));
    stage.style.setProperty('--roles-fit', scale.toFixed(4));
  };
  fit();
  const fitObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
  if (fitObserver && stage) {
    fitObserver.observe(stage);
    const header = track.querySelector('.roles__header');
    if (header) fitObserver.observe(header);
  }
  window.addEventListener('resize', fit);

  // Where the browser has scroll-driven animations the rise is CSS ("The
  // arc, scrubbed by the scroll itself" in HomePage.css); only the fit above
  // is left to do here.
  if (scrollDriven) {
    return () => {
      if (fitObserver) fitObserver.disconnect();
      window.removeEventListener('resize', fit);
      if (stage) stage.style.removeProperty('--roles-fit');
    };
  }

  const loop = () => {
    update();
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    clearInline();
    if (fitObserver) fitObserver.disconnect();
    window.removeEventListener('resize', fit);
    if (stage) stage.style.removeProperty('--roles-fit');
  };

}

/* Desktop raises each card into its arc on its own staggered scroll window
   (CSS where the browser can scrub it, else the loop above, lag-smoothed) and
   fits the arc to short screens; phones pan a pinned row (lib/pinned-pan.js).
   The card order differs per breakpoint, so both variants are templates. */
document.querySelectorAll('[data-roles]').forEach((section) => {
  const swap = createBreakpointSwap(section);
  let variant = null;
  const arm = () => {
    variant?.();
    variant = swap.isDesktop()
      ? initRolesArc(section)
      : initPinnedPan({
          track: section,
          sel: {
            stage: '.roles',
            row: '.roles__arc',
            card: '.roles__card',
            inClass: 'roles--in',
            travelVar: '--r-travel',
            rateVar: '--r-rate',
            availVar: '--r-avail',
          },
          tune: PHONE_PAN_TUNE,
        });
  };
  arm();
  swap.onChange(arm);
});
