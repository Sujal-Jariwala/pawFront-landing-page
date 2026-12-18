/**
 * The site's one image pipeline (build time only). Every picture goes through
 * Astro's `getImage()` here, so format, quality and size are set in one place.
 *
 * Pages (and BaseLayout) are the only callers: each page imports the images
 * its sections show, runs them through `optimize()` / `optimizeAll()`, and
 * hands the resulting `Pic`s down as props. The section components are plain,
 * synchronous React components that only render what they are given.
 *
 * - Raster images (png, jpg, webp…) are re-encoded as WebP at quality 75, plus
 *   an AVIF copy (about a third smaller) that <Img> offers first, with the WebP
 *   as the fallback for browsers that cannot take it.
 * - Nothing is encoded wider than MAX_WIDTH. Above 1440px the whole page is
 *   zoomed, so no picture is ever drawn wider than the screen, and 2560px
 *   covers that on every common desktop. Every capped picture is sized by its
 *   CSS, so its smaller natural size changes no layout.
 * - SVGs are left as SVG: they are vectors, and rasterising them would blur
 *   them on high-density screens and under the tablet zoom.
 * - No AVIF under `astro dev`: the dev server encodes images per request with
 *   no cache, and an AVIF takes it 3–4s each (WebP: ~0.1s), which made every
 *   page crawl. The build encodes each once, so production always has it.
 */
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export const IMAGE_QUALITY = 75;
export const AVIF_QUALITY = 55;
export const MAX_WIDTH = 2560;

/** An optimized picture, ready to render: what <Img> takes as `src` / `mobile`. */
export interface Pic {
  /** URL of the WebP (or the SVG, for vectors). */
  src: string;
  width: number;
  height: number;
  svg: boolean;
  /** URL of the AVIF copy; absent for SVGs and under `astro dev`. */
  avif?: string;
}

const capped = (src: ImageMetadata) => (src.width > MAX_WIDTH ? { width: MAX_WIDTH } : {});

export function optimizeImage(src: ImageMetadata) {
  return src.format === 'svg' ? getImage({ src }) : getImage({ src, format: 'webp', quality: IMAGE_QUALITY, ...capped(src) });
}

/** The AVIF copy of a raster image; callers must keep the WebP as a fallback. */
export function optimizeImageAvif(src: ImageMetadata) {
  return getImage({ src, format: 'avif', quality: AVIF_QUALITY, ...capped(src) });
}

export async function optimize(src: ImageMetadata): Promise<Pic> {
  const svg = src.format === 'svg';
  const image = await optimizeImage(src);
  const avif = svg || import.meta.env.DEV ? undefined : (await optimizeImageAvif(src)).src;
  return {
    src: image.src,
    width: Number(image.attributes.width),
    height: Number(image.attributes.height),
    svg,
    avif,
  };
}

/**
 * Optimizes a whole record of images at once, keeping the keys:
 * `await optimizeAll({ logo, hero })` → `{ logo: Pic, hero: Pic }`.
 */
export async function optimizeAll<K extends string>(images: Record<K, ImageMetadata>): Promise<Record<K, Pic>> {
  const keys = Object.keys(images) as K[];
  const pics = await Promise.all(keys.map((key) => optimize(images[key])));
  return Object.fromEntries(keys.map((key, i) => [key, pics[i]])) as Record<K, Pic>;
}
