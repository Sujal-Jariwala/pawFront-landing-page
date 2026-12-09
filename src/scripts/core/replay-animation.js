/**
 * Restarts a one-shot CSS animation class on an element. Stripping the class,
 * forcing a reflow, then putting it back is what makes it count as a fresh run.
 * Used for the phone-mockup "breath" whenever a mockup swaps screens.
 */
export function replayAnimation(el, className) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}
