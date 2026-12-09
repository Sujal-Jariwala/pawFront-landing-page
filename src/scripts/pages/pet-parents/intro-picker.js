const FADE_MS = 200;

/**
 * Desktop "Introducing Pawfront App" cards. The phone swaps the way the
 * prototype does: the current screen fades out, the next one is put in while
 * the phone is blank, then it fades in — so the phone trails the card
 * highlight by one fade.
 *
 * @param {HTMLElement} section  .pp-intro
 */
export function initIntroPicker(section) {
  const phone = section.querySelector('[data-pp-intro-phone]');
  const cards = Array.from(section.querySelectorAll('[data-intro]'));
  const screens = Array.from(section.querySelectorAll('[data-intro-screen]'));
  let shown = 'services';
  let swapping = false;
  let timer = 0;

  const show = (id) => {
    shown = id;
    screens.forEach((img) => {
      const active = img.dataset.introScreen === id;
      img.classList.toggle('pp-intro__phone-screen--active', active);
      img.alt = active ? img.dataset.screenAlt : '';
      if (active) img.removeAttribute('aria-hidden');
      else img.setAttribute('aria-hidden', 'true');
    });
  };

  const setSwapping = (value) => {
    swapping = value;
    phone.toggleAttribute('data-swapping', value);
  };

  const select = (id) => {
    cards.forEach((card) => {
      const active = card.dataset.intro === id;
      card.classList.toggle('pp-intro__card--active', active);
      card.setAttribute('aria-pressed', String(active));
    });
    window.clearTimeout(timer);
    if (id === shown && !swapping) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      show(id);
      setSwapping(false);
      return;
    }
    setSwapping(true);
    timer = window.setTimeout(() => {
      show(id);
      setSwapping(false);
    }, FADE_MS);
  };

  const onClick = (event) => {
    const card = event.target.closest('[data-intro]');
    if (card) select(card.dataset.intro);
  };

  section.addEventListener('click', onClick);
  return () => {
    window.clearTimeout(timer);
    section.removeEventListener('click', onClick);
  };
}
