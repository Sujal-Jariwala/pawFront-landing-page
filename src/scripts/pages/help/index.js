/**
 * Help & Support: tab, category chip and free-text search filters over the
 * pre-rendered question list. The reveal is re-armed after every change so
 * freshly filtered-in rows animate rather than appearing already landed.
 */
import { onPage } from '../../core/lifecycle.js';
import { initReveal } from '../../core/reveal.js';
import { initAccordion } from '../../components/accordion.js';

const MAX_STAGGER_STEPS = 8;

onPage('[data-help]', (root) => {
  const tabs = Array.from(root.querySelectorAll('[data-help-tab]'));
  const chips = Array.from(root.querySelectorAll('[data-chip]'));
  const items = Array.from(root.querySelectorAll('[data-help-list] [data-accordion-item]'));
  const empty = root.querySelector('[data-help-empty]');
  const search = root.querySelector('[data-help-search]');
  const closeTemplate = document.getElementById('help-chip-close');
  const labels = Object.fromEntries(chips.map((chip) => [chip.dataset.chip, chip.textContent.trim()]));

  // What a search matches: the question, the answer and the category name.
  const haystack = new Map(
    items.map((item) => [item, `${item.textContent} ${labels[item.dataset.category]}`.toLowerCase()])
  );

  let activeTab = 'parents';
  let activeChip = null;
  let query = '';

  /** Show or hide, resetting the entrance of anything that comes back. */
  const setShown = (el, shown) => {
    if (shown && el.hidden) {
      el.removeAttribute('data-motion-in');
      el.removeAttribute('data-motion-settled');
    }
    el.hidden = !shown;
  };

  const paintChips = () => {
    const inTab = new Set(items.filter((item) => item.dataset.tabs.split(' ').includes(activeTab)).map((item) => item.dataset.category));
    let step = 0;
    chips.forEach((chip) => {
      const key = chip.dataset.chip;
      const shown = inTab.has(key);
      setShown(chip, shown);
      if (shown) chip.style.setProperty('--rv-i', String(Math.min(step++, MAX_STAGGER_STEPS)));

      const active = key === activeChip;
      chip.classList.toggle('help-support__chip--active', active);
      const close = chip.querySelector('.help-support__chip-close');
      if (active && !close) {
        const button = closeTemplate.content.firstElementChild.cloneNode(true);
        button.setAttribute('aria-label', `Remove ${labels[key]}`);
        chip.append(button);
      } else if (!active && close) {
        close.remove();
      }
    });
  };

  const paintList = () => {
    const q = query.trim().toLowerCase();
    let index = 0;
    items.forEach((item) => {
      const shown =
        item.dataset.tabs.split(' ').includes(activeTab) &&
        (!q || haystack.get(item).includes(q)) &&
        (!activeChip || item.dataset.category === activeChip);
      setShown(item, shown);
      if (shown) item.style.setProperty('--index', String(index++));
    });
    empty.hidden = index > 0;
  };

  let reveal = null;
  const rearm = () => {
    if (reveal) reveal();
    reveal = initReveal(root);
  };

  const update = () => {
    paintChips();
    paintList();
    rearm();
  };

  const onClick = (event) => {
    const tab = event.target.closest('[data-help-tab]');
    if (tab) {
      activeTab = tab.dataset.helpTab;
      activeChip = null;
      tabs.forEach((t) => t.classList.toggle('help-support__tab--active', t === tab));
      update();
      return;
    }
    if (event.target.closest('.help-support__chip-close')) {
      activeChip = null;
      update();
      return;
    }
    const chipButton = event.target.closest('.help-support__chip-button');
    if (chipButton) {
      const key = chipButton.closest('[data-chip]').dataset.chip;
      activeChip = activeChip === key ? null : key;
      update();
    }
  };

  const onInput = () => {
    query = search.value;
    update();
  };

  const accordion = initAccordion(root.querySelector('[data-help-list]'), {
    itemOpen: 'help-support__faq-item--expanded',
    panelOpen: 'help-support__faq-body-wrap--open',
  });

  root.addEventListener('click', onClick);
  search.addEventListener('input', onInput);
  update();

  return () => {
    if (reveal) reveal();
    accordion();
    root.removeEventListener('click', onClick);
    search.removeEventListener('input', onInput);
  };
});
