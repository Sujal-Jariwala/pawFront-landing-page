import Img from '../Shared/Img';
import StepCard from './StepCard';
import PhoneMockup from './PhoneMockup';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { phoneFrame: Pic; step1Logo: Pic; googlePlay: Pic; appStore: Pic; providers: Pic; chat: Pic; review: Pic };
}

/**
 * "How Pawfront App Works" — Figma 3538:13030; full-height screens from the
 * "Small - Screens" board (4097:12103, 4097:11929, 4097:12117), since the
 * step cards clip theirs. Step 1 is drawn in markup: logo, wordmark, badges.
 */
export default function Steps({ images }: Props) {
  const { phoneFrame, step1Logo, googlePlay, appStore, providers, chat, review } = images;
  return (
    <section className="pp-steps">
      <div className="pp-steps__header pp-reveal" data-reveal="">
        <h2 className="pp-section-title">How Pawfront App Works</h2>
        <p className="pp-section-subtitle">Everything you need to know, in four simple steps.</p>
      </div>

      <div className="pp-steps__grid">
        <StepCard
          number={1}
          title="Download the App"
          description="Download Pawfront app and create your profile. Then add a profile for each of your pets."
        >
          <div className="pp-phone">
            <div className="pp-phone__screen-wrap pp-steps__screen1">
              <div className="pp-steps__logo-row">
                <Img src={step1Logo} alt="" className="pp-steps__logo" />
                <span className="pp-steps__brand">PAWFRONT</span>
              </div>
              <div className="pp-steps__badges">
                <Img src={googlePlay} alt="Get it on Google Play" />
                <Img src={appStore} alt="Download on the App Store" />
              </div>
            </div>
            <Img className="pp-phone__frame" src={phoneFrame} alt="" />
          </div>
        </StepCard>
        <StepCard number={2} title="Find your Provider" description="Compare providers near you by service, price and reviews.">
          <PhoneMockup phoneFrame={phoneFrame} screen={providers} />
        </StepCard>
        <StepCard
          number={3}
          title="Chat, meet, then book"
          description="Ask your questions and meet the provider first, then send a booking request."
        >
          <PhoneMockup phoneFrame={phoneFrame} screen={chat} />
        </StepCard>
        <StepCard
          number={4}
          title="Pay and review"
          description="Pay your provider directly after the service. Your invoice appears in the app, and you can leave a review."
        >
          <PhoneMockup phoneFrame={phoneFrame} screen={review} />
        </StepCard>
      </div>
    </section>
  );
}
