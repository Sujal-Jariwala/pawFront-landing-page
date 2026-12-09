/**
 * Navigation pill + phone menu.
 *
 * The <nav> is persisted across client-side navigation, so this binds once and
 * re-syncs its active state on every `astro:page-load` — which is what lets
 * the selected capsule slide from the old page's item to the new one.
 */
import { navigate } from 'astro:transitions/client';
import { zoomFactor } from '../core/zoom.js';

/* Half the horizontal overhang of the selected capsule past its label — the
   designed 139px capsule around a 111px label (Figma 2841:11873). */
const CAPSULE_PAD = 14;
/* The capsule's designed height inside the designed pill (60 tall, capsule
   53), applied as a ratio so the shorter tablet pill keeps the same inset. */
const PILL_HEIGHT = 60;
const CAPSULE_HEIGHT = 53;
/* Just past --dur-md (520ms), the longest layout transition the capsule has
   to track while it slides. */
const SETTLE_MS = 600;

/* Auto-hide tuning. Distances are cumulative travel in one direction, so a
   slow drag still trips them and momentum jitter doesn't flicker the bar.
   Revealing is far cheaper than hiding. */
const TOP_ZONE = 80;
const HIDE_AFTER = 80;
const REVEAL_AFTER = 24;

/* Phone menu: after a tap the white pill slides to the chosen row, and the
   page changes once it has arrived. */
const MENU_NAV_DELAY = 320;

/* Order shared by the capsule (0 = brand) and the phone menu rows. */
const ROUTES = ['/', '/pet-parents', '/service-provider', '/community'];

const nav = document.querySelector('[data-navbar]');

