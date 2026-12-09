/**
 * Page lifecycle for scripts under Astro's <ClientRouter />.
 *
 * Navigation swaps the page body in place instead of reloading, so a bundled
 * script runs once for the whole visit. Anything that binds to a page's DOM
 * therefore has to (re)start on every `astro:page-load` and tear down before
 * the next swap — the same mount/unmount pair a React effect had.
 *
 * `onPage(selector, init)` runs `init(root)` whenever the new page contains
 * `selector`, and calls whatever cleanup function `init` returns before the
 * page is swapped out.
 *
 * @param {string} selector
 * @param {(root: Element) => (void | (() => void))} init
 */
export function onPage(selector, init) {
  let cleanup = null;

  document.addEventListener('astro:page-load', () => {
    const root = document.querySelector(selector);
    if (!root) return;
    const result = init(root);
    cleanup = typeof result === 'function' ? result : null;
  });

  document.addEventListener('astro:before-swap', () => {
    if (cleanup) cleanup();
    cleanup = null;
  });
}

/** Runs several setup functions and returns one cleanup for all of them. */
export function combine(...cleanups) {
  return () => cleanups.forEach((fn) => typeof fn === 'function' && fn());
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
