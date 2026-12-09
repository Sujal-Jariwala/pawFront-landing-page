/**
 * The site's one image pipeline (build time only). Every picture goes through
 * Astro's `getImage()` here, so format and quality are set in one place.
 *
 * - Raster images (png, jpg, webp…) are re-encoded as WebP at quality 75.
 * - SVGs are left as SVG: they are vectors, and rasterising them would blur
 *   them on high-density screens and under the tablet zoom.
 */
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export const IMAGE_QUALITY = 75;

export function optimizeImage(src: ImageMetadata) {
  return src.format === 'svg' ? getImage({ src }) : getImage({ src, format: 'webp', quality: IMAGE_QUALITY });
}
