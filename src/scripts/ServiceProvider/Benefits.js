import { createBreakpointSwap } from '../../lib/breakpoint-swap.js';

/* Stamps the variant for the current width (only its photos download) and
   keeps the reader's card when the width crosses 768px. The carousel arms
   itself (Shared/FeatureCardCarousel.astro); the grid is static. */
document.querySelectorAll('[data-sp-benefits]').forEach((section) => {
  let index = 0;
  const onSelect = (event) => {
    index = event.detail;
  };
  const swap = createBreakpointSwap(section);
  swap.onChange(() => section.querySelector('feature-carousel')?.setAttribute('data-index', String(index)));
  section.addEventListener('fcc-select', onSelect);
});
