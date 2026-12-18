import type { ReactNode } from 'react';

interface Props {
  children?: ReactNode;
  question: string;
}

/** One Community FAQ (its own markup: the question is an h3 in the header button). */
export default function FaqItem({ question, children }: Props) {
  return (
    <div className="community__faq-item" data-motion="up" data-accordion-item="">
      <button className="community__faq-header" aria-expanded="false" data-accordion-toggle="">
        <h3 className="community__faq-question">{question}</h3>
        <svg className="community__faq-chevron" viewBox="0 0 24 24" fill="none">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      <div className="community__faq-body-wrap" data-accordion-panel="">
        <p className="community__faq-answer">{children}</p>
      </div>
    </div>
  );
}
