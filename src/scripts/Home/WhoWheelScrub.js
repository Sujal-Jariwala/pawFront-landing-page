/* The word wheel's highlight band and fade, for browsers without CSS
   scroll-driven animations (loaded by ./ScrollFallback.js only there).
   Elsewhere both are CSS: "Word wheel and sheet, scrubbed by the scroll
   itself" in HomePage.css. They are driven from each word's live distance
   from the top of the screen (iOS has no background-attachment: fixed) and
   the sheet's progress below it. */

/**
 * The red highlight band is a gradient painted on each word and clipped to the
 * glyphs. Its stops are viewport offsets, so the gradient box must sit at the
 * top of the screen wherever the word is — `background-attachment: fixed`'s
 * job, which iOS Safari does not do. Slide the box up by each word's distance
 * from the top of the screen instead. Reads happen before writes, so the loop
 * costs one layout flush per frame.
 *
 * @param {HTMLElement} header  .who-header
 */
function initWhoWheelBand(header) {
  const items = Array.from(header.querySelectorAll('ul li'));
  if (!items.length) return;

  let raf;
  let active = true;

  const place = () => {
    const tops = items.map((li) => li.getBoundingClientRect().top);
    items.forEach((li, i) => {
      li.style.backgroundPositionY = `${-tops[i]}px`;
    });
  };

  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (active) place();
  };

  // The header is several viewports tall, so this mostly just stops the loop
  // once the section is well behind us.
  const observer = new IntersectionObserver(
    ([entry]) => {
      active = entry.isIntersecting;
      if (active) place();
    },
    { rootMargin: '20% 0px 20% 0px' }
  );
  observer.observe(header);

  place();
  raf = requestAnimationFrame(loop);
}

/**
 * The word wheel stays pinned behind the sheet for the whole hold, so the
 * strip above the sheet kept showing the last wheel word through the floating
 * nav. Fade the wheel out over the last stretch of the sheet's rise (and the
 * scroll cue as soon as it starts). Run off the scroll event so it holds in a
 * background tab too.
 *
 * @param {HTMLElement} header  .who-header
 * @param {HTMLElement} sheet   .who-main
 * @param {HTMLElement|null} cue  the wheel's scroll cue
 */
function initWhoWheelFade(header, sheet, cue) {
  if (!header || !sheet) return;

  const FADE_FROM = 0.7; // sheet rise progress where the fade starts
  // The cue goes as soon as the sheet starts to rise: it sits at the bottom
  // of the screen, exactly where the sheet comes in, and would otherwise
  // ride up on the sheet's top edge.
  const CUE_GONE_AT = 0.12;
  let shown = -1;
  let cueShown = -1;

  const update = () => {
    const rect = sheet.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(sheet).top) || 0;
    const span = Math.max(1, (window.innerHeight || 1) - top);
    const progress = Math.max(0, Math.min(1, 1 - (rect.top - top) / span));
    const opacity = Math.max(0, Math.min(1, (1 - progress) / (1 - FADE_FROM)));
    const rounded = Math.round(opacity * 100) / 100;
    if (rounded !== shown) {
      shown = rounded;
      header.style.opacity = rounded === 1 ? '' : String(rounded);
    }
    if (cue) {
      const cueOpacity = Math.round(Math.max(0, 1 - progress / CUE_GONE_AT) * 100) / 100;
      if (cueOpacity !== cueShown) {
        cueShown = cueOpacity;
        cue.style.opacity = cueOpacity === 1 ? '' : String(cueOpacity);
      }
    }
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

document.querySelectorAll('[data-who-wheel]').forEach((header) => {
  initWhoWheelBand(header);
  initWhoWheelFade(header, document.querySelector('[data-who-sheet]'), document.querySelector('[data-who-wheel-cue]'));
});
