import { createBreakpointSwap } from '../../lib/breakpoint-swap.js';

/* Desktop: a tab un-hides its card, which restarts the card's CSS entrance
   animation. Phones: a carousel that arms itself. The chosen service is
   kept across a breakpoint change. */
document.querySelectorAll('[data-pp-features]').forEach((section) => {
  let index = 0;

  const paint = () => {
    section.querySelectorAll('[data-feature-tab]').forEach((tab, i) => tab.classList.toggle('pp-features__tab--active', i === index));
    section.querySelectorAll('[data-feature-card]').forEach((card, i) => {
      card.hidden = i !== index;
    });
  };

  const onClick = (event) => {
    const tab = event.target.closest('[data-feature-tab]');
    if (!tab) return;
    const next = Array.from(section.querySelectorAll('[data-feature-tab]')).indexOf(tab);
    if (next === index) return;
    index = next;
    paint();
  };
  const onSelect = (event) => {
    index = event.detail;
  };

  const swap = createBreakpointSwap(section);
  swap.onChange(() => {
    paint();
    section.querySelector('feature-carousel')?.setAttribute('data-index', String(index));
  });
  section.addEventListener('click', onClick);
  section.addEventListener('fcc-select', onSelect);
});
