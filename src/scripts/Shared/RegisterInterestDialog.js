/**
 * Register Your Interest — the dialog's behaviour.
 *
 * A small state machine over the templates in RegisterInterest.astro:
 *   step        the screen the user asked for ('role' | 'form' | 'done')
 *   renderStep  the screen actually mounted — it lags `step` by one
 *               out-animation so the leaving screen gets to leave.
 * Where a submission goes is ./register-interest-submit.js's business.
 *
 * Loaded on demand by ./RegisterInterest.js, the first time someone heads for
 * a "Register Your Interest" button, so pages don't download it up front.
 */
import { submitRegisterInterest } from '../../lib/register-interest-submit.js';

/** Opens the dialog; `from` names the button's placement (its data-register-interest). */
let openDialog = null;
export const openRegisterInterest = (from) => openDialog?.(from);

/* Must outlast the longest exit transition (the phone sheet's 300ms slide). */
const EXIT_MS = 340;
/* The screen swap: the outgoing screen leaves, then the incoming one arrives
   while the panel resizes. Mirrored in RegisterInterest.css. */
const SWAP_OUT_MS = 170;
const RESIZE_MS = 420;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ERRORS = {
  name: 'Please tell us your name.',
  emailMissing: 'Please add an email so we can reach you.',
  emailInvalid: "That doesn't look like an email address.",
  services: 'Pick at least one service.',
  work: 'Let us know how you work.',
  send: "That didn't go through. Please try again in a moment.",
};

const CONFIRMATIONS = {
  parent: "Thank you. We'll email you when Pawfront opens in your area, with everything you need to get started.",
  provider: "Thank you. We'll email you when Pawfront opens in your area, and we'll help you set up your profile before we go live.",
  both: "Thank you. We'll email you when Pawfront opens in your area, and we'll help you set up your provider profile before we go live.",
  aspiring: "Thank you. We'll email you when Pawfront opens in your area, with everything you need to get started.",
};

const SHARE_TEXT = 'Join me on Pawfront — new clients, bookings, scheduling, payments and messaging in one app.';

const FOCUSABLE_FIRST = 'button:not([disabled]), [href], input:not([disabled]), select, textarea';
const FOCUSABLE_ALL =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const host = document.querySelector('[data-ri-host]');

