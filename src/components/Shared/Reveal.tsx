interface Props {
  variant?: 'motion' | 'class';
  selector?: string;
  className?: string;
  threshold?: number;
  rootMargin?: string;
}

/**
 * Arms the scroll reveals for the element it sits in (its parent). Each
 * entrance plays once per page load; the entrances themselves are CSS, this
 * only tells the CSS when an element first reaches the screen.
 *
 * - `variant="motion"` (default): `[data-motion]` elements get
 *   `data-motion-in` (styles/motion.css).
 * - `variant="class"`: `selector` elements get `className`, with the page's
 *   own observer settings (the `data-reveal` / `data-animate` sheets).
 */
export default function Reveal({ variant = 'motion', selector, className = 'is-visible', threshold = 0, rootMargin = '0px' }: Props) {
  const config = JSON.stringify({ variant, selector, className, threshold, rootMargin });
  return <template data-reveal-config={config}></template>;
}
