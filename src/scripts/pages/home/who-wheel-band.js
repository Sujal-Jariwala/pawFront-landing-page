import { zoomFactor } from '../../core/zoom.js';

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
export function initWhoWheelBand(header) {
  const items = Array.from(header.querySelectorAll('ul li'));
  if (!items.length) return undefined;

  let raf;
  let active = true;

  const place = () => {
    // rect.top is in the zoom-scaled space; background-position is a plain
    // length and so lives unscaled. See zoomFactor().
    const zoom = zoomFactor();
    const tops = items.map((li) => li.getBoundingClientRect().top);
    items.forEach((li, i) => {
      li.style.backgroundPositionY = `${-tops[i] / zoom}px`;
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
  return () => {
    cancelAnimationFrame(raf);
    observer.disconnect();
  };
}
