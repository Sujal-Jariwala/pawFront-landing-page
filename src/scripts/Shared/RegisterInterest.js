/**
 * Register Your Interest — the loader.
 *
 * The dialog itself (./RegisterInterestDialog.js: its steps, validation and
 * submission) is only needed once someone opens it, so it isn't part of the
 * page load. Pointing at or focusing any "Register Your Interest" button
 * starts the download, so by the time the click lands it is usually already
 * here and the dialog opens as it always did.
 */
const TRIGGER = '[data-register-interest]';

let dialog = null;
const load = () => {
  dialog ??= import('./RegisterInterestDialog.js').catch((error) => {
    dialog = null; // let the next attempt retry, e.g. after a dropped connection
    throw error;
  });
  return dialog;
};

const warm = (event) => {
  if (event.target.closest?.(TRIGGER)) load().catch(() => {});
};
document.addEventListener('pointerover', warm, { passive: true });
document.addEventListener('touchstart', warm, { passive: true });
document.addEventListener('focusin', warm);

// Every "Register Your Interest" button, on every page, now and later.
document.addEventListener('click', (event) => {
  const trigger = event.target.closest?.(TRIGGER);
  if (!trigger) return;
  const from = trigger.dataset.registerInterest;
  load()
    .then(({ openRegisterInterest }) => openRegisterInterest(from))
    .catch((error) => console.error('Register Your Interest failed to load', error));
});
