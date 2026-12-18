import type { ReactNode } from 'react';
import Button from './Button';
import { cx } from '../../lib/jsx';

interface Props {
  children?: ReactNode;
  href: string;
  className?: string;
  [key: string]: unknown;
}

/**
 * A primary pill that goes to another page (the "Explore …" calls to
 * action): a plain link styled exactly like the buttons around it.
 */
export default function NavButton({ href, className, children, ...rest }: Props) {
  return (
    <Button href={href} className={cx([className, 'pf-register-btn'])} {...rest}>
      {children}
    </Button>
  );
}
