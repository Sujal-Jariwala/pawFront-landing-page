/**
 * Never rest on the teal screen.
 *
 * The homepage's phone hero hands over to "are you a…" through a full teal
 * screen (the wash, --hm-wash in HomePage.css). The page may pass through it
 * but never stops in it: a scroll that would come to rest inside is carried on
 * to the end it was heading for — section two going down, the hero going up.
 * A scroll that clears the wash by itself is never touched.
 *
 * This holds the rule and nothing else. The two engines in SmoothScroll.js
 * own the scroll position; they ask `take` where a scroll would end, and while
 * `carrying` they write out what `step` gives them. On every page without the
 * hero, and above 768px, there is no zone and it all answers no.
 */

// ms for a carry: next to nothing left to go, and the whole wash.
const CARRY_MS = [350, 900];
// Px back the other way before a scroll counts as having turned round, so the
// small roll of a lifting thumb can't send the page the wrong way.
const TURN = 6;
// How long the page has to sit still before a stop neither engine made (a
// reload mid-wash, a jump, the keyboard) counts as resting.
const IDLE_MS = 140;

export function createWashRule() {
  const section = document.querySelector('[data-hero-mobile]');
  const frame = section?.firstElementChild;
  const phoneMq = window.matchMedia('(max-width: 768px)');

  let zone = null; // { top, bottom }: the hero at rest, the teal fully gone
  let carry = null; // { from, to, v0, ms, start }
  let heading = 0; // 1 down, -1 up, 0 not known yet
  let turnY = 0; // furthest scroll reached in `heading`
  let idleTimer = 0;

  const inside = (y) => zone !== null && y > zone.top && y < zone.bottom;

  return {
    inside,
    carrying: () => carry !== null,
    cancel: () => { carry = null; },

    /** Re-read the zone. `limit` is the furthest the page can scroll. */
    measure(limit) {
      zone = null;
      if (!frame || !phoneMq.matches) return;
      const box = section.getBoundingClientRect();
      const top = Math.max(0, Math.round(box.top + window.scrollY));
      // Rounded up: a fraction short would leave the last trace of teal on.
      const end = box.bottom + window.scrollY - frame.getBoundingClientRect().height;
      const bottom = Math.min(limit, Math.ceil(end));
      if (bottom > top) zone = { top, bottom };
    },

    /** A new gesture starts at `y`, going `way` if that is already known. */
    aim(y, way = 0) {
      turnY = y;
      if (way) heading = way;
    },

    /** The page is now at `y`: keep up with which way it is going. */
    track(y) {
      const moved = y - turnY;
      if (zone && y <= zone.top) heading = 1; // leaving the hero is forward
      else if (zone && y >= zone.bottom) heading = -1; // leaving section two is back
      else if (moved * heading <= 0) {
        if (Math.abs(moved) < (heading ? TURN : 1)) return;
        heading = Math.sign(moved);
      }
      turnY = y;
    },

    /**
     * Left alone, the page at `y` moving at `velocity` (px/s) stops at `rest`.
     * If that is inside the wash, set up the carry out of it and answer true.
     */
    take(y, velocity, rest) {
      if (!inside(rest)) return false;
      let way = Math.sign(rest - y) || heading;
      // Nothing to go on (a reload restored mid-wash): the nearest end.
      if (!way) way = y - zone.top < zone.bottom - y ? -1 : 1;

      const to = way > 0 ? zone.bottom : zone.top;
      const distance = Math.abs(to - y);
      const share = Math.min(1, distance / (zone.bottom - zone.top));
      const v0 = Math.max(0, velocity * way);
      let ms = CARRY_MS[0] + (CARRY_MS[1] - CARRY_MS[0]) * share;
      // Past this the curve in `step` would overshoot and come back.
      if (v0 > 0) ms = Math.min(ms, (3000 * distance) / v0);

      carry = { from: y, to, v0: v0 * way, ms, start: 0 };
      heading = way;
      return true;
    },

    /**
     * Where the carry has the page at `now`. A cubic that leaves at exactly the
     * speed the page already had and arrives at zero, so there is no seam.
     * Ends itself on arrival.
     */
    step(now) {
      if (!carry.start) carry.start = now - 1000 / 60;
      const { from, to, v0, ms, start } = carry;
      const t = Math.min(1, (now - start) / ms);
      if (t >= 1) {
        carry = null;
        return to;
      }
      return from + (to - from) * t * t * (3 - 2 * t) + v0 * (ms / 1000) * t * (1 - t) * (1 - t);
    },

    /** Call `settle` once the page has been still for a moment. */
    whenIdle(settle) {
      clearTimeout(idleTimer);
      if (zone) idleTimer = setTimeout(settle, IDLE_MS);
    },
  };
}
