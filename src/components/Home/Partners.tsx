import PartnerCard from './PartnerCard';
import NavButton from '../Shared/NavButton';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { photoCustomers: Pic; photoChat: Pic; photoChatMobile: Pic; photoOneApp: Pic; photoTools: Pic };
}

/**
 * "Professionally manage and grow your business." — every element enters and
 * exits on its own scroll window (partners-scrub.js), with a slower parallax
 * on each photograph.
 */
export default function Partners({ images }: Props) {
  const { photoCustomers, photoChat, photoChatMobile, photoOneApp, photoTools } = images;
  return (
    <section className="psec" data-partners="">
      {/* Phones use Figma 3169:738's own wording. */}
      <h2 className="psec__heading">
        <span className="phone:hidden!">Professionally manage and grow your business.</span>
        <span className="desktop:hidden!">Professionally manage and grow your Business</span>
      </h2>
      <div className="psec__grid">
        <PartnerCard
          id="moreCustomers"
          tint="#dfa62c"
          photo={photoCustomers}
          title="Get more customers"
          desc="Get discovered by pet parents nearby who don't know you yet, and turn them into regular jobs."
        />
        <PartnerCard
          id="chat"
          tint="#9cb69a"
          photo={photoChat}
          mobilePhoto={photoChatMobile}
          title="Chat and meet before you accept"
          desc="Ask your questions and meet in person, so there's trust on both sides before a booking."
        />
        <PartnerCard
          id="oneApp"
          tint="#d1452e"
          photo={photoOneApp}
          title="One app, not five"
          desc="Stop bouncing between five apps to run one business. Pawfront is the only one you will ever need."
        />
        <PartnerCard
          id="tools"
          tint="#6fa1c2"
          photo={photoTools}
          title="Access to professional tools"
          desc="Earnings tracking, analytics and customer management, so you always know how your business is doing."
        />
      </div>
      <div className="psec__cta-row">
        <NavButton href="/service-provider" className="psec__cta">
          Explore Pawfront Provider App
        </NavButton>
      </div>
    </section>
  );
}
