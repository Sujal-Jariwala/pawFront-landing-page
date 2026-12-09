/**
 * Scroll reveals, shared by every page. Each entrance plays once per page
 * load: an element animates in the first time it reaches the screen and then
 * stays put. Reloading the page is what plays them again.
 *
 * The motion itself is pure CSS (styles/motion.css and the page sheets); JS
 * only reports when an element first crosses the viewport, which CSS cannot
 * know on the browsers this site supports (scroll-driven animations are too
 * new for the Safari 15 floor).
 *
 * Both drivers keep watching their root: nodes inserted later — a breakpoint
 * variant stamped from its <template>, a dialog screen — are picked up
 * automatically.
 *
 * threshold stays 0 by default: a ratio threshold can never be met by an
 * element taller than the viewport. Entry timing is controlled by rootMargin.
 */

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Collects `selector` matches in `node` (itself included) for a MutationObserver add. */
const matchesIn = (node, selector) => {
  if (node.nodeType !== 1) return [];
  const found = Array.from(node.querySelectorAll(selector));
  if (node.matches(selector)) found.unshift(node);
  return found;
};

/**
 * Runs `onEnter(el)` once for every `selector` match under `root` — now and
 * for nodes added later — the first time it enters the viewport. With reduced
 * motion it runs straight away (the CSS drops the motion), so nothing is left
 * waiting at opacity 0.
 */
function onFirstEntry(root, selector, observerOptions, onEnter, onFirstSeen) {
  const observer = reducedMotion()
    ? null
    : new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          onEnter(entry.target);
        });
      }, observerOptions);

  const add = (el) => {
    onFirstSeen?.(el);
    if (observer) observer.observe(el);
    else onEnter(el);
  };
  root.querySelectorAll(selector).forEach(add);

  const mutations = new MutationObserver((records) => {
    records.forEach((record) => record.addedNodes.forEach((node) => matchesIn(node, selector).forEach(add)));
  });
  mutations.observe(root, { childList: true, subtree: true });

  return () => {
    observer?.disconnect();
    mutations.disconnect();
  };
}

/**
 * `data-motion="up|down|left|right|scale|fade|pop|mask|tilt|sweep"` reveals:
 * sets `data-motion-in` as each element first reaches the screen. Siblings
 * inside a `[data-motion-group]` get their delays auto-staggered.
 *
 * @param {ParentNode} [root=document]
 * @returns {() => void} stop — for a caller that re-shows elements (the Help
 *   filters) and arms a fresh reveal for them
 */
export function initReveal(root = document) {
  const MAX_STAGGER_STEPS = 8; // delay is cumulative, so cap it

  const stagger = (el) => {
    const group = el.closest('[data-motion-group]');
    if (!group || el.style.getPropertyValue('--rv-i')) return;
    const index = Array.from(group.querySelectorAll('[data-motion]')).indexOf(el);
    el.style.setProperty('--rv-i', String(Math.min(index, MAX_STAGGER_STEPS)));
  };

  const land = (el) => {
    el.setAttribute('data-motion-in', '');
    if (reducedMotion()) {
      el.setAttribute('data-motion-settled', '');
      return;
    }
    // Release the compositor hint once the glide has finished.
    el.addEventListener('transitionend', () => el.setAttribute('data-motion-settled', ''), { once: true });
  };

  // Bottom inset only: entrances begin as the top crosses 90% of the viewport.
  return onFirstEntry(root, '[data-motion]', { threshold: 0, rootMargin: '0px 0px -10% 0px' }, land, stagger);
}

/**
 * The class-driven reveal some page stylesheets use (`data-reveal` on About
 * Us and Pet Parents, `data-animate` on Service Provider): adds `className`
 * as each element first enters the viewport.
 *
 * @param {ParentNode} root
 * @param {string} selector
 * @param {IntersectionObserverInit} options
 * @param {string} [className='is-visible']
 */
export function initClassReveal(root, selector, options, className = 'is-visible') {
  onFirstEntry(root, selector, options, (el) => el.classList.add(className));
}
