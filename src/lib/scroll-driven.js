/**
 * True where the browser runs CSS scroll-driven animations
 * (`animation-timeline: view()`): Chrome/Edge 115+, Safari 26+, Firefox 159+.
 *
 * There the homepage's scroll-linked motion is pure CSS, run by the browser
 * off the main thread, so a pinned frame and the motion inside it move in
 * the same frame. The scripts behind each section check this and stand down,
 * and only run as the fallback for older browsers (Safari 15–18 above all).
 * The stylesheet gates the same rules on the same test, with
 * `@supports (animation-timeline: view())`, so the two can never both drive
 * an element or both leave it alone.
 */
export const scrollDriven =
  typeof CSS !== 'undefined' &&
  typeof CSS.supports === 'function' &&
  CSS.supports('animation-timeline', 'view()');
