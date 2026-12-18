import { replayAnimation } from '../../lib/replay-animation.js';

const TRADES = ['vet', 'trainer', 'sitter', 'groomer', 'shelter'];
const phoneQuery = window.matchMedia('(max-width: 768px)');

/* Tapping a trade cross-fades its screen in (CSS transition on
   --active), nudges the mockup (CSS keyframes, replayed) and sends a
   ripple through the dot field. JS only records which trade is chosen. */
document.querySelectorAll('[data-sp-partner]').forEach((section) => {
  const card = section.querySelector('[data-sp-partner-card]');
  const phone = section.querySelector('[data-sp-partner-phone]');
  const canvas = section.querySelector('[data-dot-pattern]');
  const screens = Array.from(section.querySelectorAll('[data-screen]'));
  const buttons = Array.from(section.querySelectorAll('[data-trade]'));
  let role = null; // the phone opens on the unanswered picker screen

  const select = (next) => {
    if (next === role) return;
    role = next;
    buttons.forEach((button) => {
      const active = button.dataset.trade === role;
      const pill = button.classList.contains('sp__partner-mobile-pill');
      button.classList.toggle(pill ? 'sp__partner-mobile-pill--active' : 'sp__chip-item--active', active);
      button.setAttribute(pill ? 'aria-selected' : 'aria-pressed', String(active));
    });
    screens.forEach((img) => {
      const active = (img.dataset.screen || null) === role;
      img.classList.toggle('sp__partner-screen--active', active);
      img.alt = active ? img.dataset.screenAlt : '';
      if (active) img.removeAttribute('aria-hidden');
      else img.setAttribute('aria-hidden', 'true');
    });
    canvas.dispatchEvent(new Event('ripple'));
    replayAnimation(phone, 'mockup-bounce-flow');
  };

  const onClick = (event) => {
    const button = event.target.closest('[data-trade]');
    if (button) select(button.dataset.trade);
  };

  /* Phones: a horizontal swipe on the card steps through the trades. Scoped
     to the card so dragging the pill bar's own scroll never changes trade. */
  let touchStartX = 0;
  const onTouchStart = (event) => {
    touchStartX = event.changedTouches[0].clientX;
  };
  const onTouchEnd = (event) => {
    if (!phoneQuery.matches) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) < 40) return;
    const index = TRADES.indexOf(role);
    const step = deltaX < 0 ? 1 : -1;
    select(index === -1 ? TRADES[0] : TRADES[(index + step + TRADES.length) % TRADES.length]);
  };

  section.addEventListener('click', onClick);
  card.addEventListener('touchstart', onTouchStart, { passive: true });
  card.addEventListener('touchend', onTouchEnd);
});
