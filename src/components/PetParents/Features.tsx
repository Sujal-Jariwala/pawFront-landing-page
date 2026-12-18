import FeatureCardCarousel from '../Shared/FeatureCardCarousel';
import Slide from './FeatureSlide';
import Card from './FeatureCard';
import type { Pic } from '../../lib/optimize-image';
import { cx, css } from '../../lib/jsx';

interface Props {
  images: { grooming: Pic; veterinary: Pic; petsitting: Pic; pettraining: Pic; petsale: Pic; adoption: Pic; checkmark: Pic };
}

/**
 * "What's Available on Pawfront App". Desktop: a tab row over one card.
 * Phone (Figma 3299:387): the tabs and the card become one swipeable strip.
 * The copy for each service is listed once here and feeds both variants,
 * which ship as templates (only the one for the current width is stamped).
 */
export default function Features({ images }: Props) {
  const { grooming, veterinary, petsitting, pettraining, petsale, adoption, checkmark } = images;
  const services = [
    {
      id: 'grooming',
      image: grooming,
      name: 'Grooming',
      description: 'Book a professional groomer for any grooming need.',
      features: [
        'Choose from 18 grooming services',
        'Find groomers who specialise in your breed',
        'Book a time that suits you and your pet',
      ],
    },
    {
      id: 'veterinary',
      image: veterinary,
      name: 'Veterinary Care',
      description: "Get expert medical care to support your pet's overall health.",
      features: [
        'Book a vet consultation whenever your pet needs one',
        'Licensed vets, checked by Pawfront',
        'Home visits, where the vet offers them',
      ],
    },
    {
      id: 'petsitting',
      image: petsitting,
      name: 'Pet Sitting',
      description: "Leave your pet in good hands, whether you're at work or on holiday.",
      features: ['Day Care for up to 12 hours', "Night Stay for when you're away overnight", "At the sitter's home, or in yours"],
    },
    {
      id: 'pettraining',
      image: pettraining,
      name: 'Pet Training',
      description: 'Help your pet learn good habits with a professional trainer.',
      features: ['Meet the trainer before you book', "Lessons tailored to your pet's needs", 'Book private sessions with a local trainer'],
    },
    {
      id: 'petsale',
      image: petsale,
      name: 'Buy a Pet',
      description: 'Find the breed you want, from licensed shops.',
      features: [
        'Rare and popular breeds',
        "Check out each pet's profile and health history",
        'Meet the pet and seller to find the right match',
      ],
      comingSoon: 'Coming soon!',
    },
    {
      id: 'adoption',
      image: adoption,
      name: 'Adopt a Pet',
      description: 'Adopt your next pet from a shelter near you.',
      features: ["Read each pet's story and personality", 'Visit them before you decide', 'Know the adoption terms before you commit'],
      comingSoon: 'Coming Soon!',
    },
  ];
  return (
    <section className="pp-features" data-pp-features="">
      <div className="pp-features__header pp-reveal" data-reveal="">
        <h2 className="pp-section-title">What’s Available on Pawfront App</h2>
        <p className="pp-section-subtitle">
          Explore the full range of pet services, offered by local providers who set their own prices and availability.
        </p>
      </div>

      <template data-bp="phone">
        <FeatureCardCarousel
          className="pp-features__carousel"
          label="Pawfront services"
          autoplayMs={3000}
          slideMs={600}
          titles={services.map((service) => service.name)}
        >
          {services.map((service, index) => (
            <Slide key={index} {...service} active={index === 0} />
          ))}
        </FeatureCardCarousel>
      </template>

      <template data-bp="desktop">
        <div className="pp-features__tabs pp-reveal" data-reveal="" style={css('--reveal-delay: 60ms')}>
          {services.map((service, index) => (
            <button
              key={index}
              type="button"
              className={cx(['pp-features__tab', { 'pp-features__tab--active': index === 0 }])}
              data-feature-tab={service.id}
            >
              {service.name}
            </button>
          ))}
        </div>
        {services.map((service, index) => (
          <Card key={index} {...service} checkmark={checkmark} active={index === 0} />
        ))}
      </template>
    </section>
  );
}
