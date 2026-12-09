/* ═══════════════════════════════════════════════════════════════════════════
   REGISTER YOUR INTEREST — where a submission actually goes

   Transport only. Nothing here renders, and nothing here knows what the
   dialog looks like: RegisterInterest.jsx hands over the payload it has
   already validated and gets back a promise that either resolves (the row is
   stored) or throws (the dialog shows its "that didn't go through" line).

   Three modes, picked by whichever env vars are set. Both live modes end up
   in a Google Sheet; see README "Register Interest → Google Sheets".

     1. SHEET  — VITE_REGISTER_INTEREST_ENDPOINT
        An Apps Script web app bound to a Sheet (scripts/registerInterest.gs).
        Recommended: it answers with JSON, so a failure is a real failure the
        user can retry instead of a silent drop.

     2. FORM   — VITE_GOOGLE_FORM_ACTION + VITE_GOOGLE_FORM_ENTRY_MAP
        A plain Google Form's /formResponse endpoint. Google serves no CORS
        headers there, so this is necessarily `mode: 'no-cors'` — see the
        comment on postToGoogleForm for what that costs.

     3. neither — the local 650ms simulation the flow shipped with, so the
        journey stays clickable end to end on a machine with no collector.

   Both modes are wired at once when both sets of vars exist: the sheet is the
   one that decides success, the form is a best-effort copy.
   ═══════════════════════════════════════════════════════════════════════════ */

/* A phone on a dead connection can leave fetch pending for minutes. The
   dialog's submit button is disabled for that whole time, so cap it and let
   the user retry instead. */
const TIMEOUT_MS = 12000;

const env = import.meta.env ?? {};

const SHEET_ENDPOINT = (env.VITE_REGISTER_INTEREST_ENDPOINT || '').trim();
const FORM_ACTION = (env.VITE_GOOGLE_FORM_ACTION || '').trim();

/* { name: 'entry.123456', services: 'entry.789012', … } — the question-to-
   entry-id map you read off the form's prefill link. Parsed once, defensively:
   a typo in a Vercel env var must not take the whole bundle down on boot. */
const FORM_ENTRIES = (() => {
  const raw = (env.VITE_GOOGLE_FORM_ENTRY_MAP || '').trim();
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    if (import.meta.env?.DEV) {
      console.warn(
        '[register-interest] VITE_GOOGLE_FORM_ENTRY_MAP is not valid JSON — the Google Form copy is off.'
      );
    }
    return null;
  }
})();

export const hasSheetTransport = Boolean(SHEET_ENDPOINT);
export const hasFormTransport = Boolean(FORM_ACTION && FORM_ENTRIES);

/* ── the row ───────────────────────────────────────────────────────────────
   The payload the dialog builds is shaped for the app; this is shaped for a
   spreadsheet. Flattened (services as one comma-joined cell), role spelled
   the way the role screen says it, and every key present on every submission
   so a pet parent's row and a provider's row line up under the same headers.
   Apps Script writes the columns in exactly this key order. */
const ROLE_LABELS = {
  parent: 'Pet parent',
  provider: 'Service provider',
  both: 'Both',
  aspiring: 'Aspiring Pet Parent',
};

export const toSheetRow = (payload) => ({
  submittedAt: payload.submittedAt || new Date().toISOString(),
  role: ROLE_LABELS[payload.role] || payload.role || '',
  name: payload.name || '',
  email: payload.email || '',
  phone: payload.phone || '',
  postcode: payload.postcode || '',
  services: Array.isArray(payload.services) ? payload.services.join(', ') : '',
  work: payload.work || '',
  source: payload.source || 'site',
  page: typeof window !== 'undefined' ? window.location.pathname : '',
});

/* ── mode 1: Apps Script → Sheet ───────────────────────────────────────── */

/* `text/plain` on a JSON body is deliberate and load-bearing.
   application/json is not a CORS-safelisted content type, so the browser
   would send a preflight OPTIONS first — and an Apps Script web app has no
   doOptions, so the preflight 405s and the POST never happens. text/plain is
   safelisted, skips the preflight, and doPost still reads the raw body out of
   e.postData.contents. Any other collector put behind this var just has to
   JSON.parse the body itself rather than trusting the header. */
