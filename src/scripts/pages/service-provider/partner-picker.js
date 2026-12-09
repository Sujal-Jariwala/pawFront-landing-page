import { replayAnimation } from '../../core/replay-animation.js';
import { initDotPattern } from '../../components/dot-pattern.js';

const TRADES = ['vet', 'trainer', 'sitter', 'groomer', 'shelter'];

/**
 * "Built for" trade picker. The phone opens on the unanswered registration
 * step; tapping a trade cross-fades its screen in, nudges the mockup and
 * sends a ripple through the dot field. On phones a horizontal swipe on the
 * card steps through the trades.
 *
 * @param {HTMLElement} section  .sp__partner-intro
 * @param {{ getRole: () => string|null, setRole: (role: string) => void, isDesktop: boolean }} state
 */
export function initPartnerPicker(section, { getRole, setRole, isDesktop }) {
  const card = section.querySelector('[data-sp-partner-card]');
  const phone = section.querySelector('[data-sp-partner-phone]');
  const screens = Array.from(section.querySelectorAll('[data-screen]'));
  const buttons = Array.from(section.querySelectorAll('[data-trade]'));
  const dots = initDotPattern(section.querySelector('[data-dot-pattern]'));

  /* The card slides in from the right on desktop only; on a phone it sits
     below the pills and simply stays put. */
  card.classList.toggle('sp__animate', isDesktop);
  card.classList.toggle('sp__animate--slide-left', isDesktop);
  card.toggleAttribute('data-animate', isDesktop);

  const paint = (role) => {
    buttons.forEach((button) => {
      const active = button.dataset.trade === role;
      button.classList.toggle('sp__chip-item--active', active && button.classList.contains('sp__chip-item'));
      button.classList.toggle('sp__partner-mobile-pill--active', active && button.classList.contains('sp__partner-mobile-pill'));
      button.setAttribute(button.getAttribute('role') === 'tab' ? 'aria-selected' : 'aria-pressed', String(active));
    });
    screens.forEach((img) => {
      const active = (img.dataset.screen || null) === role;
      img.classList.toggle('sp__partner-screen--active', active);
      img.alt = active ? img.dataset.screenAlt : '';
      if (active) img.removeAttribute('aria-hidden');
      else img.setAttribute('aria-hidden', 'true');
    });
  };

  const select = (role) => {
    if (role === getRole()) return;
    setRole(role);
    paint(role);
    dots.ripple();
    replayAnimation(phone, 'mockup-bounce-flow');
  };

  const step = (delta) => {
    const index = TRADES.indexOf(getRole());
    select(index === -1 ? TRADES[0] : TRADES[(index + delta + TRADES.length) % TRADES.length]);
  };

  const onClick = (event) => {
    const button = event.target.closest('[data-trade]');
    if (button) select(button.dataset.trade);
  };

  /* Swipe is scoped to the card (not the section) so dragging through the
     pill bar's own horizontal scroll never reads as a trade change. */
  let touchStartX = 0;
  const onTouchStart = (event) => {
    touchStartX = event.changedTouches[0].clientX;
  };
  const onTouchEnd = (event) => {
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    if (deltaX <= -40) step(1);
    if (deltaX >= 40) step(-1);
  };

  paint(getRole());
  section.addEventListener('click', onClick);
  if (!isDesktop) {
    card.addEventListener('touchstart', onTouchStart, { passive: true });
    card.addEventListener('touchend', onTouchEnd);
  }

  return () => {
    dots.destroy();
    section.removeEventListener('click', onClick);
    card.removeEventListener('touchstart', onTouchStart);
    card.removeEventListener('touchend', onTouchEnd);
  };
}