if (nav) {
  const rail = nav.querySelector('.navbar-rail');
  const pill = nav.querySelector('[data-nav-pill]');
  const capsule = nav.querySelector('[data-nav-capsule]');
  const items = ROUTES.map((path) => nav.querySelector(`[data-nav-item="${path}"]`));
  const dividers = Array.from(nav.querySelectorAll('[data-nav-divider]'));
  const toggle = nav.querySelector('[data-nav-toggle]');
  const overlay = nav.querySelector('[data-nav-overlay]');
  const menu = nav.querySelector('[data-nav-menu]');
  const menuPill = nav.querySelector('[data-nav-menu-pill]');
  const menuRows = Array.from(nav.querySelectorAll('[data-nav-menu-row]'));
  const menuLinks = Array.from(nav.querySelectorAll('[data-nav-menu-link]'));

  let isMenuOpen = false;
  let menuPicked = null;
  let navTimer = 0;
  let targetIndex = -1;
  let settleRaf = 0;

  const routePath = () => location.pathname.replace(/\/$/, '') || '/';

  /* ── Capsule ─────────────────────────────────────────────────────────── */
  const measure = () => {
    const el = targetIndex >= 0 ? items[targetIndex] : null;
    if (!pill || !el) {
      capsule.classList.remove('is-visible');
      return;
    }

    const pillBox = pill.getBoundingClientRect();
    const itemBox = el.getBoundingClientRect();

    /* Below 768px the link row is display:none and measures 0×0 — there is
       nothing to mark, so the capsule hides. */
    if (!itemBox.width) {
      capsule.classList.remove('is-visible');
      return;
    }

    const isBrand = targetIndex === 0;
    const pad = isBrand ? 0 : CAPSULE_PAD;
    // Rects are zoom-scaled under the tablet band; px written back are not.
    const zoom = zoomFactor();
    const left = (itemBox.left - pillBox.left) / zoom - pad;
    const width = itemBox.width / zoom + pad * 2;
    const height = isBrand
      ? itemBox.height / zoom
      : (pillBox.height / zoom) * (CAPSULE_HEIGHT / PILL_HEIGHT);

    capsule.style.transform = `translate(${left}px, -50%)`;
    capsule.style.width = `${width}px`;
    capsule.style.height = `${height}px`;
    capsule.classList.add('is-visible');
  };

  /* The row itself is still moving while the capsule travels (the pill sheds
     its home padding, dividers collapse), so re-measure every frame for the
     length of those transitions. */
  const measureWhileSettling = () => {
    cancelAnimationFrame(settleRaf);
    measure();
    let start = null;
    settleRaf = requestAnimationFrame(function tick(now) {
      if (start === null) start = now;
      measure();
      if (now - start < SETTLE_MS) settleRaf = requestAnimationFrame(tick);
    });
  };

  /* ── Active state, from the URL ──────────────────────────────────────── */
  const syncActive = () => {
    const path = routePath();
    const activeIndex = ROUTES.indexOf(path) - 1; // index within the link row
    const isHome = path === '/';
    targetIndex = isHome ? 0 : activeIndex >= 0 ? activeIndex + 1 : -1;

    pill.classList.toggle('nav-pill--home', isHome);
    items.forEach((el, i) => {
      const active = i === targetIndex;
      el.classList.toggle('active', active);
      if (active) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });
    // Divider n sits between links n-1 and n.
    dividers.forEach((d, i) => {
      const n = i + 1;
      d.classList.toggle('is-collapsed', activeIndex === n || activeIndex === n - 1);
    });
    menuLinks.forEach((el, i) => {
      if (i === targetIndex) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });

    measureWhileSettling();
    placeMenuPill();
  };

  /* ── Phone menu ──────────────────────────────────────────────────────── */
  const menuCurrent = () => (menuPicked ?? targetIndex);

  /* The pill hugs the row's label, measured off the button inside the row.
     Placed without a transition as the menu opens, slid when a row is tapped. */
  const placeMenuPill = () => {
    if (!menuPill) return;
    const current = menuCurrent();
    menuLinks.forEach((el, i) => el.classList.toggle('active', i === current));
    const row = current >= 0 ? menuRows[current] : null;
    const el = row?.firstElementChild;
    const instant = menuPicked === null;
    if (instant) menuPill.style.transition = 'none';
    menuPill.style.width = `${el ? el.offsetWidth : 0}px`;
    menuPill.style.height = `${el ? el.offsetHeight : 0}px`;
    menuPill.style.transform = el
      ? `translate(${row.offsetLeft + el.offsetLeft}px, ${row.offsetTop + el.offsetTop}px)`
      : 'none';
    if (instant) {
      void menuPill.offsetWidth; // commit the jump before the transition returns
      menuPill.style.transition = '';
    }
  };

  const setMenuOpen = (open) => {
    isMenuOpen = open;
    if (!open) menuPicked = null;
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    overlay.classList.toggle('active', open);
    menu.classList.toggle('active', open);
    menuLinks.forEach((el) => (open ? el.removeAttribute('tabindex') : el.setAttribute('tabindex', '-1')));
    // The exact literal the scroll engines read as "a panel owns the screen".
    document.body.style.overflow = open ? 'hidden' : 'unset';
    // With the menu open the close button lives in the bar, so it stays put.
    if (open) setHidden(false);
    placeMenuPill();
  };

  const go = (path) => {
    // Already there: the router would re-render the same page; do nothing,
    // as a same-route link always has.
    if (path !== routePath()) navigate(path);
  };

  toggle.addEventListener('click', () => setMenuOpen(!isMenuOpen));
  overlay.addEventListener('click', () => setMenuOpen(false));

  items[0].addEventListener('click', (event) => {
    setMenuOpen(false);
    if (routePath() === '/') event.preventDefault();
  });
  items.slice(1).forEach((el, i) => {
    el.addEventListener('click', () => {
      go(ROUTES[i + 1]);
      setMenuOpen(false);
    });
  });

  // Phone menu row: slide the pill to it, then go once it has landed.
  menuLinks.forEach((el, index) => {
    el.addEventListener('click', () => {
      menuPicked = index;
      placeMenuPill();
      clearTimeout(navTimer);
      navTimer = setTimeout(() => {
        go(ROUTES[index]);
        setMenuOpen(false);
      }, MENU_NAV_DELAY);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (isMenuOpen && e.key === 'Escape') setMenuOpen(false);
  });

  /* ── Hide on the way down, back on the way up ────────────────────────── */
  const setHidden = (hidden) => rail.classList.toggle('is-hidden', hidden);
  let lastY = window.scrollY;
  let travel = 0;
  let queued = false;

  const update = () => {
    queued = false;
    const y = window.scrollY;
    const delta = y - lastY;
    lastY = y;
    if (isMenuOpen) return;

    if (y <= TOP_ZONE) {
      travel = 0;
      setHidden(false);
      return;
    }
    // A reversal restarts the count.
    if (delta > 0 !== travel > 0) travel = 0;
    travel += delta;

    if (travel > HIDE_AFTER) setHidden(true);
    else if (travel < -REVEAL_AFTER) setHidden(false);
  };

  window.addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );

  // Late webfonts change label widths, and resizes shift the row.
  window.addEventListener('resize', measure);
  document.fonts?.ready.then(measure).catch(() => {});

  // Every page (the first included): sync the active item, bring the bar
  // back, and close a menu left open.
  document.addEventListener('astro:page-load', () => {
    lastY = window.scrollY;
    travel = 0;
    setHidden(false);
    if (isMenuOpen) setMenuOpen(false);
    syncActive();
    // Skip the capsule transition on first paint so it appears in place
    // instead of sliding in from the pill's left edge.
    if (!capsule.classList.contains('is-ready')) {
      requestAnimationFrame(() => capsule.classList.add('is-ready'));
    }
  });
}
