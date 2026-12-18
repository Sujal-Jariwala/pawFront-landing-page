import { createBreakpointSwap } from '../../lib/breakpoint-swap.js';
import { replayAnimation } from '../../lib/replay-animation.js';

/* Desktop: six tabs beside a phone. A tab change cross-fades the screen
   (CSS transition on --active), un-hides that tab's copy (restarting its
   CSS entrance) and replays the mockup's nudge. Phones: a carousel that
   arms itself. The chosen tab is kept in step across the two. */
document.querySelectorAll('[data-sp-inside]').forEach((section) => {
  let index = 0;

  const paintTabs = () => {
    const tabs = Array.from(section.querySelectorAll('[data-tab]'));
    if (!tabs.length) return;
    tabs.forEach((tab, i) => {
      tab.classList.toggle('sp__inside-tab--active', i === index);
      tab.setAttribute('aria-selected', String(i === index));
    });
    section.querySelectorAll('.sp__inside-screen').forEach((img, i) => {
      const active = i === index;
      img.classList.toggle('sp__inside-screen--active', active);
      img.alt = active ? img.dataset.screenAlt : '';
      if (active) img.removeAttribute('aria-hidden');
      else img.setAttribute('aria-hidden', 'true');
    });
    section.querySelectorAll('[data-inside-copy]').forEach((copy, i) => {
      copy.hidden = i !== index;
    });
    section.querySelector('#sp-inside-panel').setAttribute('aria-labelledby', tabs[index].id);
  };

  const onClick = (event) => {
    const tab = event.target.closest('[data-tab]');
    if (!tab) return;
    const next = Array.from(section.querySelectorAll('[data-tab]')).indexOf(tab);
    if (next === index) return;
    index = next;
    paintTabs();
    replayAnimation(section.querySelector('[data-sp-inside-phone]'), 'mockup-bounce-flow');
  };
  const onSelect = (event) => {
    index = event.detail;
  };

  const swap = createBreakpointSwap(section);
  swap.onChange(() => {
    paintTabs();
    section.querySelector('feature-carousel')?.setAttribute('data-index', String(index));
  });
  section.addEventListener('click', onClick);
  section.addEventListener('fcc-select', onSelect);
});
