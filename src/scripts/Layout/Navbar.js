/* Why JS: the capsule's size and position come from the measured link
   (labels change width with the late webfonts), the
   bar hides by scroll direction, and the phone menu's pill slides to the
   tapped row before the page changes. The motion itself is CSS. */

/* Half the horizontal overhang of the selected capsule past its label — the
   designed 139px capsule around a 111px label (Figma 2841:11873). */
const CAPSULE_PAD = 14;
/* The capsule's designed height inside the designed pill (60 tall, capsule
   53), applied as a ratio so the shorter tablet pill keeps the same inset. */
const PILL_HEIGHT = 60;
const CAPSULE_HEIGHT = 53;

/* Auto-hide tuning. Distances are cumulative travel in one direction, so a
   slow drag still trips them and momentum jitter doesn't flicker the bar.
   Revealing is far cheaper than hiding. */
const TOP_ZONE = 80;
const HIDE_AFTER = 80;
const REVEAL_AFTER = 24;

/* Phone menu: after a tap the white pill slides to the chosen row, and the
   page changes once it has arrived. */
const MENU_NAV_DELAY = 320;

const nav = document.querySelector('[data-navbar]');

if (nav) {
  const rail = nav.querySelector('.navbar-rail');
  const pill = nav.querySelector('[data-nav-pill]');
  const capsule = nav.querySelector('[data-nav-capsule]');
  const items = Array.from(nav.querySelectorAll('[data-nav-item]')); // brand first
  const toggle = nav.querySelector('[data-nav-toggle]');
  const overlay = nav.querySelector('[data-nav-overlay]');
  const menu = nav.querySelector('[data-nav-menu]');
  const menuPill = nav.querySelector('[data-nav-menu-pill]');
  const menuRows = Array.from(nav.querySelectorAll('[data-nav-menu-row]'));
  const menuLinks = Array.from(nav.querySelectorAll('[data-nav-menu-link]'));

  const currentIndex = items.findIndex((el) => el.classList.contains('active'));
  let isMenuOpen = false;
  let menuPicked = null;

  /* ── Capsule ─────────────────────────────────────────────────────────── */
  const measure = () => {
    const el = items[currentIndex];
    const pillBox = pill.getBoundingClientRect();
    const itemBox = el?.getBoundingClientRect();

    /* No current item (Legal, Help), or below 768px where the link row is
       display:none and measures 0×0: nothing to mark, so the capsule hides. */
    if (!itemBox?.width) {
      capsule.classList.remove('is-visible');
      return;
    }

    const isBrand = currentIndex === 0;
    const pad = isBrand ? 0 : CAPSULE_PAD;
    const left = itemBox.left - pillBox.left - pad;
    const width = itemBox.width + pad * 2;
    const height = isBrand
      ? itemBox.height
      : pillBox.height * (CAPSULE_HEIGHT / PILL_HEIGHT);

    capsule.style.transform = `translate(${left}px, -50%)`;
    capsule.style.width = `${width}px`;
    capsule.style.height = `${height}px`;
    capsule.classList.add('is-visible');
  };

  /* ── Phone menu ──────────────────────────────────────────────────────── */
  /* The pill hugs the row's label, measured off the link inside the row.
     Placed without a transition as the menu opens, slid when a row is tapped. */
  const placeMenuPill = () => {
    const current = menuPicked ?? currentIndex;
    menuLinks.forEach((el, i) => {
      el.classList.toggle('active', i === current);
      if (i === currentIndex) el.setAttribute('aria-current', 'page');
    });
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

  toggle.addEventListener('click', () => setMenuOpen(!isMenuOpen));
  overlay.addEventListener('click', () => setMenuOpen(false));
  document.addEventListener('keydown', (e) => {
    if (isMenuOpen && e.key === 'Escape') setMenuOpen(false);
  });

  // Phone menu row: slide the pill to it, then follow the link once it has
  // landed. Modified clicks (new tab, …) are left to the browser.
  menuLinks.forEach((el, index) => {
    el.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      menuPicked = index;
      placeMenuPill();
      setTimeout(() => window.location.assign(el.href), MENU_NAV_DELAY);
    });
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

  measure();
  placeMenuPill();
  // Turn the capsule's transition on only after it is in place, so it
  // appears on the current link instead of sliding in from the pill's edge.
  requestAnimationFrame(() => capsule.classList.add('is-ready'));
}
