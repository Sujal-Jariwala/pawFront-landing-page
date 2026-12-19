import { scrollDriven } from '../../lib/scroll-driven.js';

/**
 * Partners (final section): scroll-linked entry *and* exit. Each element owns
 * its animation window based on where it sits in the viewport, so it rises in
 * from below and lifts back out through the top — scrub back up and the whole
 * thing plays in reverse. Values are lerped toward their targets so a flick
 * glides, and each photograph drifts on a slower ramp than its card for a
 * shallow parallax (desktop only).
 *
 * @param {HTMLElement} section  .psec
 */
function initPartnersScrub(section) {
  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMq.matches) return;

  const cards = Array.from(section.querySelectorAll('.psec__card'));
  const items = [
    { el: section.querySelector('.psec__heading'), rank: 0, rise: 56, blur: 8 },
    // Cards deliberately carry no blur: they are ~500px tall and blurring
    // four of them every frame is a repaint the compositor cannot absorb.
    // Transform + opacity alone stay fully GPU-composited.
    ...cards.map((el, i) => ({
      el,
      rank: 1 + i,
      rise: 78,
      blur: 0,
      photo: el.querySelector('.psec__photo'),
    })),
    { el: section.querySelector('.psec__cta-row'), rank: 5, rise: 46, blur: 6 },
  ].filter((item) => item.el);

  if (!items.length) return;

  // Hide before first paint so nothing flashes in at full opacity.
  items.forEach(({ el }) => {
    el.style.opacity = '0';
    el.style.willChange = 'transform, opacity, filter';
  });

  // Tracks the eased scroll closely so this section glides with the page
  // rather than adding a second, heavier lag on top of the page-wide smooth
  // scroll. Matched to the Roles track.
  const SMOOTHING = 0.3;   // lower = more inertia; matched to the Roles track
  const STAGGER   = 0.055;  // fraction of the entry ramp each rank waits
  // Parallax on each card's photograph. .psec__photo is scaled to 1.1, so
  // it has ~5% of its height spare beyond each edge of the card that clips
  // it; keeping the drift inside that headroom is what stops a strip of
  // bare card showing at the top or bottom mid-scrub. Raise the CSS scale
  // before raising either of these.
  const PHOTO_SCALE = 1.1;
  const PHOTO_IN    = 20;   // px the photo trails the card by on entry
  const PHOTO_OUT   = 12;   // px it leads the card by on exit

  /* The photo parallax is desktop-only. Its 1.1 scale buys the drift its
     headroom, but on a ~342x268 phone card that 10% enlarges the subject
     enough to lift heads into the copy; Figma 3519:255 renders the photo at
     its natural cover size instead. So on phones the drift is skipped and
     .psec__photo's `transform: none` is left to apply.
     matchMedia, not innerWidth — and the inline transform MUST be cleared
     when crossing the breakpoint, because an inline style outranks the
     media-query rule and would otherwise strand the card at scale 1.1. */
  const phoneMq = window.matchMedia('(max-width: 768px)');
  const clearPhotoTransforms = () => {
    items.forEach(({ photo }) => { if (photo) photo.style.transform = ''; });
  };
  phoneMq.addEventListener('change', clearPhotoTransforms);
  if (phoneMq.matches) clearPhotoTransforms();
  // Phones and tablets: a shorter entry ramp. At 0.62 of a screen, the heading
  // and each card were still mostly transparent while a big part of them
  // was already on screen, which read as a blank stretch after the roles
  // row let go. Desktop keeps its longer ramp.
  const compactMq = window.matchMedia('(max-width: 1024px)');
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

  const smoothed = items.map(() => ({ enter: 0, exit: 0 }));
  let raf;
  let running = false;

  const update = () => {
    const vh = window.innerHeight;
    const ramp = compactMq.matches ? 0.38 : 0.62;

    items.forEach((item, i) => {
      const rect = item.el.getBoundingClientRect();

      // Entry is driven by the element's TOP edge, not its centre. These
      // cards are ~500px tall, and a centre-based trigger left the top half
      // of a card sitting on screen at opacity 0 — which reads as missing
      // content rather than as an effect. Off the top edge, a card starts
      // arriving the moment it appears from below.
      // Rank shifts each element's window later so the group cascades
      // instead of moving as one slab.
      const rawEnter = clamp01(
        ((vh - rect.top) / (vh * ramp)) - item.rank * STAGGER
      );
      // Exit is driven by the BOTTOM edge for the mirror-image reason: it
      // only begins once the last of the element is clearing the top of the
      // screen, so nothing fades while it is still being read.
      const rawExit = clamp01((vh * 0.15 - rect.bottom) / (vh * 0.30));

      const s = smoothed[i];
      s.enter += (rawEnter - s.enter) * SMOOTHING;
      s.exit  += (rawExit  - s.exit)  * SMOOTHING;
      if (Math.abs(rawEnter - s.enter) < 0.0005) s.enter = rawEnter;
      if (Math.abs(rawExit  - s.exit)  < 0.0005) s.exit  = rawExit;

      const inT  = easeOutExpo(s.enter);
      const outT = s.exit;
      const vis  = inT * (1 - outT);

      // Rises from below on entry, keeps lifting as it leaves through the top.
      const y     = (1 - inT) * item.rise - outT * 56;
      const scale = 0.972 + 0.028 * inT - 0.018 * outT;
      const blur  = (1 - vis) * item.blur;

      item.el.style.opacity = vis.toFixed(3);
      item.el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      item.el.style.filter = blur < 0.05 ? 'none' : `blur(${blur.toFixed(2)}px)`;

      // Secondary parallax on the photograph. style.transform replaces the
      // declaration whole, so it has to restate the scale the CSS sets —
      // without it the photo snaps to 1x here and exposes the card edges.
      if (item.photo && !phoneMq.matches) {
        const drift = (1 - inT) * PHOTO_IN - outT * PHOTO_OUT;
        item.photo.style.transform =
          `translate3d(0, ${drift.toFixed(2)}px, 0) scale(${PHOTO_SCALE})`;
      }
    });
  };

  const loop = () => {
    update();
    raf = requestAnimationFrame(loop);
  };

  // Only burn frames while the section is anywhere near the viewport.
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    },
    { rootMargin: '100% 0px 100% 0px' }
  );
  observer.observe(section);

  update();

}

/* Where the browser has scroll-driven animations the entry and exit are CSS
   ("Entry and exit, scrubbed by the scroll itself" in HomePage.css). This is
   the fallback for browsers without them, lerped for glide. */
if (!scrollDriven) {
  document.querySelectorAll('[data-partners]').forEach((el) => initPartnersScrub(el));
}
