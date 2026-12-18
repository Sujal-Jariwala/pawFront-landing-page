/**
 * Strips the `<link rel="preload" as="image">` tags React 19 writes in front
 * of every <img> it server-renders outside a <picture>.
 *
 * React means them for its own streaming renders; here they only cost. Each
 * one lands right before the <img> it names, so it starts nothing sooner, and
 * it hoists images out of the <template>s they sit in (breakpoint variants,
 * the Register Interest screens) and preloads them even when they are never
 * shown — the dialog's WebP mark among them, which AVIF browsers never use.
 * React has no switch for it, so the finished HTML is cleaned here; this runs
 * at build time for every static page, and on each request under `astro dev`.
 */
import { defineMiddleware } from 'astro:middleware';

const IMAGE_PRELOAD = /<link rel="preload" as="image"[^>]*\/?>/g;

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = await response.text();
  return new Response(html.replace(IMAGE_PRELOAD, ''), {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
});
