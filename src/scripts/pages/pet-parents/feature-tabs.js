/**
 * Desktop "What's Available" tabs. Each change stamps a fresh card from its
 * template, so the card's entrance animation plays again; on a narrow
 * window the card is brought into view.
 *
 * @param {HTMLElement} section  .pp-features
 * @param {{ getIndex: () => number, setIndex: (index: number) => void }} state
 */
export function initFeatureTabs(section, { getIndex, setIndex }) {
  const tabs = Array.from(section.querySelectorAll('[data-feature-tab]'));
  const templates = Array.from(section.querySelectorAll('template[data-feature-card]'));
  const slot = section.querySelector('[data-feature-card-slot]');
  let card = null;

  const paint = (index) => {
    tabs.forEach((tab, i) => tab.classList.toggle('pp-features__tab--active', i === index));
    card?.remove();
    card = templates[index].content.firstElementChild.cloneNode(true);
    slot.after(card);
  };

  const onClick = (event) => {
    const tab = event.target.closest('[data-feature-tab]');
    if (!tab) return;
    const index = tabs.indexOf(tab);
    setIndex(index);
    paint(index);
    if (window.innerWidth <= 768) {
      requestAnimationFrame(() => card.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    }
  };

  paint(getIndex());
  section.addEventListener('click', onClick);
  return () => section.removeEventListener('click', onClick);
}
