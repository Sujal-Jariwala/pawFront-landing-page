/**
 * Scroll reveal driver shared by every page.
 *
 * Markup opts in with `data-motion="up|down|left|right|scale|fade|pop|mask|tilt|sweep"`;
 * this toggles `data-motion-in` as elements cross the viewport. It *toggles*
 * rather than unobserving, so a section plays its entrance again on the way
 * back down and reverses on the way out.
 *
 * Wrap siblings in a `[data-motion-group]` to have their delays auto-staggered.
 *
 * threshold stays 0 deliberately: a ratio threshold can never be met by an
 * element taller than the viewport. Entry timing is controlled by rootMargin.
 *
 * @param {ParentNode} [root=document]
 * @param {{ once?: boolean }} [options]
 * @returns {() => void} cleanup
 */
export function initReveal(root = document, { once = false } = {}) {
  const els = Array.from(root.querySelectorAll('[data-motion]'));
  if (!els.length) return () => {};

  // Reduced motion: land everything immediately and skip the observer.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => {
      el.setAttribute('data-motion-in', '');
      el.setAttribute('data-motion-settled', '');
    });
    return () => {};
  }

  // Auto-stagger, capped because delay is cumulative.
  const MAX_STAGGER_STEPS = 8;
  root.querySelectorAll('[data-motion-group]').forEach((group) => {
    group.querySelectorAll('[data-motion]').forEach((child, i) => {
      if (!child.style.getPropertyValue('--rv-i')) {
        child.style.setProperty('--rv-i', String(Math.min(i, MAX_STAGGER_STEPS)));
      }
    });
  });

  if (typeof IntersectionObserver === 'undefined') {
    els.forEach((el) => el.setAttribute('data-motion-in', ''));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting) {
          el.setAttribute('data-motion-in', '');
          // Release the compositor hint once the glide has finished.
          el.addEventListener('transitionend', () => el.setAttribute('data-motion-settled', ''), {
            once: true,
          });
          if (once || el.hasAttribute('data-motion-once')) observer.unobserve(el);
        } else {
          el.removeAttribute('data-motion-in');
          el.removeAttribute('data-motion-settled');
        }
      });
    },
    // Bottom inset only: entrances begin as the top crosses 90% of the
    // viewport; exits happen just past the top edge.
    { threshold: 0, rootMargin: '0px 0px -10% 0px' }
  );

  els.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

/**
 * The class-driven reveal the page stylesheets use (`data-reveal` on About Us
 * and Pet Parents, `data-animate` on Service Provider and Community): adds
 * `className` as each element enters the viewport — and, unless `once`,
 * removes it again on exit so the entrance replays on the way back.
 *
 * @param {ParentNode} root
 * @param {string} selector
 * @param {IntersectionObserverInit} options
 * @param {{ className?: string, once?: boolean }} [behaviour]
 */
export function initClassReveal(root, selector, options, { className = 'is-visible', once = false } = {}) {
  const els = Array.from(root.querySelectorAll(selector));
  if (!els.length) return () => {};

  // Without this, reduced-motion users would be left at opacity 0.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add(className));
    return () => {};
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (once) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add(className);
        observer.unobserve(entry.target);
      } else {
        entry.target.classList.toggle(className, entry.isIntersecting);
      }
    });
  }, options);
  els.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}
