/* Animated version of the static dot art the mockup cards used to carry as a
   background image (assets/images/bg.png): a staggered grid of dots that
   idle-bob in place and fade out radially from the phone, plus a yellow ripple
   that fires from behind the phone whenever the active feature changes.

   Grid geometry matches the Figma node the original art was exported from
   (2146:23515): 4px dots on a 30x30 grid, odd rows offset by half a step,
   grey ramping from 77 at the core to 216 at the edges. The opacity ramp
   (CORE_INK / FALLOFF) is fitted to the old bg.png — its dot cores composite
   to 88/255 grey at the centre and 245/255 at the corners. */

const SPACING = 30;
const DOT_R = 2;
const CORE = 77;
const EDGE = 216;
const CORE_INK = 0.655;
const FALLOFF = 1.36;

// Ripple shape — a 46px-wide band travelling outward at 380px/s, gone in 1.3s.
const RIPPLE_SPEED = 380;
const RIPPLE_BAND = 46;
const RIPPLE_LIFE = 1.3;
const RIPPLE_RGB = '255,230,81';

/**
 * @param {HTMLCanvasElement} canvas
 * @returns {{ ripple: () => void }}
 */
function initDotPattern(canvas) {
  let ripplesList = [];

  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let dots = [];
  let width = 0;
  let height = 0;
  let frameId = null;
  let visible = true;

  const build = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height / 2;
    const maxDist = Math.hypot(width, height) / 2;

    dots = [];
    let row = 0;
    for (let y = SPACING / 2; y < height; y += SPACING, row += 1) {
      const xOffset = row % 2 === 1 ? SPACING / 2 : 0;
      for (let x = SPACING / 2 + xOffset; x < width; x += SPACING) {
        const t = Math.min(1, Math.hypot(x - cx, y - cy) / maxDist);
        const grey = Math.round(CORE + (EDGE - CORE) * t);
        dots.push({
          x,
          y,
          dist: Math.hypot(x - cx, y - cy),
          rgb: `${grey},${grey},${grey}`,
          // Alpha that lands this dot's grey on the sampled ink curve.
          alpha: Math.min(1, (CORE_INK * (1 - t) ** FALLOFF * 255) / (255 - grey)),
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 0.4,
        });
      }
    }
  };

  const draw = now => {
    const t = now / 1000;
    const ripples = ripplesList;

    ctx.clearRect(0, 0, width, height);

    for (const d of dots) {
      const bob = reduceMotion ? 0 : Math.sin(t * d.speed + d.phase) * 1.3;
      let r = DOT_R;
      let alpha = d.alpha;
      let rgb = d.rgb;

      for (const rip of ripples) {
        const elapsed = (now - rip) / 1000;
        const diff = Math.abs(d.dist - elapsed * RIPPLE_SPEED);
        if (diff < RIPPLE_BAND) {
          const boost = (1 - diff / RIPPLE_BAND) * Math.max(0, 1 - elapsed / 1.2);
          r = Math.max(r, DOT_R + boost * 3);
          alpha = Math.min(1, alpha + boost * 0.85);
          rgb = RIPPLE_RGB;
        }
      }

      ctx.beginPath();
      ctx.fillStyle = `rgba(${rgb},${alpha})`;
      ctx.arc(d.x, d.y + bob, r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (ripples.length) {
      ripplesList = ripples.filter(rip => (now - rip) / 1000 < RIPPLE_LIFE);
    }
  };

  const loop = now => {
    draw(now);
    frameId = requestAnimationFrame(loop);
  };

  const start = () => {
    if (frameId === null) frameId = requestAnimationFrame(loop);
  };

  const stop = () => {
    if (frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }
  };

  build();

  if (reduceMotion) {
    // One static pass — same grid, no bob, no ripple.
    draw(performance.now());
  } else {
    start();
  }

  // Only animate while the card is on screen.
  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (reduceMotion) return;
      if (visible) start();
      else stop();
    },
    { threshold: 0 }
  );
  io.observe(canvas);

  const ro = new ResizeObserver(() => {
    build();
    if (reduceMotion || !visible) draw(performance.now());
  });
  ro.observe(canvas.parentElement);

  return {
    // Every change of the active feature sends a ripple out from behind the phone.
    ripple: () => ripplesList.push(performance.now()),
  };
}

document.querySelectorAll('[data-dot-pattern]').forEach((canvas) => {
  const field = initDotPattern(canvas);
  canvas.addEventListener('ripple', () => field.ripple());
});
