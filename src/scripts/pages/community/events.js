import { zoomFactor } from '../../core/zoom.js';

/**
 * Events row. The arrows, the dots, a click on a side card, a swipe, a mouse
 * drag or ← / → step through the categories, and the row slides to centre
 * the chosen one; the CSS shrinks the rest to the 398/512 peek size. The
 * row's offset is the one thing CSS cannot know, so it is measured from
 * layout values (offsetLeft / clientWidth), which the band's #root zoom
 * leaves alone.
 *
 * Autoplay: the active dot fills over --ev-hold and the next card comes in
 * when it is full, back to the first after the last. Pausing the fill pauses
 * the carousel — off screen, and while a mouse rests on the cards. Any change
 * mounts a fresh fill, so a tap, swipe or arrow gets a full hold.
 *
 * @param {HTMLElement} track  .comm-events-track
 * @param {{ isDesktop: boolean }} options
 */
export function initEvents(track, { isDesktop }) {
  const carousel = track.querySelector('.comm-events');
  const stage = track.querySelector('.comm-events__viewport');
  const row = track.querySelector('.comm-events__row');
  const cards = Array.from(row.querySelectorAll('.comm-events__card'));
  const dots = Array.from(track.querySelectorAll('.comm-events__dot'));
  const prev = track.querySelector('.comm-events__arrow--prev');
  const next = track.querySelector('.comm-events__arrow--next');
  const status = track.querySelector('.comm-events__status');
  const count = cards.length;

  // Desktop holds each card 1.5s; phones use the shared 3s hold and a 0.6s
  // card change (twice the desktop's 0.3s --ev-dur).
  if (isDesktop) {
    carousel.style.setProperty('--ev-hold', '1500ms');
    carousel.style.removeProperty('--ev-dur');
  } else {
    carousel.style.setProperty('--ev-hold', '3000ms');
    carousel.style.setProperty('--ev-dur', '600ms');
  }

  let active = 0;
  let rowX = 0; // the row's resting offset, so a drag can move it from there
  let inView = false;
  let hovered = false;

  const place = () => {
    const card = cards[active];
    const centre = card.offsetLeft + card.offsetWidth / 2;
    rowX = stage.clientWidth / 2 - centre;
    row.style.transform = `translate3d(${rowX.toFixed(2)}px, 0, 0)`;
  };

  const paintPlaying = () => carousel.classList.toggle('is-playing', inView && !hovered);

  const advance = () => show((active + 1) % count);

  const paint = () => {
    cards.forEach((card, i) => {
      card.classList.toggle('comm-events__card--active', i === active);
      if (i === active) card.removeAttribute('aria-hidden');
      else card.setAttribute('aria-hidden', 'true');
    });
    dots.forEach((dot, i) => {
      const isActive = i === active;
      dot.classList.toggle('comm-events__dot--active', isActive);
      if (isActive) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
      dot.querySelector('.comm-events__dot-fill')?.remove();
      if (isActive) {
        const fill = document.createElement('span');
        fill.className = 'comm-events__dot-fill';
        fill.setAttribute('aria-hidden', 'true');
        fill.addEventListener('animationend', advance);
        dot.append(fill);
      }
    });
    prev.disabled = active === 0;
    next.disabled = active === count - 1;
    status.textContent = `${cards[active].dataset.label}, ${active + 1} of ${count}`;
  };

  function show(index) {
    active = Math.max(0, Math.min(count - 1, index));
    paint();
    place();
  }

  /* Mouse drag: the row follows the pointer 1:1 (no transition) and, on
     release, a pull of more than 60px steps one card that way; anything
     shorter springs back. A drag swallows the click that ends it, so letting
     go over a side card does not also select it. */
  const drag = { startX: 0, dx: 0, moved: false, endedAt: 0 };
  const onPointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag.startX = event.clientX;
    drag.dx = 0;
    drag.moved = false;
    row.style.transition = 'none';

    // On the window rather than with pointer capture: capture would retarget
    // the click that ends a plain press, and clicking a side card relies on
    // that click reaching the card.
    const move = (ev) => {
      drag.dx = (ev.clientX - drag.startX) / zoomFactor(); // screen px → layout px
      if (Math.abs(drag.dx) > 4) drag.moved = true;
      row.style.transform = `translate3d(${(rowX + drag.dx).toFixed(2)}px, 0, 0)`;
    };
    const end = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      drag.endedAt = performance.now();
      row.style.transition = '';
      row.style.transform = `translate3d(${rowX.toFixed(2)}px, 0, 0)`;
      if (drag.dx <= -60) show(active + 1);
      else if (drag.dx >= 60) show(active - 1);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  };

  // Only the click that ends a drag is swallowed; a later click goes through.
  const onClickCapture = (event) => {
    if (drag.moved && performance.now() - drag.endedAt < 250) {
      event.stopPropagation();
      event.preventDefault();
    }
    drag.moved = false;
  };

  const onStageClick = (event) => {
    const card = event.target.closest('.comm-events__card');
    if (!card) return;
    const index = cards.indexOf(card);
    if (index !== active) show(index);
  };

  const onControlsClick = (event) => {
    const step = event.target.closest('[data-step]');
    if (step) {
      show(active + Number(step.dataset.step));
      return;
    }
    const dot = event.target.closest('.comm-events__dot');
    if (dot) show(dots.indexOf(dot));
  };

  const onPointerEnter = (event) => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    paintPlaying();
  };
  const onPointerLeave = (event) => {
    if (event.pointerType !== 'mouse') return;
    hovered = false;
    paintPlaying();
  };
  const onDragStart = (event) => event.preventDefault();

  let touchX = 0;
  const onTouchStart = (event) => {
    touchX = event.changedTouches[0].clientX;
  };
  const onTouchEnd = (event) => {
    const dx = event.changedTouches[0].clientX - touchX;
    if (dx <= -40) show(active + 1);
    if (dx >= 40) show(active - 1);
  };

  /* ← / → step through the categories while the carousel is on screen,
     unless the reader is typing somewhere. */
  let keysOnScreen = false;
  const onKey = (event) => {
    if (!keysOnScreen || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const el = event.target;
    if (el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    event.preventDefault();
    show(active + (event.key === 'ArrowRight' ? 1 : -1));
  };

  const playObserver = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      paintPlaying();
    },
    { threshold: 0.4 }
  );
  const keyObserver = new IntersectionObserver(
    ([entry]) => {
      keysOnScreen = entry.isIntersecting;
    },
    { threshold: 0.35 }
  );
  playObserver.observe(track);
  keyObserver.observe(track);

  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointerenter', onPointerEnter);
  stage.addEventListener('pointerleave', onPointerLeave);
  stage.addEventListener('click', onClickCapture, true);
  stage.addEventListener('click', onStageClick);
  stage.addEventListener('dragstart', onDragStart);
  stage.addEventListener('touchstart', onTouchStart, { passive: true });
  stage.addEventListener('touchend', onTouchEnd);
  track.querySelector('.comm-events__controls').addEventListener('click', onControlsClick);
  window.addEventListener('keydown', onKey);
  window.addEventListener('resize', place);

  show(0);

  return () => {
    playObserver.disconnect();
    keyObserver.disconnect();
    stage.removeEventListener('pointerdown', onPointerDown);
    stage.removeEventListener('pointerenter', onPointerEnter);
    stage.removeEventListener('pointerleave', onPointerLeave);
    stage.removeEventListener('click', onClickCapture, true);
    stage.removeEventListener('click', onStageClick);
    stage.removeEventListener('dragstart', onDragStart);
    stage.removeEventListener('touchstart', onTouchStart);
    stage.removeEventListener('touchend', onTouchEnd);
    track.querySelector('.comm-events__controls').removeEventListener('click', onControlsClick);
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', place);
  };
}
