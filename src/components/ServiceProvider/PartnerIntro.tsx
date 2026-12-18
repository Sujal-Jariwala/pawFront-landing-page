import Img from '../Shared/Img';
import RegisterButton from '../Shared/RegisterButton';
import DotPatternCanvas from '../Shared/DotPatternCanvas';
import Chip from './TradeChip';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: {
    vetIcon: Pic;
    groomerIcon: Pic;
    trainingIcon: Pic;
    shopIcon: Pic;
    sitterIcon: Pic;
    phoneFrame: Pic;
    screenDefault: Pic;
    screenVet: Pic;
    screenTrainer: Pic;
    screenSitter: Pic;
    screenGroomer: Pic;
    screenShelter: Pic;
  };
}

/**
 * "Introducing Pawfront Provider app" — tap a trade to see its registration
 * screen in the phone (Figma 2967:14498). The phone opens on the unanswered
 * "Which of the following defines you?" step (Figma 2967:14945). Desktop chips
 * and phone pills are both rendered and switched by CSS; the phone card is
 * shared.
 */
export default function PartnerIntro({ images }: Props) {
  const {
    vetIcon,
    groomerIcon,
    trainingIcon,
    shopIcon,
    sitterIcon,
    phoneFrame,
    screenDefault,
    screenVet,
    screenTrainer,
    screenSitter,
    screenGroomer,
    screenShelter,
  } = images;
  return (
    <section className="sp__partner-intro" data-sp-partner="">
      <div className="sp__partner-intro-inner">
        <div className="sp__partner-content sp__animate sp__animate--rise" data-animate="">
          <div className="sp__partner-header">
            <p className="sp__partner-eyebrow">Introducing</p>
            <h2 className="sp__section-title">Pawfront Provider app</h2>
            {/* Phones use Figma 2597:12210's own line. */}
            <p className="sp__section-subtitle">
              <span className="phone:hidden!">One app for every pet professional. Tap what you do to see how you can join.</span>
              <span className="desktop:hidden!">Whether you are a Business or a Freelancer. This app is for you</span>
            </p>
          </div>

          {/* Phones: a scrolling row of trade pills. */}
          <div className="sp__partner-mobile-carousel desktop:hidden!">
            <p className="sp__partner-mobile-features-label">Built for</p>
            <div className="sp__partner-mobile-pills" role="tablist" aria-label="Pawfront Provider trades">
              <Chip variant="pill" trade="vet" label="Vet Clinics" icon={vetIcon} />
              <Chip variant="pill" trade="trainer" label="Pet Trainers" icon={trainingIcon} />
              <Chip variant="pill" trade="sitter" label="Pet Sitters" icon={sitterIcon} />
              <Chip variant="pill" trade="groomer" label="Pet Groomer" icon={groomerIcon} />
              <Chip variant="pill" trade="shelter" label="Pet Shops & Shelters" icon={shopIcon} comingSoon />
            </div>
          </div>

          {/* Desktop: the chip grid, then the call to action (on a phone it landed
           between the hero and this heading). */}
          <div className="sp__built-for phone:hidden!">
            <p className="sp__built-for-label">Built for</p>
            <div className="sp__chips" role="group" aria-label="Pawfront Provider trades">
              <Chip variant="chip" trade="vet" label="Vet Clinics" icon={vetIcon} />
              <Chip variant="chip" trade="trainer" label="Pet Trainers" icon={trainingIcon} />
              <Chip variant="chip" trade="sitter" label="Pet Sitters" icon={sitterIcon} />
              <Chip variant="chip" trade="groomer" label="Pet Groomer" icon={groomerIcon} />
              <Chip variant="chip" trade="shelter" label="Pet Shops & Shelters" icon={shopIcon} comingSoon />
            </div>
          </div>
          <RegisterButton className="sp__cta-btn phone:hidden!" source="service-provider-app" />
        </div>

        {/* Dot field carrying the phone. Slides in on desktop (phones keep it
         still — see ServiceProvider.css); on phones a swipe here steps the
         trade. */}
        <div className="sp__partner-card sp__animate sp__animate--slide-left" data-animate="" data-sp-partner-card="">
          <DotPatternCanvas />
          <div className="sp__phone-card sp__partner-phone" data-sp-partner-phone="">
            {/* Every screen is mounted and cross-faded, so a chip never shows a
             blank frame while the next image decodes. */}
            <div className="sp__partner-screens">
              <Img
                src={screenDefault}
                alt="Pawfront Provider registration screen asking which type of provider you are"
                className="sp__partner-screen sp__partner-screen--active"
                data-screen=""
                data-screen-alt="Pawfront Provider registration screen asking which type of provider you are"
              />
              <Img
                src={screenVet}
                alt=""
                className="sp__partner-screen"
                aria-hidden="true"
                data-screen="vet"
                data-screen-alt="Pawfront Provider registration screen for Vet Clinics"
              />
              <Img
                src={screenTrainer}
                alt=""
                className="sp__partner-screen"
                aria-hidden="true"
                data-screen="trainer"
                data-screen-alt="Pawfront Provider registration screen for Pet Trainers"
              />
              <Img
                src={screenSitter}
                alt=""
                className="sp__partner-screen"
                aria-hidden="true"
                data-screen="sitter"
                data-screen-alt="Pawfront Provider registration screen for Pet Sitters"
              />
              <Img
                src={screenGroomer}
                alt=""
                className="sp__partner-screen"
                aria-hidden="true"
                data-screen="groomer"
                data-screen-alt="Pawfront Provider registration screen for Pet Groomer"
              />
              <Img
                src={screenShelter}
                alt=""
                className="sp__partner-screen"
                aria-hidden="true"
                data-screen="shelter"
                data-screen-alt="Pawfront Provider registration screen for Pet Shops & Shelters"
              />
            </div>
            <Img src={phoneFrame} alt="" className="sp__phone-card__frame" />
          </div>
        </div>
      </div>
    </section>
  );
}
