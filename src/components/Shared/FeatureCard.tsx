import type { ReactNode } from 'react';
import { cx } from '../../lib/jsx';

interface Props {
  children?: ReactNode;
  active?: boolean;
}

/** One card of a FeatureCardCarousel. The first card starts active. */
export default function FeatureCard({ active = false, children }: Props) {
  return <article className={cx(['fcc__card', { 'fcc__card--active': active }])}>{children}</article>;
}
