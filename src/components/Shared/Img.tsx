/**
 * Every <img> on the site. It renders a `Pic` the page already optimized
 * (lib/optimize-image.ts), with the intrinsic width and height written out so
 * the layout never jumps; it does no work of its own, so it renders
 * synchronously.
 *
 * Raster images render as <picture>: an AVIF <source> for browsers that take
 * it, and the WebP <img> as the fallback (Safari 15 and older). The <picture>
 * is `display: contents` (global.css), so the <img> still lays out as a direct
 * child of the parent, and every class and attribute passed here lands on the
 * <img>. SVGs stay a plain <img>.
 *
 * `mobile` is a different crop for phones (≤ 768px). It goes in THIS
 * <picture>, never in a <picture> wrapped around <Img>: a browser only reads
 * the sources of an <img>'s own parent <picture>, so an outer one's phone
 * source would be ignored and phones would get the desktop crop. Order is
 * phone AVIF, phone WebP, AVIF, then the <img>: the first source whose media
 * and type both match wins.
 *
 * Eager by default: nearly every picture here lives inside a pinned,
 * scroll-scrubbed or transformed stage, where native lazy-loading misjudges
 * visibility and lets a card slide in blank. Pass loading="lazy" for plain,
 * in-flow images further down a page.
 */
import type { ImgHTMLAttributes } from 'react';
import type { Pic } from '../../lib/optimize-image';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> & {
  src: Pic;
  alt: string;
  /** The crop phones get instead of `src`. */
  mobile?: Pic | null;
  /** Class for the <picture> itself. */
  pictureClass?: string;
};

const PHONE = '(max-width: 768px)';

export default function Img({ src, alt, mobile, pictureClass, loading = 'eager', decoding = 'async', ...rest }: Props) {
  const img = <img src={src.src} alt={alt} width={src.width} height={src.height} loading={loading} decoding={decoding} {...rest} />;
  if (src.svg && !mobile) return img;
  return (
    <picture className={pictureClass}>
      {mobile?.avif && <source media={PHONE} srcSet={mobile.avif} type="image/avif" />}
      {mobile && <source media={PHONE} srcSet={mobile.src} />}
      {src.avif && <source srcSet={src.avif} type="image/avif" />}
      {img}
    </picture>
  );
}
