/**
 * Service Provider page controller. Desktop and phone ship different markup
 * for the trade picker, the benefits and the app tour; the selected trade and
 * tab survive a breakpoint change, as they did when this was one component.
 */
import { onPage, combine } from '../../core/lifecycle.js';
import { createBreakpointSwap } from '../../core/breakpoint-swap.js';
import { initClassReveal } from '../../core/reveal.js';
import { initFeatureCarousel } from '../../components/feature-carousel.js';
import { initPartnerPicker } from './partner-picker.js';
import { initInsideTabs } from './inside-tabs.js';
import { initAccordion } from '../../components/accordion.js';

onPage('[data-service-provider]', (root) => {
  const $ = (sel) => root.querySelector(sel);
  const swap = createBreakpointSwap(root, '(min-width: 769px)');

  // null until a trade is tapped: the phone opens on the picker screen.
  let role = null;
  let insideIndex = 0;
  let benefitIndex = 0;

  const faqs = initAccordion($('[data-sp-faqs]'), { itemOpen: 'sp__faq-item--open', panelOpen: 'sp__faq-answer-wrap--open' });

  let variant = null;
  const arm = () => {
    if (variant) variant();
    const isDesktop = swap.isDesktop();
    const cleanups = [
      initPartnerPicker($('[data-sp-partner]'), {
        isDesktop,
        getRole: () => role,
        setRole: (next) => {
          role = next;
        },
      }),
    ];

    if (isDesktop) {
      cleanups.push(
        initInsideTabs($('[data-sp-inside]'), {
          getIndex: () => insideIndex,
          setIndex: (index) => {
            insideIndex = index;
          },
        })
      );
    } else {
      const benefits = initFeatureCarousel($('[data-sp-benefits] [data-fcc]'), {
        initialIndex: benefitIndex,
        onSelect: (index) => {
          benefitIndex = index;
        },
      });
      const inside = initFeatureCarousel($('[data-sp-inside] [data-fcc]'), {
        initialIndex: insideIndex,
        onSelect: (index) => {
          insideIndex = index;
        },
      });
      cleanups.push(benefits.destroy, inside.destroy);
    }

    /* Entry reveals, toggled rather than spent so sections replay on the way
       back. threshold 0 + a bottom-only inset: a ratio threshold strands
       elements taller than the viewport. Re-armed after every stamp so the
       freshly inserted variant is observed too. */
    cleanups.push(initClassReveal(root, '[data-animate]', { threshold: 0, rootMargin: '0px 0px -10% 0px' }));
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
