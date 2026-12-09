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
  pages/            one file per route; it only renders that page's
                    components, top to bottom
  layouts/          BaseLayout: <head>, fonts, navbar, footer, dialog host
  components/
    Layout/         Navbar, Footer, SmoothScroll, ViewportScript
    Shared/         used on several pages: Button, RegisterButton,
                    NavButton, Img, Accordion, Reveal, FaqItem, ScrollCue,
                    FeatureCardCarousel + FeatureCard, DotPatternCanvas,
                    ToTopPill, RegisterInterest (the dialog)
    Home/  AboutUs/  ServiceProvider/  PetParents/  Community/
    Legal/  HelpSupport/
                    one component per section of that page
  lib/              small helpers the components import (reveal
                    observer, breakpoint swap, pinned pan, zoom …)
  styles/
    global.css      the one stylesheet entry, imported by BaseLayout
    base.css motion.css components/*.css pages/*.css
  assets/           images and vectors, optimised at build by astro:assets
public/
  fonts/            self-hosted Poppins, Inter and Geist (woff2, used faces only)
```

For example, `src/pages/index.astro` is just:

```astro
<BaseLayout>
  <main data-motion-phone data-home>
    <Hero />
    <WhoLine />
    …
    <Partners />
  </main>
</BaseLayout>
```

and `components/Home/Hero.astro` holds the hero's markup **and** the script
for its one JS-driven effect (the phone wash). Every component that needs
JS has its own `<script>` at the bottom of the file. There are no page-level
controllers.

All copy is written straight into the components. Nothing is looped from
JSON. To change a sentence, open the section's component. Legal texts live in
`components/Legal/*.astro`. Help questions live in
`components/HelpSupport/FaqList.astro`.

## How the motion works

- **CSS first.** Entrances, keyframes, hover states, tab and accordion
  transitions, and the phone carousels' swiping are CSS (`styles/motion.css`,
  `data-motion="…"`, scroll-snap). Content that only differs by breakpoint is
  switched with the `phone:` / `desktop:` Tailwind variants (see below). JS is
  used only where CSS cannot do the job on the supported browsers (Safari 15+,
  Chrome 87+, Firefox 78+, which rules out scroll-driven animations, `:has()`
  and `<details name>`):
  - scroll-scrubbed sequences (services deck, roles arc, about story and
    values, partners, hero wash);
  - spring physics (who-sheet layers, community pins) and momentum scrolling;
  - anything that has to measure layout (event row, navbar capsule);
  - telling CSS *when* something is on screen (reveals) or which tab/card is
    chosen.
  - Each script opens with a comment explaining why it needs JS.
- **Normal page loads.** There is no client-side router: every link is a
  plain `<a href>` and every page is a fresh load. Component scripts simply
  run once when the page loads, so there is no mount/unmount bookkeeping.
- **Phone vs desktop markup.** Where the variants differ in heavy images or in
  the script driving them (Home services and roles, Service Provider benefits
  and app tour, Pet Parents app and services, Community intro), both ship as
  `<template data-bp="desktop|phone">` and the section's own script stamps the
  matching one with `createBreakpointSwap()`. The phone carousel is a
  `<feature-carousel>` custom element, so it arms itself whenever it is
  stamped.
- **Reveals play once.** `<Reveal />` (Shared) arms the scroll entrances of
  the element it sits in: `data-motion` (home, community, help, footer) or,
  with `variant="class"`, `data-reveal` / `data-animate` (about, pet parents,
  service provider). Each element animates in the first time it reaches the
  screen and then stays; reloading the page plays them again. Feedback motion
  (a tab's content animating in, the phone mockup's bounce on a tab change)
  still plays on every click.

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
- The site's single breakpoint is defined as two custom variants in
  `global.css`: `phone:` (≤ 768px) and `desktop:` (≥ 769px). Tailwind's `md:`
  starts at 768px, one pixel off. Use them with `!` when hiding something
  that has its own `display` rule, e.g. `class="sp__built-for phone:hidden!"`.

## Images and fonts

- Every image is optimized at build time by Astro's `getImage()`, through one
  helper, `lib/optimize-image.ts`: raster images (png/jpg) become WebP at
  quality 75 (`IMAGE_QUALITY`); SVGs stay SVG, because rasterising a vector
  blurs it on high-density screens. `components/Shared/Img.astro` renders
  every `<img>` with it, writing the intrinsic width and height.
  - It defaults to `loading="eager"`: many images sit in pinned or transformed
    stages, where lazy loading misjudges visibility.
  - Phone-only crops use `<picture>` with a `getImage()` source.
- Fonts are self-hosted from `public/fonts/` and declared in
  `BaseLayout.astro` (`<style is:global>`), with preloads for the
  above-the-fold weights. Only the faces in use ship: Poppins 400–800 (Latin
  and Latin Extended), Inter 500 (phone menu) and Geist (the Home word line).
  If you add a new weight or family in CSS, add its `@font-face` and file.

## Register Interest → Google Sheets

Every "Register Your Interest" button (`<RegisterButton source="…">`) opens
one dialog:

- markup and behaviour in `components/Shared/RegisterInterest.astro`.

Where a submission goes is entirely `lib/register-interest-submit.js`. To configure it, copy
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
