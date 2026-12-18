import Img from '../Shared/Img';
import StepCard from './StepCard';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { step1Logo: Pic; googlePlay: Pic; appStore: Pic; step2: Pic; step3: Pic; step4: Pic; phoneFrame: Pic };
}

/** "Join your first event in four steps" — Figma 3565:20327. */
export default function Steps({ images }: Props) {
  const { step1Logo, googlePlay, appStore, step2, step3, step4, phoneFrame } = images;
  return (
    <section className="community__steps">
      <div className="community__steps-header" data-motion-group="">
        <h2 className="community__section-title" data-motion="mask">
          Join your first event in four steps
        </h2>
        <p className="community__section-subtitle" data-motion="up">
          Everything you need to know, in four simple steps.
        </p>
      </div>
      <div className="community__steps-container" data-motion-group="">
        <StepCard
          phoneFrame={phoneFrame}
          number={1}
          title="Download the App"
          description="Download Pawfront or Pawfront Provider and create your profile."
        >
          {/* Figma 3565:20339 — step 1 is drawn, not captured: the Pawfront lockup over both store badges. */}
          <div className="community__phone-card__screen community__step1-screen">
            <div className="community__step1-logo">
              <Img src={step1Logo} alt="" />
              <span>PAWFRONT</span>
            </div>
            <Img src={googlePlay} alt="Get it on Google Play" className="community__step1-badge community__step1-badge--google" />
            <Img src={appStore} alt="Download on the App Store" className="community__step1-badge community__step1-badge--apple" />
          </div>
        </StepCard>
        <StepCard
          phoneFrame={phoneFrame}
          number={2}
          title="Find an Event"
          description="See the details, the price and the host's track record before you book."
        >
          <Img src={step2} alt="" className="community__phone-card__screen" />
        </StepCard>
        <StepCard
          phoneFrame={phoneFrame}
          number={3}
          title="Book your place"
          description="Booking is free, and the app reminds you before the event starts."
        >
          <Img src={step3} alt="" className="community__phone-card__screen" />
        </StepCard>
        <StepCard
          phoneFrame={phoneFrame}
          number={4}
          title="Enjoy the event"
          description="Show your ticket, pay the host at the event if it's paid, and enjoy the day with your pet."
        >
          <Img src={step4} alt="" className="community__phone-card__screen" />
        </StepCard>
      </div>
    </section>
  );
}