/* Every live transport goes through this: a fetch that never settles would
   leave the dialog on "Sending…" with its submit button disabled and no way
   back, which is worse than a failure the user can retry. */
const withTimeout = async (run) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await run(controller.signal);
  } finally {
    clearTimeout(timer);
  }
};

const postToSheet = (row) =>
  withTimeout(async (signal) => {
    const response = await fetch(SHEET_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(row),
      signal,
      /* Apps Script answers a POST with a 302 to script.googleusercontent.com,
         which is the hop that carries the CORS headers. Redirects are followed
         by default; this says so out loud because turning it off silently
         breaks the mode. */
      redirect: 'follow',
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    /* Apps Script returns 200 for a script that threw, with the failure in the
       body, so the status alone is not proof the row landed. A body we can't
       parse is treated as success: an older deployment of the script answered
       with plain text. */
    const text = await response.text();
    if (!text) return;
    try {
      const data = JSON.parse(text);
      if (data && data.ok === false) throw new Error(data.error || 'collector refused the row');
    } catch (error) {
      if (error instanceof SyntaxError) return;
      throw error;
    }
  });

/* ── mode 2: Google Form → its linked Sheet ────────────────────────────── */

/* Fire-and-forget, and it cannot be anything else. docs.google.com sends no
   Access-Control-Allow-Origin on /formResponse, so a normal POST is blocked
   at the response; `mode: 'no-cors'` lets the request leave but makes the
   response opaque — no status, no body. The request only rejects if it never
   went out at all (offline, DNS), so the dialog can report a hard network
   failure but never a form-side rejection. That is the price of the mode, and
   the reason the Apps Script route is the recommended one.

   A form field left blank is omitted rather than sent empty: Google rejects
   the whole response if a *required* question is present-but-empty, so keep
   every question in the form optional. */
const postToGoogleForm = (payload) => {
  const body = new URLSearchParams();

  const put = (key, value) => {
    const entry = FORM_ENTRIES[key];
    if (!entry || value === undefined || value === null || value === '') return;
    body.append(entry, String(value));
  };

  const row = toSheetRow(payload);
  put('submittedAt', row.submittedAt);
  put('role', row.role);
  put('name', row.name);
  put('email', row.email);
  put('phone', row.phone);
  put('postcode', row.postcode);
  put('work', row.work);
  put('source', row.source);
  put('page', row.page);

  /* Checkboxes take one repeated entry per tick, not a joined string — a
     single "Day Care, Night Stay" value matches no option and is dropped. If
     the services question is a text field instead, map it to `services` and it
     gets the joined cell. */
  const services = Array.isArray(payload.services) ? payload.services : [];
  if (FORM_ENTRIES.servicesChecklist) {
    services.forEach((service) => body.append(FORM_ENTRIES.servicesChecklist, service));
  } else {
    put('services', row.services);
  }

  /* URLSearchParams sets application/x-www-form-urlencoded itself — which is
     safelisted, so this stays preflight-free too.

     Timed out like the sheet, and for a sharper reason: an opaque response
     carries no status, so a hung request is indistinguishable from a slow one
     and nothing else would ever end the wait. Budget generously — the first
     POST to docs.google.com pays for DNS and a TLS handshake, and measured
     around 4s cold against a real form. */
  return withTimeout((signal) =>
    fetch(FORM_ACTION, { method: 'POST', mode: 'no-cors', body, signal })
  );
};

/* ── what the dialog calls ─────────────────────────────────────────────── */

/* Resolves when the submission is stored (or when there is nothing wired up
   to store it), rejects when a configured transport failed and the user
   should try again. */
export const submitRegisterInterest = async (payload) => {
  const row = toSheetRow(payload);

  if (hasSheetTransport) {
    /* The form copy rides along without a vote on the outcome: it cannot
       report failure anyway, and a rejected best-effort copy must not tell the
       user their submission was lost when the sheet already has it. */
    if (hasFormTransport) postToGoogleForm(payload).catch(() => {});
    await postToSheet(row);
    return;
  }

  if (hasFormTransport) {
    await postToGoogleForm(payload);
    return;
  }

  /* Nothing configured. Hold for the same beat the flow has always held for,
     so the sending state reads as work rather than as a flicker. */
  await new Promise((resolve) => setTimeout(resolve, 650));
};
