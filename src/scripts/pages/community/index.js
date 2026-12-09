/**
 * Community page controller: the hero, the intro and the events pace differ
 * between phones and desktops; everything else is scroll reveals.
 */
import { onPage, combine } from '../../core/lifecycle.js';
import { createBreakpointSwap } from '../../core/breakpoint-swap.js';
import { initReveal } from '../../core/reveal.js';
import { initFeatureCarousel } from '../../components/feature-carousel.js';
import { initAccordion } from '../../components/accordion.js';
import { initEvents } from './events.js';

onPage('[data-community]', (root) => {
  const swap = createBreakpointSwap(root, '(min-width: 769px)');
  const faqs = initAccordion(root.querySelector('[data-comm-faqs]'), {
    itemOpen: 'community__faq-item--expanded',
    panelOpen: 'community__faq-body-wrap--open',
  });

  let highlightIndex = 0;
  let variant = null;

  const arm = () => {
    if (variant) variant();
    const isDesktop = swap.isDesktop();
    const cleanups = [initEvents(root.querySelector('[data-comm-events]'), { isDesktop })];

    if (!isDesktop) {
      const highlights = initFeatureCarousel(root.querySelector('.comm-highlights [data-fcc]'), {
        initialIndex: highlightIndex,
        onSelect: (index) => {
          highlightIndex = index;
        },
      });
      cleanups.push(highlights.destroy);
    }

    // Scroll-driven entrances; re-scanned after a stamp swaps the markup.
    cleanups.push(initReveal(root));
    variant = combine(...cleanups);
  };

  arm();
  swap.onChange(arm);

  return () => {
    if (variant) variant();
    faqs();
    swap.destroy();
  };
});
