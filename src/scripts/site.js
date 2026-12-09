/**
 * Site-wide behaviour, loaded once per visit by BaseLayout.
 *
 * Under <ClientRouter /> this module survives every navigation, so everything
 * here binds exactly once: the momentum scrolling (wheel and touch), the
 * button ripple, and the root-state guard below. Page and component scripts
 * use onPage() from ./core/lifecycle.js to re-arm per page instead.
 */
import { initSmoothScroll } from './core/smooth-scroll.js';
import { initTouchScrollDamping } from './core/touch-damping.js';
import { navigate } from 'astro:transitions/client';
import { initButtonRipple } from './core/button-ripple.js';

// Premium momentum scrolling for every page — the wheel glides to a soft stop
// instead of halting instantly.
initSmoothScroll();
// The phone half of the same idea: touch keeps its own physics, damped so a
// flick no longer carries most of the document. ≤768px and coarse pointers
// only — the two are scoped so they can never both be live.
initTouchScrollDamping();
initButtonRipple();

/* Buttons that navigate (ui/NavButton.astro and the service cards' arrow):
   real <button>s styled by the shared .btn system, routed client-side. */
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('button[data-href]');
  if (button) navigate(button.dataset.href);
});

/* A client-side navigation replaces every attribute on <html> with the new
   page's. The head script keeps live state there — --tz-js (the tablet zoom
   ratio) and the data-cq-zoom engine flag — and the scroll engines park
   `scroll-behavior` in its inline style, so that state is carried across. */
document.addEventListener('astro:before-swap', (event) => {
  const root = document.documentElement;
  const style = root.getAttribute('style');
  const cqZoom = root.hasAttribute('data-cq-zoom');
  const swap = event.swap;
  event.swap = () => {
    swap();
    if (style) root.setAttribute('style', style);
    root.toggleAttribute('data-cq-zoom', cqZoom);
  };
});
