/**
 * Community preview cards: stick in once a quarter of the board is on screen.
 *
 * @param {HTMLElement} el  .comm-preview__cards
 */
export function initCommunityStick(el) {
  const stick = () => el.classList.add('comm-preview__cards--stuck');
  if (typeof IntersectionObserver === 'undefined') {
    stick();
    return undefined;
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        stick();
        observer.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  observer.observe(el);
  return () => observer.disconnect();
}

/**
 * Community preview cards: pin-and-dangle spring physics. Each card hangs
 * from a pin and idles back toward its own rest angle (spring), can be dragged
 * around that pin with the pointer, and gets jostled by scroll acceleration —
 * flicking the "corkboard" jitters every pinned card. Per-card rest angle and
 * spring constants are data attributes on each card.
 *
 * @param {HTMLElement} el  .comm-preview__cards
 */
export function initCommunityPins(el) {
  const cards = Array.from(el.querySelectorAll('.comm-preview__card'));
  if (!cards.length) return undefined;

  const DEG = Math.PI / 180;
  const MAX_ANGLE = 80 * DEG;
  const SCROLL_COUPLING = 0.00045; // how strongly scroll acceleration jostles the pins
  const MAX_SCROLL_TORQUE = 9;     // clamp so a big scroll jump can't spin it out

  const pins = cards.map((card, i) => ({
    card,
    restAngle: Number(card.dataset.pinRest) * DEG,
    stiffness: Number(card.dataset.pinStiffness),
    damping: Number(card.dataset.pinDamping),
    scrollMult: Number(card.dataset.pinScroll),
    angle: 0,
    angularVel: 0,
    dragging: false,
    lastDragTime: 0,
  }));

  const pivotOf = (card) => {
    const r = card.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top };
  };

  const angleFromPointer = (card, e) => {
    const p = pivotOf(card);
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    const a = Math.atan2(dx, dy);
    return Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, a));
  };

  const cleanups = [];

  pins.forEach((state) => {
    const { card } = state;

    const onPointerDown = (e) => {
      state.dragging = true;
      state.lastDragTime = performance.now();
      card.setPointerCapture(e.pointerId);
      card.style.cursor = 'grabbing';
      e.preventDefault();
    };
    const onPointerMove = (e) => {
      if (!state.dragging) return;
      const now = performance.now();
      const dt = Math.max((now - state.lastDragTime) / 1000, 1 / 120);
      const newAngle = angleFromPointer(card, e);
      state.angularVel = (newAngle - state.angle) / dt;
      state.angle = newAngle;
      state.lastDragTime = now;
    };
    const release = () => {
      if (!state.dragging) return;
      state.dragging = false;
      card.style.cursor = 'grab';
    };

    card.addEventListener('pointerdown', onPointerDown);
    card.addEventListener('pointermove', onPointerMove);
    card.addEventListener('pointerup', release);
    card.addEventListener('pointercancel', release);

    cleanups.push(() => {
      card.removeEventListener('pointerdown', onPointerDown);
      card.removeEventListener('pointermove', onPointerMove);
      card.removeEventListener('pointerup', release);
      card.removeEventListener('pointercancel', release);
    });
  });

  let lastTime = null;
  let prevScrollY = null;
  let prevScrollVel = 0;
  let scrollTorque = 0;
  let raf;

  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    if (lastTime === null) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 1 / 30);
    lastTime = now;

    // Scrolling accelerates/decelerates the "board" — that acceleration
    // jostles every pinned card, same as flicking a corkboard would.
    const scrollY = window.scrollY || window.pageYOffset || 0;
    if (prevScrollY === null) prevScrollY = scrollY;
    if (dt > 0) {
      const scrollVel = (scrollY - prevScrollY) / dt;
      const scrollAccel = (scrollVel - prevScrollVel) / dt;
      scrollTorque = Math.max(-MAX_SCROLL_TORQUE, Math.min(MAX_SCROLL_TORQUE, scrollAccel * SCROLL_COUPLING));
      prevScrollVel = scrollVel;
    }
    prevScrollY = scrollY;

    pins.forEach((state) => {
      if (!state.dragging) {
        const displacement = state.angle - state.restAngle;
        const angularAcc = -state.stiffness * Math.sin(displacement) - state.damping * state.angularVel + scrollTorque * state.scrollMult;
        state.angularVel += angularAcc * dt;
        state.angle += state.angularVel * dt;
      }
      state.card.style.transform = `rotate(${state.angle / DEG}deg)`;
    });
  };

  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    cleanups.forEach((fn) => fn());
  };

}
