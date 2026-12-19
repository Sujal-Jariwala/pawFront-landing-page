import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Each page's <script> tags are separate modules, and several import shared
 * helpers (lib/scroll-driven.js, lib/pinned-pan.js …). The browser only finds
 * a helper once the module importing it has arrived, so each one cost an
 * extra round trip after the page script it belongs to. After the build this
 * follows every page script's static imports and lists them in the page's
 * <head> as <link rel="modulepreload">, so everything downloads at once.
 * Dynamic import() targets are left out on purpose: they load on demand.
 *
 * @returns {import('astro').AstroIntegration}
 */
export default function modulePreloadHints() {
  return {
    name: 'pawfront:modulepreload-hints',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const importsOf = new Map();
        // Minified static imports: `import{a as b}from"./x.js"` or `import"./x.js"`.
        // A dynamic `import("./x.js")` has a parenthesis in the way, so it never matches.
        const staticImports = async (file) => {
          if (!importsOf.has(file)) {
            const code = await readFile(path.join(root, file), 'utf8').catch(() => '');
            const found = [...code.matchAll(/(?:\bfrom|\bimport)\s*["'](\.\.?\/[^"']+\.js)["']/g)];
            importsOf.set(file, found.map((m) => path.posix.join(path.posix.dirname(file), m[1])));
          }
          return importsOf.get(file);
        };

        const pages = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
        let hinted = 0;
        for (const page of pages) {
          const file = path.join(root, page);
          const html = await readFile(file, 'utf8');
          const entries = [...html.matchAll(/<script type="module" src="\/([^"]+\.js)"/g)].map((m) => m[1]);
          const wanted = new Set();
          const walk = async (from) => {
            for (const dep of await staticImports(from)) {
              if (wanted.has(dep)) continue;
              wanted.add(dep);
              await walk(dep);
            }
          };
          for (const entry of entries) await walk(entry);
          for (const entry of entries) wanted.delete(entry); // already requested by the page itself
          if (!wanted.size) continue;
          const links = [...wanted].map((dep) => `<link rel="modulepreload" href="/${dep}">`).join('');
          await writeFile(file, html.replace('</head>', `${links}</head>`));
          hinted += 1;
        }
        logger.info(`modulepreload hints added to ${hinted} of ${pages.length} pages`);
      },
    },
  };
}
