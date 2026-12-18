/**
 * Custom elements the React components render, so JSX knows their tags.
 * <feature-carousel> is defined by scripts/Shared/FeatureCardCarousel.js.
 */
import type { DetailedHTMLProps, HTMLAttributes } from 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'feature-carousel': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        [data: `data-${string}`]: unknown;
      };
    }
  }
}
