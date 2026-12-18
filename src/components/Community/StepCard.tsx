import type { ReactNode } from 'react';
import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  phoneFrame: Pic;
  children?: ReactNode;
  number: number;
  title: string;
  description: string;
}

/** One "Join your first event" card; the phone screen goes in the slot. */
export default function StepCard({ number, title, description, children, phoneFrame }: Props) {
  return (
    <div className="community__step-card" data-motion="up">
      <div className="community__step-content">
        <div className="community__step-number">{number}</div>
        <h3 className="community__step-title">{title}</h3>
        <p className="community__step-description">{description}</p>
      </div>
      <div className="community__step-mockup">
        <div className="community__phone-card">
          {children}
          <Img src={phoneFrame} alt="" className="community__phone-card__frame" />
        </div>
      </div>
    </div>
  );
}
