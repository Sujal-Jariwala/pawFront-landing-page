import { initReveal } from '../../lib/reveal.js';

const footer = document.querySelector('[data-footer]');
if (footer) {
  initReveal(footer);
}
