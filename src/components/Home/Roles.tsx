import RoleCard from './RoleCard';
import ScrollCue from '../Shared/ScrollCue';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: {
    petSitter: Pic;
    petTrainer: Pic;
    vet: Pic;
    petShop: Pic;
    groomer: Pic;
    petShelter: Pic;
    petSitterMobile: Pic;
    petTrainerMobile: Pic;
    vetMobile: Pic;
    petShopMobile: Pic;
    groomerMobile: Pic;
    petShelterMobile: Pic;
    scrollArrow: Pic;
  };
}

/**
 * "Run your business with Pawfront Provider App" — six professions.
 * Desktop: an arc that rises card by card while pinned (roles-arc.js), in
 * Figma 3670:12440's order. Phone: a panned row in Figma 2299:11884's order
 * (pinned-pan.js). The two orders and headings ship as breakpoint templates.
 */
export default function Roles({ images }: Props) {
  const {
    petSitter,
    petTrainer,
    vet,
    petShop,
    groomer,
    petShelter,
    petSitterMobile,
    petTrainerMobile,
    vetMobile,
    petShopMobile,
    groomerMobile,
    petShelterMobile,
    scrollArrow,
  } = images;
  return (
    <section className="roles__track" data-roles="">
      <div className="roles">
        <div className="roles__header" data-motion-group="">
          {/* The mask sits on the paragraph and the gradient on the span inside:
           `background-clip: text` over a transformed box renders nothing. */}
          <p className="roles__subtitle" data-motion="mask">
            <span className="roles__subtitle-ink">For Freelancers &amp; Business Owners</span>
          </p>
          <h2 className="roles__heading">
            <template data-bp="desktop">
              <span className="roles__heading-line" data-motion="mask">
                Run your business with
              </span>{' '}
              <span className="roles__highlight" data-motion="mask">
                Pawfront Provider App
              </span>
            </template>
            <template data-bp="phone">
              <span className="roles__heading-line" data-motion="mask">
                Run your business with
              </span>{' '}
              <span className="roles__heading-line" data-motion="mask">
                Pawfront Provider app
              </span>
            </template>
          </h2>
          <p className="roles__built-for">For every Profession</p>
        </div>

        <div className="roles__arc">
          <template data-bp="desktop">
            <RoleCard name="Pet Sitter" index={0} color="#214843" image={petSitter} mobileImage={petSitterMobile} arcOffset={174} />
            <RoleCard name="Pet Trainer" index={1} color="#321f0c" image={petTrainer} mobileImage={petTrainerMobile} arcOffset={81} />
            <RoleCard name="Groomer" index={2} color="#1a1f1b" image={groomer} mobileImage={groomerMobile} arcOffset={0} />
            <RoleCard name="Pet Shop" index={3} color="#3c273c" image={petShop} mobileImage={petShopMobile} arcOffset={0} />
            <RoleCard name="Vet" index={4} color="#4b3a2c" image={vet} mobileImage={vetMobile} arcOffset={81} />
            <RoleCard name="Pet Shelter" index={5} color="#2d3824" image={petShelter} mobileImage={petShelterMobile} arcOffset={174} />
          </template>
          <template data-bp="phone">
            <RoleCard name="Pet Sitter" color="#214843" image={petSitter} mobileImage={petSitterMobile} />
            <RoleCard name="Pet Trainer" color="#321f0c" image={petTrainer} mobileImage={petTrainerMobile} />
            <RoleCard name="Vet" color="#4b3a2c" image={vet} mobileImage={vetMobile} />
            <RoleCard name="Pet Shop" color="#3c273c" image={petShop} mobileImage={petShopMobile} />
            <RoleCard name="Groomer" color="#1a1f1b" image={groomer} mobileImage={groomerMobile} />
            <RoleCard name="Pet Shelter" color="#2d3824" image={petShelter} mobileImage={petShelterMobile} />
          </template>
        </div>

        <template data-bp="phone">
          <ScrollCue arrow={scrollArrow} variant="roles" />
        </template>
      </div>
    </section>
  );
}
