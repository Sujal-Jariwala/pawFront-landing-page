/**
 * Legal page: three pre-rendered policies behind tabs, smooth in-page
 * contents links, a "To top" pill, and deep links — /legal#terms-annex-2 or
 * #cookie-policy-3 open on that policy's tab and land on that part.
 */
import { onPage } from '../../core/lifecycle.js';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  window.history.replaceState(window.history.state, '', `#${id}`);
};

onPage('[data-legal]', (root) => {
  const tabs = Array.from(root.querySelectorAll('[data-legal-tab]'));
  const panels = Array.from(root.querySelectorAll('[data-legal-panel]'));
  const updated = root.querySelector('[data-legal-updated]');
  const toTop = root.querySelector('[data-legal-to-top]');
  let hashTimer = 0;

  const select = (id) => {
    tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.legalTab === id));
    panels.forEach((panel) => {
      const active = panel.dataset.legalPanel === id;
      panel.hidden = !active;
      if (active) updated.textContent = `Last Updated on ${panel.dataset.updated}`;
    });
    // Land on the part a deep link names, once the tab is showing.
    const hash = window.location.hash.slice(1);
    window.clearTimeout(hashTimer);
    if (hash.startsWith(`${id}-`)) hashTimer = window.setTimeout(() => scrollToId(hash), 60);
  };

  const onClick = (event) => {
    const tab = event.target.closest('[data-legal-tab]');
    if (tab) {
      select(tab.dataset.legalTab);
      return;
    }
    // In-page links scroll smoothly instead of the browser's own jump.
    const anchor = event.target.closest('a[data-anchor]');
    if (anchor) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      scrollToId(anchor.getAttribute('href').slice(1));
      return;
    }
    if (event.target.closest('[data-legal-to-top]')) {
      window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }
  };

  // Off the scroll event, so it also tracks keyboard and scrollbar scrolling.
  const onScroll = () => {
    const show = window.scrollY > window.innerHeight * 0.8;
    toTop.classList.toggle('legal-to-top--visible', show);
    toTop.tabIndex = show ? 0 : -1;
    if (show) toTop.removeAttribute('aria-hidden');
    else toTop.setAttribute('aria-hidden', 'true');
  };

  const prefix = window.location.hash.slice(1).split('-')[0];
  select(tabs.some((tab) => tab.dataset.legalTab === prefix) ? prefix : 'privacy');
  onScroll();
  root.addEventListener('click', onClick);
  window.addEventListener('scroll', onScroll, { passive: true });

  return () => {
    window.clearTimeout(hashTimer);
    root.removeEventListener('click', onClick);
    window.removeEventListener('scroll', onScroll);
  };
});
