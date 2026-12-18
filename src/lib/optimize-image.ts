/**
 * The site's one image pipeline (build time only). Every picture goes through
 * Astro's `getImage()` here, so format, quality and size are set in one place.
 *
 * - Raster images (png, jpg, webp…) are re-encoded as WebP at quality 75, and
 *   <Img> also ships an AVIF copy (about a third smaller) for browsers that
 *   take it, with the WebP as the fallback.
 * - Nothing is encoded wider than MAX_WIDTH. Above 1440px the whole page is
 *   zoomed, so no picture is ever drawn wider than the screen, and 2560px
 *   covers that on every common desktop. Every capped picture is sized by its
 *   CSS, so its smaller natural size changes no layout.
 * - SVGs are left as SVG: they are vectors, and rasterising them would blur
 *   them on high-density screens and under the tablet zoom.
 */
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export const IMAGE_QUALITY = 75;
export const AVIF_QUALITY = 55;
export const MAX_WIDTH = 2560;

const capped = (src: ImageMetadata) => (src.width > MAX_WIDTH ? { width: MAX_WIDTH } : {});

export function optimizeImage(src: ImageMetadata) {
  return src.format === 'svg'
    ? getImage({ src })
    : getImage({ src, format: 'webp', quality: IMAGE_QUALITY, ...capped(src) });
}

/** The AVIF copy of a raster image; callers must keep the WebP as a fallback. */
export function optimizeImageAvif(src: ImageMetadata) {
  return getImage({ src, format: 'avif', quality: AVIF_QUALITY, ...capped(src) });
}
