import type { ReactNode } from 'react';
import { cx, css } from '../../lib/jsx';

interface Props {
  children?: ReactNode;
  label: string;
  titles: string[];
  className?: string;
  /** Advance every N ms while on screen and untouched. */
  autoplayMs?: number;
  /** Fixed slide time for a change made by a dot or autoplay. */
  slideMs?: number;
  [key: string]: unknown;
}

/**
 * Mobile feature carousel — one card centred with its neighbours peeking,
 * native scroll-snap swiping, a proximity scale, and a dot row underneath
 * (Figma 3295:303 / 3310:413 / 3313:6789). Only the colours differ per page,
 * via --fcc-* custom properties in each page's stylesheet.
 *
 * Cards go in the default slot as <FeatureCard> elements; `titles` labels
 * the dots ("Show …") in the same order.
 *
 * The root is a <feature-carousel> custom element, so a carousel arms itself
 * whenever it lands in the page — on load, or
 * when a section stamps its phone variant from a <template> — and tears down
 * when removed. It fires `fcc-select` (detail: index) when the reader picks a
 * card; a section keeping the choice in step with its desktop variant sets
 * `data-index` to show a card.
 */
export default function FeatureCardCarousel({ label, titles, className, autoplayMs, slideMs, children, ...rest }: Props) {
  const autoplaying = Boolean(autoplayMs) && titles.length > 1;
  return (
    <feature-carousel
      className={cx(['fcc', className])}
      style={css(autoplayMs ? `--fcc-hold: ${autoplayMs}ms` : undefined)}
      data-fcc="true"
      data-autoplay={autoplayMs}
      data-slide-ms={slideMs}
      {...rest}
    >
      <div className="fcc__track" role="group" aria-label={label}>
        {children}
      </div>

      <div className="fcc__dots">
        {titles.map((title, index) => (
          <button
            key={index}
            type="button"
            className={cx(['fcc__dot', { 'fcc__dot--active': index === 0 }])}
            aria-label={`Show ${title}`}
            aria-current={index === 0 ? 'true' : 'false'}
          >
            {index === 0 && <span className={cx(['fcc__dot-fill', { 'fcc__dot-fill--full': !autoplaying }])} aria-hidden="true" />}
          </button>
        ))}
      </div>
    </feature-carousel>
  );
}
