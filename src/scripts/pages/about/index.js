import { onPage, combine } from '../../core/lifecycle.js';
import { initClassReveal } from '../../core/reveal.js';
import { initAboutStory } from './story.js';
import { initAboutValues } from './values.js';

onPage('[data-about]', (root) =>
  combine(
    // Entry reveals: toggled off on exit so the entrance replays every visit.
    initClassReveal(root, '[data-reveal]', { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }),
    initAboutStory(root.querySelector('[data-about-story]')),
    initAboutValues(root.querySelector('[data-about-values]'))
  )
);
