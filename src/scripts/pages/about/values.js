import { zoomFactor } from '../../core/zoom.js';

/**
 * "What we stand for" sticky scroll story: the section pins while the four
 * value cards slide in from alternating sides. Static on phones.
 *
 * @param {HTMLElement} chapter  .au-values-chapter
 */
export function initAboutValues(chapter) {
  const title = chapter.querySelector('.au-values-title');
  const cards = Array.from(chapter.querySelectorAll('.au-value-card'));
  const targets = [title, ...cards];
  const dirs = [-1, 1, -1, 1]; /* left / right / left / right */

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 768px)');

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const setStatic = (on) => {
    chapter.classList.toggle('static', on);
    if (on) {
      targets.forEach((el) => {
        el.style.opacity = '';
        el.style.transform = '';
      });
    }
  };

  if (reduced.matches) {
    setStatic(true);
    return undefined;
  }

  let ticking = false;
  const render = () => {
    ticking = false;
    if (mobile.matches) return;

    const rect = chapter.getBoundingClientRect();
    // Screen px on both sides — see the note on progress() above.
    const total = chapter.offsetHeight * zoomFactor() - window.innerHeight;
    const p = total > 0 ? clamp(-rect.top / total, 0, 1) : 1;

    const t0 = easeOut(seg(p, 0, 0.1));
    title.style.opacity = t0;
    title.style.transform = `translateY(${(1 - t0) * 40}px)`;

    for (let i = 0; i < cards.length; i += 1) {
      const a = 0.12 + i * 0.17;
      const t = easeOut(seg(p, a, a + 0.16));
      cards[i].style.opacity = t;
      cards[i].style.transform = `translateX(${dirs[i] * (1 - t) * 60}vw) rotate(${dirs[i] * (1 - t) * 4}deg)`;
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(render);
    }
  };
  const onLayoutChange = () => {
    setStatic(mobile.matches);
    if (!mobile.matches) onScroll();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  mobile.addEventListener('change', onLayoutChange);
  onLayoutChange();

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    mobile.removeEventListener('change', onLayoutChange);
  };
}
