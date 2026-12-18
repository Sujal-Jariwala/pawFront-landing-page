import type { ReactNode } from 'react';
import { css } from '../../lib/jsx';

interface Props {
  children?: ReactNode;
  prefix: string;
  question: string;
  index: number;
}

/**
 * One accordion question. Pages share the markup and differ only in their
 * BEM prefix (`sp__faq-`, `pp-faqs__` …): item, question, qtext, chevron,
 * answer-wrap and answer all hang off it. The list it sits in
 * (Shared/Accordion.astro) keeps one open at a time.
 */
export default function FaqItem({ prefix, question, index, children }: Props) {
  return (
    <div className={`${prefix}item`} style={css(`--index: ${index}`)} data-accordion-item="">
      <button type="button" className={`${prefix}question`} aria-expanded="false" data-accordion-toggle="">
        <span className={`${prefix}qtext`}>{question}</span>
        <svg className={`${prefix}chevron`} viewBox="0 0 24 24" fill="none">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      <div className={`${prefix}answer-wrap`} data-accordion-panel="">
        <p className={`${prefix}answer`}>{children}</p>
      </div>
    </div>
  );
}
