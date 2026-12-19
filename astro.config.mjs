// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';
import modulePreloadHints from './integrations/modulepreload-hints.mjs';

export default defineConfig({
  site: 'https://test.pawfront.com',

  // Every route is a folder with an index.html, so /about-us and /about-us/
  // both resolve on static hosts without a rewrite table.
  trailingSlash: 'ignore',

  output:"static",
  build: { format: 'directory' },

  vite: {
    plugins: [tailwindcss()],
    // The Register Your Interest transport reads VITE_* variables (see
    // .env.example), kept under their original names so existing deployment
    // settings carry over unchanged.
    envPrefix: ['PUBLIC_', 'VITE_'],
    build: {
      // Same floor as before: older iPads must be able to PARSE the bundle,
      // or the page is blank rather than degraded.
      target: ['safari15', 'chrome87', 'firefox78', 'edge88'],
      cssTarget: ['safari15', 'chrome87', 'firefox78', 'edge88'],
      // Component scripts always ship as external modules, never inlined.
      // Some components render inside a <template> (dialog screens,
      // breakpoint variants); a module loaded by URL runs once per document
      // however often its template is stamped, where an inline copy would
      // run — and bind its listeners — again on every stamp. Other assets
      // keep Vite's default 4 KB rule.
      assetsInlineLimit: (file) => (file.endsWith('.js') ? false : undefined),
    },
  },

  integrations: [react(), modulePreloadHints()],
});