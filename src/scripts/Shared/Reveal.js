import { initReveal, initClassReveal } from '../../lib/reveal.js';

document.querySelectorAll('template[data-reveal-config]').forEach((marker) => {
  const { variant, selector, className, threshold, rootMargin } = JSON.parse(marker.dataset.revealConfig);
  const root = marker.parentElement;
  if (variant === 'motion') initReveal(root);
  else initClassReveal(root, selector, { threshold, rootMargin }, className);
});
