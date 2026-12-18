import Button from './Button';
import { cx } from '../../lib/jsx';

interface Props {
  source: string;
  className?: string;
  [key: string]: unknown;
}

/**
 * "Register Your Interest" — every one on the site opens the same dialog
 * (Shared/RegisterInterest.astro). `source` is a breadcrumb saved with the
 * submission: which button was used.
 */
export default function RegisterButton({ source, className, ...rest }: Props) {
  return (
    <Button className={cx([className, 'pf-register-btn'])} data-register-interest={source} {...rest}>
      Register Your Interest
    </Button>
  );
}
