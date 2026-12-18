import { createBreakpointSwap } from '../../lib/breakpoint-swap.js';

const FADE_MS = 200;

/* Desktop cards: the highlight moves at once (CSS transition); the phone
   swaps the way the prototype does — the current screen fades out (CSS, on
   [data-swapping]), the next is put in while the phone is blank, then it
   fades in, so the phone trails the card by one fade. JS only sequences
   that hand-off. Phones: a carousel that arms itself. The reader's card is
   kept across a breakpoint change. */
document.querySelectorAll('[data-pp-app]').forEach((root) => {
  let index = 0;
  let shown = 'services';
  let swapping = false;
  let timer = 0;

  const showScreen = (id) => {
    shown = id;
    root.querySelectorAll('[data-intro-screen]').forEach((img) => {
      const active = img.dataset.introScreen === id;
      img.classList.toggle('pp-intro__phone-screen--active', active);
      img.alt = active ? img.dataset.screenAlt : '';
      if (active) img.removeAttribute('aria-hidden');
      else img.setAttribute('aria-hidden', 'true');
    });
  };

  const setSwapping = (value) => {
    swapping = value;
    root.querySelector('[data-pp-intro-phone]')?.toggleAttribute('data-swapping', value);
  };

  const select = (id, { instant = false } = {}) => {
    const cards = Array.from(root.querySelectorAll('[data-intro]'));
    cards.forEach((card, i) => {
      const active = card.dataset.intro === id;
      if (active) index = i;
      card.classList.toggle('pp-intro__card--active', active);
      card.setAttribute('aria-pressed', String(active));
    });
    window.clearTimeout(timer);
    if (id === shown && !swapping) return;
    if (instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      showScreen(id);
      setSwapping(false);
      return;
    }
    setSwapping(true);
    timer = window.setTimeout(() => {
      showScreen(id);
      setSwapping(false);
    }, FADE_MS);
  };

  const onClick = (event) => {
    const card = event.target.closest('[data-intro]');
    if (card) select(card.dataset.intro);
  };
  const onSelect = (event) => {
    index = event.detail;
  };

  const swap = createBreakpointSwap(root);
  swap.onChange(() => {
    window.clearTimeout(timer);
    swapping = false;
    shown = 'services';
    const cards = root.querySelectorAll('[data-intro]');
    if (cards.length) select(cards[index].dataset.intro, { instant: true });
    root.querySelector('feature-carousel')?.setAttribute('data-index', String(index));
  });
  root.addEventListener('click', onClick);
  root.addEventListener('fcc-select', onSelect);
});
