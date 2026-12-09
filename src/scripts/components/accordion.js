/**
 * FAQ accordion: one answer open at a time — opening a question closes
 * whichever was open, and tapping the open one closes it. Each page names
 * its own open modifiers for the item and for its answer wrap.
 *
 * @param {HTMLElement} root  element containing [data-accordion-item]s
 * @param {{ itemOpen: string, panelOpen: string }} classes
 */
export function initAccordion(root, { itemOpen, panelOpen }) {
  const items = Array.from(root.querySelectorAll('[data-accordion-item]'));

  const setOpen = (item, open) => {
    item.classList.toggle(itemOpen, open);
    item.querySelector('[data-accordion-panel]').classList.toggle(panelOpen, open);
    item.querySelector('[data-accordion-toggle]').setAttribute('aria-expanded', String(open));
  };

  const onClick = (event) => {
    const toggle = event.target.closest('[data-accordion-toggle]');
    if (!toggle || !root.contains(toggle)) return;
    const target = toggle.closest('[data-accordion-item]');
    const wasOpen = target.classList.contains(itemOpen);
    items.forEach((item) => setOpen(item, false));
    if (!wasOpen) setOpen(target, true);
  };

  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}
