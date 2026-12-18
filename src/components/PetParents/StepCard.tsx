import type { ReactNode } from 'react';
import { css } from '../../lib/jsx';

interface Props {
  children?: ReactNode;
  number: number;
  title: string;
  description: string;
}

/** One "How Pawfront App Works" card; the phone goes in the `mockup` slot. */
export default function StepCard({ number, title, description, children }: Props) {
  return (
    <div className="pp-steps__card pp-reveal" data-reveal="" style={css(`--reveal-delay: ${number * 80}ms`)}>
      <div className="pp-steps__card-content">
        <span className="pp-steps__number">{number}</span>
        <h3 className="pp-steps__title" style={css('white-space: pre-line')}>
          {title}
        </h3>
        <p className="pp-steps__desc">{description}</p>
      </div>
      <div className="pp-steps__mockup">{children}</div>
    </div>
  );
}
