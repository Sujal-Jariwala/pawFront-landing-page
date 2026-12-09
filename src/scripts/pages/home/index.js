/**
 * Homepage controller: arms every scroll-driven section and re-arms the
 * breakpoint-dependent ones when the layout crosses 768px.
 */
import { onPage, combine } from '../../core/lifecycle.js';
import { createBreakpointSwap } from '../../core/breakpoint-swap.js';
import { initReveal } from '../../core/reveal.js';
import { initPinnedPan } from '../../core/pinned-pan.js';
import { initHeroMobileWash } from './hero-mobile-wash.js';
import { initWhoLine } from './who-line.js';
import { initWhoWheelBand } from './who-wheel-band.js';
import { initWhoWheelFade, initWhoWheelGlide } from './who-wheel-handoff.js';
import { initWhoSheet } from './who-sheet.js';
import { initServicesDeck } from './services-deck.js';
import { initCommunityStick, initCommunityPins } from './community-pins.js';
import { initRolesArc } from './roles-arc.js';
import { initPartnersScrub } from './partners-scrub.js';

/* Both phone rows move with one hand: same driver, same feel constants. The
   first card comes in from the right once the section pins (LEAD_IN). */
const PHONE_PAN_TUNE = {
  RISE: 52,
  LIFT: 10,
  TILT: [-2.4, 1.8, -1.4, 2.1, -1.8, 2.4],
  LEAD_IN: true,
};

onPage('[data-home]', (main) => {
  const $ = (sel) => main.querySelector(sel);
  const wheel = $('[data-who-wheel]');
  const sheet = $('[data-who-sheet]');
  const services = $('[data-services]');
  const roles = $('[data-roles]');
  const commCards = $('[data-comm-cards]');

  // Stamp the variant for the current width before anything measures.
  const swap = createBreakpointSwap(main, '(min-width: 769px)');

  const always = combine(
    initWhoWheelBand(wheel),
    initHeroMobileWash($('[data-hero-mobile]')),
    initWhoLine($('[data-who-hline]')),
    initWhoSheet(sheet),
    initWhoWheelFade(wheel, sheet, $('[data-who-wheel-cue]')),
    initWhoWheelGlide(wheel, sheet),
    initCommunityStick(commCards),
    initCommunityPins(commCards),
    initPartnersScrub($('[data-partners]'))
  );

  let variant = null;
  const armVariant = () => {
    if (variant) variant();
    variant = swap.isDesktop()
      ? combine(initServicesDeck(services), initRolesArc(roles), initReveal(main))
      : combine(
          initPinnedPan({
            track: roles,
            sel: {
              stage: '.roles',
              row: '.roles__arc',
              card: '.roles__card',
              inClass: 'roles--in',
              travelVar: '--r-travel',
              rateVar: '--r-rate',
              availVar: '--r-avail',
            },
            tune: PHONE_PAN_TUNE,
          }),
          initPinnedPan({
            track: services,
            sel: {
              stage: '.services-section__sticky',
              row: '.spanel__row',
              card: '.spanel__card',
              inClass: 'spanel--in',
              travelVar: '--s-travel',
              rateVar: '--s-rate',
              availVar: '--s-avail',
            },
            tune: PHONE_PAN_TUNE,
          }),
          // The phone-only reveals: community block, section headings.
          initReveal(main)
        );
  };

  armVariant();
  swap.onChange(armVariant);

  return () => {
    if (variant) variant();
    always();
    swap.destroy();
  };
});
