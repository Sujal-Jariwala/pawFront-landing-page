# PawFront — marketing site (Astro)

The PawFront landing site: seven static pages, every animation from the
original React/Vite build carried over unchanged.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
```

| Route               | Page                                  |
| ------------------- | ------------------------------------- |
| `/`                 | `src/pages/index.astro`               |
| `/about-us`         | `src/pages/about-us.astro`            |
| `/service-provider` | `src/pages/service-provider.astro`    |
| `/pet-parents`      | `src/pages/pet-parents.astro`         |
| `/community`        | `src/pages/community.astro`           |
| `/legal`            | `src/pages/legal.astro`               |
| `/help-support`     | `src/pages/help-support.astro`        |

## Project layout

```
src/
  pages/            one file per route: composes that page's sections
  layouts/          BaseLayout — <head>, fonts, navbar, footer, dialog host
  components/
    layout/         Navbar, Footer, ToTopPill, the viewport head script
    ui/             small shared pieces: Img, RegisterButton, NavButton,
                    ScrollCue, FaqItem, DotPatternCanvas
    carousel/       FeatureCardCarousel + FeatureCard (phone card strips)
    register-interest/   the "Register Your Interest" dialog markup
    home/ about/ service-provider/ pet-parents/ community/ legal/ help/
                    one component per page section
  scripts/
    site.js         runs once per visit: smooth scroll, touch damping,
                    button ripple, <button data-href> navigation
    core/           shared engines (page lifecycle, reveal, pinned pan,
                    breakpoint swap, zoom factor …)
    components/     behaviour for shared components (navbar, dialog,
                    carousel, accordion, dot canvas)
    pages/<page>/   one controller (index.js) per page plus its effects
  styles/
    global.css      the one stylesheet entry, imported by BaseLayout
    base.css motion.css components/*.css pages/*.css
  assets/           images and vectors, optimised at build by astro:assets
public/
  fonts/            self-hosted Poppins, Inter and Geist (woff2, all subsets)
```

All copy is written straight into the components. Nothing is looped from
JSON any more. To change a sentence, open the section's component. Legal
texts live in `components/legal/*.astro`. Help questions live in
`components/help/HelpFaqList.astro`.

## How the motion works

- **Navigation keeps the SPA feel.** `<ClientRouter />` (Astro view
  transitions) swaps pages without a reload. The navbar, footer and dialog
  host are `transition:persist`, so the navbar's active capsule still slides
  between links.
- **Page scripts re-arm per page.** A bundled script runs once per visit, so
  every page script goes through `onPage(selector, init)` in
  `scripts/core/lifecycle.js`:
  - `init` runs on each `astro:page-load`.
  - Its returned cleanup runs before the next page swap.
  - This is the same mount/unmount pair the React effects had.
- **CSS first.** Entrances, keyframes, hover states and the phone carousels'
  swiping are CSS (`styles/motion.css`, `data-motion="…"`, scroll-snap). JS is
  used only where CSS cannot do the job:
  - scroll-scrubbed sequences (services deck, roles arc, about story,
    partners), spring physics (who-sheet layers, community pins), WAAPI wash,
    momentum wheel scroll;
  - anything that has to measure layout.
  - Each of these files opens with a comment explaining why it needs JS.
- **Phone vs desktop markup.** Where the original rendered different DOM per
  breakpoint, both variants ship as `<template data-bp="desktop|phone">`.
  `createBreakpointSwap()` stamps the matching one, and the page controller
  re-arms its effects when the width crosses 768px.
- **Reveals.** `data-motion` (home, community, help, footer) and
  `data-reveal` / `data-animate` (about, pet parents, service provider) use
  `scripts/core/reveal.js`.

## Styling: Tailwind and the hand-tuned CSS

Tailwind v4 is installed through `@tailwindcss/vite`, but only its theme and
utilities layers are loaded, with no preflight. The design's own CSS (ported
verbatim) stays the source of truth:

- Pages lean on each other's rules. The tablet `#root` zoom band, for
  example, lives in `HomePage.css` and applies to every route.
- So all sheets ship together from `styles/global.css`, in the original
  bundle order.
- Tailwind's layers sit below that unlayered CSS, so a utility class can
  never silently override a tuned rule. Utilities are available for new work.

## Images and fonts

- Every image goes through `components/ui/Img.astro`, which wraps
  `astro:assets`' `<Image>` and outputs resized WebP.
  - It defaults to `loading="eager"`: many images sit in pinned or transformed
    stages, where lazy loading misjudges visibility.
  - Phone-only crops use `<picture>` with a `getImage()` source.
- Fonts are self-hosted from `public/fonts/` and declared in
  `BaseLayout.astro` (`<style is:global>`), with preloads for the
  above-the-fold weights.

## Register Interest → Google Sheets

Every "Register Your Interest" button (`<RegisterButton source="…">`) opens
one dialog:

- markup in `components/register-interest/RegisterInterest.astro`;
- behaviour in `scripts/components/register-interest.js`.

Where a submission goes is entirely
`scripts/components/register-interest-submit.js`. To configure it, copy
`.env.example` to `.env.local`. Variables are inlined at build time.

- **No env vars set:** the flow completes locally and stores nothing, apart
  from a rolling last-20 copy in `localStorage` under
  `pawfront.registerInterest`.
- **Both modes set:** the sheet decides success; the form gets a best-effort
  copy.

### Mode A: Apps Script → Sheet (recommended)

1. Create a Google Sheet. Open **Extensions → Apps Script** and paste
   `registerInterest.gs` (project root).
2. Deploy it: **Deploy → New deployment → Web app**, with *Execute as*
   **Me** and *Who has access* **Anyone**. The script only appends rows.
3. Put the `/exec` URL in `VITE_REGISTER_INTEREST_ENDPOINT`.

After editing the script, publish a new deployment version. Saving alone does
not update `/exec`.

### Mode B: a plain Google Form

1. Swap the form's `/viewform` for `/formResponse` and set that as
   `VITE_GOOGLE_FORM_ACTION`.
2. Map the `entry.<id>`s from a pre-filled link into
   `VITE_GOOGLE_FORM_ENTRY_MAP`, as one line of JSON.
3. Keep every question optional.

Limitation: this mode only detects network failures.

**Fields sent:**

- `submittedAt`, `role`, `name`, `email`, `phone`, `postcode`
- `services` (comma-joined), `work`
- `source` (which button opened the dialog), `page`
