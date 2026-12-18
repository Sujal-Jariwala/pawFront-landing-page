import ServiceSlide from './ServiceSlide';
import ServicePanelCard from './ServicePanelCard';
import ScrollCue from '../Shared/ScrollCue';
import NavButton from '../Shared/NavButton';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: {
    grooming: Pic;
    vet: Pic;
    sitter: Pic;
    trainer: Pic;
    shop: Pic;
    groomingMobile: Pic;
    vetMobile: Pic;
    sitterMobile: Pic;
    trainerMobile: Pic;
    shopMobile: Pic;
    scrollArrow: Pic;
    cardArrow: Pic;
  };
}

/**
 * "Pet care A to Z, in one app".
 *
 * Desktop: a scroll-scrubbed deck, one viewport of runway per card
 * (services-deck.js). Phone: the cards become a row the camera pans across
 * (pinned-pan.js) — different DOM, so each variant ships as a breakpoint
 * template (see lib/breakpoint-swap.js). The phone's "Explore"
 * button sits after the section: inside it the sticky stage would clip it.
 */
export default function Services({ images }: Props) {
  const {
    grooming,
    vet,
    sitter,
    trainer,
    shop,
    groomingMobile,
    vetMobile,
    sitterMobile,
    trainerMobile,
    shopMobile,
    scrollArrow,
    cardArrow,
  } = images;
  return (
    <>
      <section className="services-section" data-services="">
        <div className="services-section__sticky">
          <div className="services-section__header">
            <p className="services-section__tag">For Pet Parents</p>
            <h2 className="services-section__heading">Pet care A to Z, in one app</h2>
            <p className="services-section__subheading">Explore the full range of pet services available on PawFront</p>
          </div>

          <template data-bp="desktop">
            <div className="services-card" data-services-card="">
              <ServiceSlide
                arrow={cardArrow}
                scrollArrow={scrollArrow}
                index={0}
                title="Pet Grooming"
                body="From a quick trim to a full pamper day, book a groomer near you."
                image={grooming}
                mobileImage={groomingMobile}
                color="#1e8089"
                scrim="linear-gradient(to right, #2a7981 0%, rgba(73, 148, 156, 0) 60%)"
              />
              <ServiceSlide
                arrow={cardArrow}
                scrollArrow={scrollArrow}
                index={1}
                title="Vet Consultations"
                body="Get expert advice on your pet's health from qualified vets."
                image={vet}
                mobileImage={vetMobile}
                color="#70784a"
                scrim="linear-gradient(to right, #afa882 0%, rgba(175, 168, 130, 0) 66%)"
              />
              <ServiceSlide
                arrow={cardArrow}
                scrollArrow={scrollArrow}
                index={2}
                title="Pet Sitting"
                body="Day care or overnight stays with a sitter you've met and trust."
                image={sitter}
                mobileImage={sitterMobile}
                color="#ea811b"
                scrim="linear-gradient(to right, #ca7741 0%, rgba(228, 152, 102, 0) 57%)"
              />
              <ServiceSlide
                arrow={cardArrow}
                scrollArrow={scrollArrow}
                index={3}
                title="Pet Training"
                body="Help your pet learn good habits and grow in confidence."
                image={trainer}
                mobileImage={trainerMobile}
                color="#ba5126"
                scrim="linear-gradient(to right, #c86138 0%, rgba(200, 97, 56, 0) 57%)"
              />
              <ServiceSlide
                arrow={cardArrow}
                scrollArrow={scrollArrow}
                index={4}
                title="Become a Pet Parent"
                body="Adopt or buy from other pet parents, verified shelters and responsible breeders."
                image={shop}
                mobileImage={shopMobile}
                color="#a667b8"
                scrim="linear-gradient(to right, #9765c9 0%, rgba(151, 101, 201, 0) 57%)"
              />
            </div>
            {/* No reveal here: the sticky stage clips this on a phone, so the phone
           renders its own copy after the section. */}
            <NavButton href="/pet-parents" className="services-section__explore-cta">
              Explore Pawfront App
            </NavButton>
          </template>

          <template data-bp="phone">
            <div className="spanel__row">
              <ServicePanelCard
                title="Pet Grooming"
                body="From a quick trim to a full pamper day, book a groomer near you."
                image={groomingMobile}
                color="#1e8089"
                crop="50% 70%"
              />
              <ServicePanelCard
                title="Vet Consultations"
                body="Get expert advice on your pet's health from qualified vets."
                image={vetMobile}
                color="#70784a"
                crop="50% 100%"
              />
              <ServicePanelCard
                title="Pet Sitting"
                body="Day care or overnight stays with a sitter you've met and trust."
                image={sitterMobile}
                color="#ea811b"
                crop="50% 85%"
              />
              <ServicePanelCard
                title="Pet Training"
                body="Help your pet learn good habits and grow in confidence."
                image={trainerMobile}
                color="#ba5126"
                crop="50% 85%"
              />
              <ServicePanelCard
                title="Become a Pet Parent"
                body="Adopt or buy from other pet parents, verified shelters and responsible breeders."
                image={shopMobile}
                color="#a667b8"
                crop="50% 100%"
              />
            </div>
            <ScrollCue arrow={scrollArrow} variant="spanel" />
          </template>
        </div>
      </section>

      {/* Phones only. */}
      <div className="services-mobile-cta desktop:hidden!">
        <NavButton href="/pet-parents" className="services-section__explore-cta" data-motion="fade">
          Explore Pawfront App
        </NavButton>
      </div>
    </>
  );
}
