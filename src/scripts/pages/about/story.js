import { zoomFactor } from '../../core/zoom.js';

/**
 * "Why we exist" scroll story: three pinned chapters whose elements animate in
 * sync with scroll progress — the routine's card pile, the provider's pain
 * list, and the chips converging into the Pawfront card.
 *
 * @param {HTMLElement} root  .about-story
 */
export function initAboutStory(root) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    root.classList.add('static');
    return undefined;
  }

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const smooth = (t) => t * t * (3 - 2 * t);
  // overshoots past 1 then settles — playful "pop" easing
  const easeOutBack = (t) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2);
  const $ = (sel) => root.querySelector(sel);

  const storyHero = $('.story-hero');
  const heroQuote = $('.story-hero .quote');
  const scrollCue = $('.story-hero .scroll-cue');
  const beat2Em = $('#beat2 em');
  const toolsEm = $('#tools-line em');
  const paw = $('.app-card .paw');
  const tags = Array.from(root.querySelectorAll('.app-card .tags span'));
  const promiseRows = Array.from(root.querySelectorAll('.app-card .promise > div'));
  const ticks = Array.from(root.querySelectorAll('.app-card .promise .tick'));

  const chRoutine = $('#ch-routine');
  const chProvider = $('#ch-provider');
  const chResolve = $('#ch-resolve');

  const cards = [
    { el: $('#c1'), sx: -70, sy: -25, rs: -22, rot: -5, ox: -30, oy: -14 },
    { el: $('#c2'), sx: 70,  sy: -18, rs: 26,  rot: 4,  ox: 30,  oy: -12 },
    { el: $('#c3'), sx: -60, sy: 65,  rs: -30, rot: -8, ox: -28, oy: 16 },
    { el: $('#c4'), sx: 62,  sy: 72,  rs: 22,  rot: 7,  ox: 30,  oy: 18 }
  ];

  const pains = [$('#p1'), $('#p2'), $('#p3'), $('#p4')];

  const chipStarts = [
    { sx: -38, sy: -26, r: -12 }, { sx: 34,  sy: -28, r: 9 },
    { sx: -44, sy: 8,   r: 6 },   { sx: 42,  sy: 12,  r: -8 },
    { sx: -26, sy: 30,  r: -14 }, { sx: 27,  sy: 32,  r: 10 },
    { sx: -9,  sy: -36, r: 4 },   { sx: 11,  sy: 36,  r: -6 }
  ];
  const chips = Array.from(root.querySelectorAll('.chip'));

  /* rect.top and innerHeight are both on-screen px; offsetHeight is not — it
     is the unscaled layout height, which under the tablet-landscape `zoom`
     band is 1/--tz times larger. Mixing the two made the track look longer
     than it really is, so progress lagged the scroll and every reveal fired
     late. Converting the height to screen px fixes that, and also absorbs
     iOS Safari's vh/innerHeight gap for free: a real iPad reports 100vh as
     763px while innerHeight is 688px, and the rendered height already
     accounts for whichever one CSS used. Same pattern the services section
     uses in HomePage.jsx. */
  const progress = (el) => {
    const rect = el.getBoundingClientRect();
    const total = el.offsetHeight * zoomFactor() - window.innerHeight;
    if (total <= 0) return 0;
    return clamp(-rect.top / total, 0, 1);
  };

  const fadeRise = (el, t, rise) => {
    el.style.opacity = t;
    el.style.transform = 'translate(-50%, ' + ((1 - t) * (rise || 30)) + 'px)';
  };

  const updateHero = () => {
    if (!heroQuote) return;
    // same drift as the prototype, but relative to the section (it no
    // longer sits at the top of the page)
    const rect = storyHero.getBoundingClientRect();
    const hp = clamp(-rect.top / window.innerHeight, 0, 1);
    heroQuote.style.transform = 'translateY(' + (hp * 60) + 'px) rotate(' + (hp * -8) + 'deg)';
    heroQuote.style.opacity = 1 - hp * 0.6;
    scrollCue.style.opacity = Math.max(0, 0.8 - hp * 2.5);
  };

  const updateRoutine = (p) => {
    fadeRise($('#routine-title'), easeOut(seg(p, 0, 0.06)) * (1 - seg(p, 0.8, 0.88)));

    const scatter = easeOut(seg(p, 0.88, 1));
    for (let i = 0; i < 4; i++) {
      const c = cards[i];
      const a = 0.08 + i * 0.17;
      const t = easeOut(seg(p, a, a + 0.13));
      // gentle bob + sway while the pile sits on screen, so it never feels frozen
      const wob = Math.sin(p * 9.4 + i * 1.7) * 0.6 * t;
      const tx = c.sx * (1 - t) + c.ox * scatter;
      const ty = c.sy * (1 - t) + c.oy * scatter + wob;
      const rr = c.rot + c.rs * (1 - t) + c.rs * 0.4 * scatter + Math.sin(p * 9.4 + i * 2.3) * 1.2 * t;
      c.el.style.opacity = t * (1 - scatter * 0.8);
      c.el.style.transform = 'translate(' + tx + 'vw, ' + ty + 'vh) rotate(' + rr + 'deg)';
    }

    fadeRise($('#beat1'), easeOut(seg(p, 0.78, 0.85)) * (1 - seg(p, 0.86, 0.91)));
    fadeRise($('#beat2'), easeOut(seg(p, 0.9, 0.95)));
    // marker line under "fragmented mess" sweeps in left-to-right
    beat2Em.style.setProperty('--u', easeOut(seg(p, 0.95, 1)));
  };

  const updateProvider = (p) => {
    fadeRise($('#flip-label'), easeOut(seg(p, 0.02, 0.09)), 20);
    fadeRise($('#provider-title'), easeOut(seg(p, 0.08, 0.17)));
    fadeRise($('#provider-sub'), easeOut(seg(p, 0.16, 0.24)), 20);
    for (let i = 0; i < 4; i++) {
      const a = 0.26 + i * 0.12;
      const t = easeOut(seg(p, a, a + 0.09));
      pains[i].style.opacity = t;
      pains[i].style.transform = 'translateX(' + ((1 - t) * -40) + 'px)';
      // the red cross spins in and pops slightly past full size
      const x = pains[i].querySelector('.x');
      x.style.transform = 'scale(' + (0.4 + 0.6 * easeOutBack(t)) + ') rotate(' + ((1 - t) * -90) + 'deg)';
    }
    fadeRise($('#tools-line'), easeOut(seg(p, 0.72, 0.82)));
    // yellow highlight sweeps across "some other industry", then the text flips to ink
    const u = easeOut(seg(p, 0.84, 0.96));
    toolsEm.style.setProperty('--u', u);
    toolsEm.classList.toggle('lit', u > 0.55);
  };

  const updateResolve = (p) => {
    fadeRise($('#resolve-title'), easeOut(seg(p, 0.5, 0.62)));

    const conv = smooth(seg(p, 0.05, 0.48));
    const gone = seg(p, 0.38, 0.5);
    // vw/vh written from JS need the correction the CSS gets from --vfix:
    // `zoom` does not scale viewport units, so inside the tablet band the
    // chips would scatter --tz tighter than on a 1440 desktop.
    const vs = 1 / zoomFactor();
    for (let i = 0; i < chips.length; i++) {
      const s = chipStarts[i];
      const ap = seg(p, i * 0.008, 0.08 + i * 0.008);
      const tx = s.sx * (1 - conv) * vs;
      const ty = s.sy * (1 - conv) * vs;
      chips[i].style.opacity = ap * (1 - gone);
      chips[i].style.transform = 'translate(calc(-50% + ' + tx + 'vw), calc(-50% + ' + ty + 'vh)) rotate(' + (s.r * (1 - conv)) + 'deg) scale(' + (0.5 + 0.5 * easeOutBack(ap)) + ')';
    }

    const tc = easeOut(seg(p, 0.4, 0.56));
    const card = $('#app-card');
    // 620 is a height on the 1440 design, so inside the tablet band's zoom
    // the viewport is measured in design px first.
    const isShort = window.innerHeight / zoomFactor() < 620;
    // offsetHeight rather than a rect because the card already carries a
    // scale() and a rect would feed its own output back in; it still has to
    // be lifted into screen px to divide an innerHeight by it, or the card
    // lands ~22% oversized inside the zoomed band.
    const fit = Math.min(
      1,
      (window.innerHeight * (isShort ? 0.54 : 0.66)) / (card.offsetHeight * zoomFactor())
    );
    card.style.opacity = tc;
    card.style.transform = 'translate(-50%, ' + (isShort ? -58 : -50) + '%) scale(' + (fit * (0.55 + 0.45 * tc)) + ')';

    // card interior wakes up piece by piece once the card has landed
    let t2;
    for (let i2 = 0; i2 < tags.length; i2++) {
      t2 = seg(p, 0.56 + i2 * 0.025, 0.62 + i2 * 0.025);
      tags[i2].style.opacity = t2;
      tags[i2].style.transform = 'scale(' + (0.5 + 0.5 * easeOutBack(t2)) + ')';
    }
    for (let i2 = 0; i2 < promiseRows.length; i2++) {
      const a2 = 0.6 + i2 * 0.055;
      t2 = easeOut(seg(p, a2, a2 + 0.07));
      promiseRows[i2].style.opacity = t2;
      promiseRows[i2].style.transform = 'translateX(' + ((1 - t2) * -14) + 'px)';
      ticks[i2].style.transform = 'scale(' + (0.2 + 0.8 * easeOutBack(seg(p, a2 + 0.02, a2 + 0.09))) + ')';
    }
    // paw gives a little wag as the story resolves (the current app-card
    // artwork has no .paw element — only the legacy markup does)
    if (paw) {
      const wag = seg(p, 0.62, 0.95);
      paw.style.transform = 'rotate(' + (Math.sin(wag * Math.PI * 3) * 10 * (1 - wag)) + 'deg)';
    }

    fadeRise($('#resolve-para'), easeOut(seg(p, 0.66, 0.78)), 24);
  };

  let ticking = false;
  const render = () => {
    ticking = false;
    updateHero();
    updateRoutine(progress(chRoutine));
    updateProvider(progress(chProvider));
    updateResolve(progress(chResolve));
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(render);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  render();

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}
