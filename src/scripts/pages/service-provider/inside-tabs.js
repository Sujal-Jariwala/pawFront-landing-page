import { replayAnimation } from '../../core/replay-animation.js';

/**
 * Desktop "A look inside the app": six tabs beside a phone whose screen
 * cross-fades per tab. The copy block is re-stamped from its template on
 * every change so its entrance animation plays again.
 *
 * @param {HTMLElement} section  .sp__inside
 * @param {{ getIndex: () => number, setIndex: (index: number) => void }} state
 */
export function initInsideTabs(section, { getIndex, setIndex }) {
  const tabs = Array.from(section.querySelectorAll('[data-tab]'));
  const screens = Array.from(section.querySelectorAll('.sp__inside-screen'));
  const templates = Array.from(section.querySelectorAll('template[data-inside-copy]'));
  const panel = section.querySelector('#sp-inside-panel');
  const slot = section.querySelector('[data-sp-inside-copy-slot]');
  const phone = section.querySelector('[data-sp-inside-phone]');
  let copy = null;

  const paint = (index) => {
    tabs.forEach((tab, i) => {
      tab.classList.toggle('sp__inside-tab--active', i === index);
      tab.setAttribute('aria-selected', String(i === index));
    });
    screens.forEach((img, i) => {
      const active = i === index;
      img.classList.toggle('sp__inside-screen--active', active);
      img.alt = active ? img.dataset.screenAlt : '';
      if (active) img.removeAttribute('aria-hidden');
      else img.setAttribute('aria-hidden', 'true');
    });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    copy?.remove();
    copy = templates[index].content.firstElementChild.cloneNode(true);
    slot.after(copy);
  };

  const onClick = (event) => {
    const tab = event.target.closest('[data-tab]');
    if (!tab) return;
    const index = tabs.indexOf(tab);
    if (index === getIndex()) return;
    setIndex(index);
    paint(index);
    replayAnimation(phone, 'mockup-bounce-flow');
  };

  paint(getIndex());
  section.addEventListener('click', onClick);
  return () => section.removeEventListener('click', onClick);
}