if (host) {
  const tpl = (name) => host.querySelector(`template[${name}]`).content.firstElementChild;

  let shell = null; // the mounted .ri element, while present
  let panel = null;
  let isOpen = false;
  let source = null;
  let opener = null;
  let exitTimer = 0;
  let swapTimer = 0;
  let focusTimer = 0;

  let state;
  const reset = () => {
    state = {
      step: 'role',
      renderStep: 'role',
      dir: 1, // +1 deeper into the flow, -1 coming back
      swapped: false, // false until the first screen change
      role: null,
      form: { name: '', email: '', phone: '', services: [], work: '' },
      errors: {},
      sending: false,
      sendError: '',
      shareLink: '',
      copied: false,
    };
  };
  reset();

  const isProvider = () => state.role === 'provider' || state.role === 'both';

  /* ── rendering ──────────────────────────────────────────────────────── */
  const flowClass = (leaving) =>
    [
      'ri__flow',
      state.dir > 0 ? 'ri__flow--fwd' : 'ri__flow--back',
      state.swapped ? 'ri__flow--enter' : '',
      leaving ? 'ri__flow--out' : '',
    ]
      .filter(Boolean)
      .join(' ');

  const renderHead = () => {
    const slot = panel.querySelector('.ri__head > :first-child');
    const next = (state.renderStep === 'form' ? tpl('data-ri-back') : tpl('data-ri-mark')).cloneNode(true);
    if (state.renderStep === 'form') {
      next.addEventListener('click', () => goTo('role', -1));
    }
    slot.replaceWith(next);

    const stepIndex = state.renderStep === 'role' ? 0 : state.renderStep === 'form' ? 1 : 2;
    panel.querySelectorAll('.ri__step').forEach((li, i) => {
      li.className = `ri__step${i <= stepIndex ? ' ri__step--on' : ''}${i === stepIndex ? ' ri__step--now' : ''}`;
    });
  };

  const errorLine = (message, id) => {
    const p = tpl('data-ri-error').cloneNode(true);
    if (id) p.id = id;
    p.append(message);
    return p;
  };

  /* Field and group error state, mirrored from state.errors. */
  const paintErrors = (screen) => {
    screen.querySelectorAll('[data-ri-field]').forEach((field) => {
      const key = field.dataset.riField;
      const error = state.errors[key];
      const input = field.querySelector('input');
      field.classList.toggle('ri__field--bad', Boolean(error));
      field.querySelector('.ri__error')?.remove();
      if (error) {
        field.append(errorLine(ERRORS[error], `${input.id}-error`));
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', `${input.id}-error`);
      } else {
        input.removeAttribute('aria-invalid');
        input.removeAttribute('aria-describedby');
      }
    });
    screen.querySelectorAll('[data-ri-group]').forEach((group) => {
      const error = state.errors[group.dataset.riGroup];
      group.classList.toggle('ri__group--bad', Boolean(error));
      group.querySelector(':scope > .ri__error')?.remove();
      if (error) group.append(errorLine(ERRORS[error]));
    });
  };

  const clearError = (key, screen) => {
    if (!state.errors[key]) return;
    delete state.errors[key];
    paintErrors(screen);
  };

  const paintSubmit = (screen) => {
    const button = screen.querySelector('.ri__submit');
    button.disabled = state.sending;
    if (state.sending) {
      button.innerHTML = '<span class="ri__spinner" aria-hidden="true"></span>Sending…';
    } else {
      button.textContent = 'Register my interest';
    }
    const foot = screen.querySelector('.ri__foot');
    foot.querySelector('.ri__error--foot')?.remove();
    if (state.sendError) {
      const p = document.createElement('p');
      p.className = 'ri__error ri__error--foot';
      p.setAttribute('role', 'alert');
      p.textContent = ERRORS[state.sendError];
      foot.prepend(p);
    }
  };

  const buildRole = (screen) => {
    screen.querySelectorAll('[data-ri-role]').forEach((button) => {
      button.addEventListener('click', () => {
        state.role = button.dataset.riRole;
        goTo('form', 1);
      });
    });
  };

  const buildForm = (screen) => {
    if (!isProvider()) screen.querySelectorAll('[data-ri-provider]').forEach((el) => el.remove());

    ['name', 'email', 'phone'].forEach((key) => {
      const input = screen.querySelector(`[name="${key}"]`);
      input.value = state.form[key];
      input.addEventListener('input', () => {
        state.form[key] = input.value;
        clearError(key, screen);
      });
    });

    screen.querySelectorAll('[data-ri-service]').forEach((chip) => {
      const service = chip.dataset.riService;
      const paint = () => {
        const on = state.form.services.includes(service);
        chip.classList.toggle('ri__chip--on', on);
        chip.setAttribute('aria-pressed', String(on));
      };
      paint();
      chip.addEventListener('click', () => {
        const { services } = state.form;
        state.form.services = services.includes(service)
          ? services.filter((s) => s !== service)
          : [...services, service];
        paint();
        clearError('services', screen);
      });
    });

    const picks = Array.from(screen.querySelectorAll('[data-ri-work]'));
    const paintPicks = () =>
      picks.forEach((pick) => {
        const on = state.form.work === pick.dataset.riWork;
        pick.classList.toggle('ri__pick--on', on);
        pick.setAttribute('aria-pressed', String(on));
      });
    paintPicks();
    picks.forEach((pick) =>
      pick.addEventListener('click', () => {
        state.form.work = pick.dataset.riWork;
        paintPicks();
        clearError('work', screen);
      })
    );

    paintErrors(screen);
    paintSubmit(screen);
    screen.addEventListener('submit', (event) => submit(event, screen));
  };

  const buildDone = (screen) => {
    screen.querySelector('[data-ri-confirmation]').textContent = CONFIRMATIONS[state.role] || '';
    paintShare(screen);
  };

  const paintShare = (screen) => {
    const share = screen.querySelector('.ri__share');
    const note = screen.querySelector('[data-ri-share-note]');
    const cta = share.querySelector('[data-ri-get-link]');
    let row = share.querySelector('.ri__link');

    if (state.shareLink) {
      if (!row) {
        row = tpl('data-ri-link').cloneNode(true);
        row.querySelector('.ri__link-copy').addEventListener('click', () => getLink(screen));
        (cta || note).before(row);
      }
      cta?.remove();
      row.querySelector('.ri__link-text').value = state.shareLink;
      row.querySelector('.ri__link-copy').textContent = state.copied ? 'Copied' : 'Copy';
    } else if (cta && !cta.dataset.bound) {
      cta.dataset.bound = 'true';
      cta.addEventListener('click', () => getLink(screen));
    }
    note.textContent = state.copied ? 'Link copied to your clipboard.' : ' ';
  };

  const mountScreen = () => {
    const screen = host.querySelector(`template[data-ri-screen="${state.renderStep}"]`).content.firstElementChild.cloneNode(true);
    screen.className = flowClass(false);
    if (state.renderStep === 'role') buildRole(screen);
    if (state.renderStep === 'form') buildForm(screen);
    if (state.renderStep === 'done') buildDone(screen);

    panel.querySelector(':scope > .ri__flow')?.remove();
    panel.append(screen);
    renderHead();
    // Each screen starts at its own top.
    screen.querySelector('.ri__body')?.scrollTo?.({ top: 0 });
    return screen;
  };

  /* ── screen swap ────────────────────────────────────────────────────── */
  const goTo = (step, dir) => {
    state.dir = dir;
    state.step = step;
    if (state.step === state.renderStep) return;

    // Half one: pin the panel's height and let the outgoing screen leave.
    panel.style.height = `${panel.getBoundingClientRect().height}px`;
    const current = panel.querySelector(':scope > .ri__flow');
    if (current) current.className = flowClass(true);

    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => {
      state.renderStep = state.step;
      state.swapped = true;
      mountScreen();
      resizePanel();
    }, SWAP_OUT_MS);
  };

  /* Half two: resize the panel under the incoming screen. Un-pin, measure,
     re-pin within one frame, then tween to the natural (capped) height. */
  const resizePanel = () => {
    const from = panel.style.height;
    if (!from) return;
    panel.style.height = '';
    const to = panel.offsetHeight;
    panel.style.height = from;
    void panel.offsetHeight;
    requestAnimationFrame(() => {
      panel.style.height = `${to}px`;
    });
    // Released back to auto so the form can still grow natively.
    setTimeout(() => {
      if (panel) panel.style.height = '';
    }, RESIZE_MS + 60);
  };

  /* ── submit ─────────────────────────────────────────────────────────── */
  const validate = () => {
    const { form } = state;
    const next = {};
    if (!form.name.trim()) next.name = 'name';
    if (!form.email.trim()) next.email = 'emailMissing';
    else if (!EMAIL_RE.test(form.email.trim())) next.email = 'emailInvalid';
    if (isProvider() && form.services.length === 0) next.services = 'services';
    if (isProvider() && !form.work) next.work = 'work';
    return next;
  };

  const submit = async (event, screen) => {
    event.preventDefault();
    if (state.sending) return;

    state.errors = validate();
    paintErrors(screen);
    if (Object.keys(state.errors).length) {
      const firstBad = panel.querySelector('.ri__field--bad, .ri__group--bad');
      firstBad?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      firstBad?.querySelector('input, button')?.focus?.({ preventScroll: true });
      return;
    }

    const { form } = state;
    const payload = {
      role: state.role,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      services: isProvider() ? form.services : [],
      work: isProvider() ? form.work : '',
      source: source || 'site',
      submittedAt: new Date().toISOString(),
    };

    state.sending = true;
    state.sendError = '';
    paintSubmit(screen);

    try {
      await submitRegisterInterest(payload);
      try {
        const key = 'pawfront.registerInterest';
        const log = JSON.parse(window.localStorage.getItem(key) || '[]');
        log.push(payload);
        window.localStorage.setItem(key, JSON.stringify(log.slice(-20)));
      } catch {
        /* private mode / storage disabled — the submission still counts */
      }
      state.sending = false;
      if (shell) goTo('done', 1);
    } catch {
      state.sending = false;
      state.sendError = 'send';
      if (shell) paintSubmit(screen);
    }
  };

  /* ── share ──────────────────────────────────────────────────────────── */
  const makeLink = () => {
    const raw =
      window.crypto?.randomUUID?.().replace(/-/g, '').slice(0, 8) || Math.random().toString(36).slice(2, 10);
    return `${window.location.origin}/?ref=${raw}`;
  };

  const getLink = async (screen) => {
    state.shareLink = state.shareLink || makeLink();
    paintShare(screen);
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        await navigator.share({ title: 'Pawfront', text: SHARE_TEXT, url: state.shareLink });
        return;
      }
      await navigator.clipboard.writeText(state.shareLink);
      state.copied = true;
      paintShare(screen);
      setTimeout(() => {
        state.copied = false;
        if (screen.isConnected) paintShare(screen);
      }, 2400);
    } catch {
      /* Share sheet dismissed or clipboard blocked; the link is on screen. */
    }
  };

  /* ── open / close ───────────────────────────────────────────────────── */
  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== 'Tab' || !panel) return;
    const focusable = Array.from(panel.querySelectorAll(FOCUSABLE_ALL)).filter(
      (el) => el.offsetParent !== null || el === document.activeElement
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  let previousOverflow = '';

  const open = (from) => {
    if (isOpen) return;
    isOpen = true;
    source = typeof from === 'string' && from ? from : null;
    opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    clearTimeout(exitTimer);
    if (!shell) {
      shell = tpl('data-ri-shell').cloneNode(true);
      panel = shell.querySelector('.ri__panel');
      shell.querySelectorAll('[data-ri-close]').forEach((el) => el.addEventListener('click', close));
      mountScreen();
      // Portalled to <body>, outside the zoomed #root.
      document.body.append(shell);
      // The exact literal the scroll engines read as "a panel owns the screen".
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', onKeyDown, true);
    }
    requestAnimationFrame(() => shell?.classList.add('ri--in'));

    focusTimer = setTimeout(() => {
      if (!panel) return;
      const first = panel.querySelector(FOCUSABLE_FIRST);
      (first || panel).focus({ preventScroll: true });
    }, 60);
  };

  function close() {
    if (!isOpen) return;
    isOpen = false;
    clearTimeout(focusTimer);
    opener?.focus?.({ preventScroll: true });
    shell?.classList.remove('ri--in');

    exitTimer = setTimeout(() => {
      clearTimeout(swapTimer);
      document.removeEventListener('keydown', onKeyDown, true);
      document.body.style.overflow = previousOverflow || 'unset';
      shell?.remove();
      shell = null;
      panel = null;
      // Reset once the panel is fully gone, so nothing changes under the fade.
      reset();
    }, EXIT_MS);
  }

  openDialog = open;
}
