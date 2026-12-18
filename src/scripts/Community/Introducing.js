import { createBreakpointSwap } from '../../lib/breakpoint-swap.js';

/* Stamps the variant for the current width; the phone carousel arms itself
   and the reader's card is kept across a breakpoint change. */
document.querySelectorAll('[data-comm-intro]').forEach((root) => {
  let index = 0;
  const onSelect = (event) => {
    index = event.detail;
  };
  const swap = createBreakpointSwap(root);
  swap.onChange(() => root.querySelector('feature-carousel')?.setAttribute('data-index', String(index)));
  root.addEventListener('fcc-select', onSelect);
});
