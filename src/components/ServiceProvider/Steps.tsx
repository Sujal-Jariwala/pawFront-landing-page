import StepCard from './StepCard';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { step1: Pic; registration: Pic; agenda: Pic; payouts: Pic; phoneFrame: Pic };
}

/**
 * "How to start" — Figma 3520:18437: the download screen (4099:23328), then
 * the screens the trade picker and the tour use — Registration, Agenda, Payouts.
 */
export default function Steps({ images }: Props) {
  const { step1, registration, agenda, payouts, phoneFrame } = images;
  return (
    <section className="sp__steps">
      <div className="sp__steps-header sp__animate sp__animate--rise" data-animate="">
        <h2 className="sp__section-title">How to start</h2>
        <p className="sp__section-subtitle">
          Start offering your services in four steps. Set up your profile in minutes and start receiving booking requests.
        </p>
      </div>
      <div className="sp__steps-grid">
        <StepCard
          phoneFrame={phoneFrame}
          number={1}
          screen={step1}
          screenAlt="Get it on Google Play, Download on the App Store"
          title="Download the App"
          description="Download Pawfront Provider app and create your profile."
        />
        <StepCard
          phoneFrame={phoneFrame}
          number={2}
          screen={registration}
          title="Add Your Services"
          description="Choose the services you offer and set your prices and working hours."
        />
        <StepCard
          phoneFrame={phoneFrame}
          number={3}
          screen={agenda}
          title="Receive Jobs"
          description="Accept booking requests from pet parents near you and add your own private jobs."
        />
        <StepCard
          phoneFrame={phoneFrame}
          number={4}
          screen={payouts}
          title="Get Paid"
          description="Pet parents pay you directly for every job you complete."
        />
      </div>
    </section>
  );
}
