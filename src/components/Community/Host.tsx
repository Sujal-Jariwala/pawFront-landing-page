import Img from '../Shared/Img';
import RegisterButton from '../Shared/RegisterButton';
import HostStep from './HostStep';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { map: Pic; pin: Pic; step1: Pic; step2: Pic; step3: Pic; step4: Pic; phoneFrame: Pic };
}

/**
 * "Host your own pet events" — Figma 3565:20424. A full-width "reach" card
 * with the map bleeding off its right edge and the pin standing up out of it,
 * then four numbered cards with a phone each, cropped at the card's bottom.
 */
export default function Host({ images }: Props) {
  const { map, pin, step1, step2, step3, step4, phoneFrame } = images;
  return (
    <section className="comm-host">
      <div className="comm-host__header" data-motion-group="">
        <p className="comm-eyebrow" data-motion="up">
          For Hosts
        </p>
        <h2 className="community__section-title" data-motion="mask">
          Host your own pet events
        </h2>
        <p className="community__section-subtitle" data-motion="up">
          Create, run and track your event from your phone.
        </p>
      </div>

      <div className="comm-host__grid" data-motion-group="">
        <div className="comm-host__reach" data-motion="up">
          <div className="comm-host__reach-card">
            <Img
              src={map}
              alt="Map of Europe with Switzerland highlighted in red and a location pin above it"
              className="comm-host__map"
              loading="lazy"
            />
            <div className="comm-host__reach-copy">
              <h3 className="comm-host__reach-title">Reach pet lovers across Switzerland</h3>
              <p className="comm-host__reach-body">
                Get exceptional reach for your event with a targeted audience of pet owners and pet professionals.
              </p>
            </div>
            <RegisterButton className="comm-host__cta sp__unlock-button" source="community-host" />
          </div>
          {/* Outside the card so its overflow clip does not cut the pin off. */}
          <Img src={pin} alt="" aria-hidden="true" className="comm-host__pin" loading="lazy" />
        </div>

        <HostStep
          phoneFrame={phoneFrame}
          number={1}
          screen={step1}
          title="Publish your event in minutes"
          description="Describe your event, add a banner, set the price, capacity and publish. It goes live straight away."
        />
        <HostStep
          phoneFrame={phoneFrame}
          number={2}
          screen={step2}
          title="Only 5% commission, waived at launch"
          description="Run your event for free or set a ticket price. Guests pay you directly at the event, and Pawfront's 5% commission on ticket sales is waived at launch."
        />
        <HostStep
          phoneFrame={phoneFrame}
          number={3}
          screen={step3}
          title="Keep track of ticket sales"
          description="At paid events, swipe as each guest pays to mark their payment and record their attendance in one go."
        />
        <HostStep
          phoneFrame={phoneFrame}
          number={4}
          screen={step4}
          title="See how your event did"
          description="Follow your views, shares, confirmed attendees and earnings for every event you host."
        />
      </div>
    </section>
  );
}
