document.querySelectorAll('[data-accordion]').forEach((root) => {
  const { itemOpen, panelOpen } = root.dataset;

  const setOpen = (item, open) => {
    item.classList.toggle(itemOpen, open);
    item.querySelector('[data-accordion-panel]').classList.toggle(panelOpen, open);
    item.querySelector('[data-accordion-toggle]').setAttribute('aria-expanded', String(open));
  };

  const onClick = (event) => {
    const toggle = event.target.closest('[data-accordion-toggle]');
    if (!toggle) return;
    const target = toggle.closest('[data-accordion-item]');
    const wasOpen = target.classList.contains(itemOpen);
    root.querySelectorAll('[data-accordion-item]').forEach((item) => setOpen(item, false));
    if (!wasOpen) setOpen(target, true);
  };

  root.addEventListener('click', onClick);
});
