/**
 * Pet Parents page controller. The app intro and the services block ship
 * different markup for phones and desktops; the selected service survives a
 * breakpoint change.
 */
import { onPage, combine } from '../../core/lifecycle.js';
import { createBreakpointSwap } from '../../core/breakpoint-swap.js';
import { initClassReveal } from '../../core/reveal.js';
import { initFeatureCarousel } from '../../components/feature-carousel.js';
import { initAccordion } from '../../components/accordion.js';
import { initIntroPicker } from './intro-picker.js';
import { initFeatureTabs } from './feature-tabs.js';

onPage('[data-pet-parents]', (root) => {
  const $ = (sel) => root.querySelector(sel);
  const swap = createBreakpointSwap(root, '(min-width: 769px)');
  const faqs = initAccordion($('[data-pp-faqs]'), { itemOpen: 'pp-faqs__item--open', panelOpen: 'pp-faqs__answer-wrap--open' });

  let serviceIndex = 0;
  let introIndex = 0;
  let variant = null;

  const arm = () => {
    if (variant) variant();
    const features = $('[data-pp-features]');
    const cleanups = [];

    if (swap.isDesktop()) {
      cleanups.push(
        initIntroPicker($('.pp-intro')),
        initFeatureTabs(features, {
          getIndex: () => serviceIndex,
          setIndex: (index) => {
            serviceIndex = index;
          },
        })
      );
    } else {
      const intro = initFeatureCarousel($('.pp-app [data-fcc]'), {
        initialIndex: introIndex,
        onSelect: (index) => {
          introIndex = index;
        },
      });
      const services = initFeatureCarousel(features.querySelector('[data-fcc]'), {
        initialIndex: serviceIndex,
        onSelect: (index) => {
          serviceIndex = index;
        },
      });
      cleanups.push(intro.destroy, services.destroy);
    }

    // Reveal once; re-armed after every stamp so the new variant is observed.
    cleanups.push(
      initClassReveal(
        root,
        '[data-reveal]:not(.pp-reveal--visible)',
        { threshold: 0.1, rootMargin: '0px 0px -4% 0px' },
        { className: 'pp-reveal--visible', once: true }
      )
    );
    variant = combine(...cleanups);
  };

  arm();
  swap.onChange(arm);

  return () => {
    if (variant) variant();
    faqs();
    swap.destroy();
  };
});
