import type { ReactNode } from 'react';
import { cx } from '../../lib/jsx';

interface Props {
  children?: ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  href?: string;
  [key: string]: unknown;
}

/**
 * The primary pill (`.btn .btn--button`) every call to action is built on.
 * A <button> by default; given `href` it is a plain link that looks the same.
 * Carries the ink ripple that spreads from the press point.
 */
export default function Button({ className, type = 'button', href, children, ...rest }: Props) {
  return (
    <>
      {href ? (
        <a href={href} className={cx([className, 'btn btn--button'])} {...rest}>
          {children}
        </a>
      ) : (
        <button type={type} className={cx([className, 'btn btn--button'])} {...rest}>
          {children}
        </button>
      )}
    </>
  );
}
