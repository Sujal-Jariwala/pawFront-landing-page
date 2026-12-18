import Img from '../Shared/Img';
import RegisterButton from '../Shared/RegisterButton';
import FeatureCardCarousel from '../Shared/FeatureCardCarousel';
import Slide from './AppSlide';
import Card from './IntroCard';
import type { Pic } from '../../lib/optimize-image';
import { cx } from '../../lib/jsx';

interface Props {
  images: { phoneFrame: Pic; services: Pic; chat: Pic; modify: Pic; buyAdopt: Pic; offer: Pic };
}

/**
 * "Introducing Pawfront App". Desktop and tablet — Figma 3585:18987: the
 * Services screen in a phone on the left, five teal-edged cards on the right
 * in a 2 + 2 + 1 grid. Phones — Figma 3593:388: the same five as one
 * swipeable strip. The phone's screen per card: Services 4099:26114, Chats
 * 4099:24893, Leave a Review 4099:24760, My Bookings 4099:26298 and Paw Shop
 * 4099:26810.
 *
 * The two variants are different markup, so each ships as a template and
 * only the one for the current width is stamped (inside a display:contents
 * wrapper that adds no box).
 */
export default function App({ images }: Props) {
  const { phoneFrame, services, chat, modify, buyAdopt, offer } = images;
  const screens = [
    {
      id: 'services',
      src: services,
      alt: 'Pawfront app Services screen listing Day Care, Night Stay, Groomer, Vet Consultation, Trainer and Breeder',
    },
    { id: 'providers', src: chat, alt: 'Pawfront app Chats screen with conversations with providers' },
    { id: 'free', src: modify, alt: 'Pawfront app Modify Your Booking screen with time slots' },
    { id: 'organised', src: buyAdopt, alt: 'Pawfront app Paw Shop screen listing pets' },
    { id: 'rehome', src: offer, alt: 'Pawfront app Paw Shop Offer a Pet screen with sale and adoption offers' },
  ];
  return (
    <div className="contents" data-pp-app="">
      <template data-bp="phone">
        <section className="pp-app">
          <div className="pp-app__inner">
            <div className="pp-app__copy pp-reveal" data-reveal="">
              <div className="pp-app__header">
                <p className="pp-app__eyebrow">Introducing</p>
                <h2 className="pp-section-title">Pawfront App</h2>
                <p className="pp-section-subtitle">Provides everything your pet needs in one simple app.</p>
              </div>

              <FeatureCardCarousel
                className="pp-app__carousel"
                label="Pawfront App features"
                autoplayMs={3000}
                slideMs={600}
                titles={[
                  'Every pet service, in one app',
                  'Get to know your Service Provider',
                  'Free for Pet Parents',
                  'Your pet’s world, organised',
                  'Rehome your pet’s litter',
                ]}
              >
                <Slide
                  phoneFrame={phoneFrame}
                  active
                  screen={services}
                  title="Every pet service, in one app"
                  description="Find and book sitters, groomers, trainers and vets near you, without searching five different places."
                />
                <Slide
                  phoneFrame={phoneFrame}
                  screen={chat}
                  title="Get to know your Service Provider"
                  description="Chat, meet in person and read reviews from other pet parents, before you book."
                />
                <Slide
                  phoneFrame={phoneFrame}
                  screen={modify}
                  title="Free for Pet Parents"
                  description="Free to use. The price you see is the price you pay your provider."
                />
                <Slide
                  phoneFrame={phoneFrame}
                  screen={buyAdopt}
                  title="Your pet’s world, organised"
                  description="Pet profiles, bookings and invoices all in one place, so nothing gets lost in old messages."
                />
                <Slide
                  phoneFrame={phoneFrame}
                  screen={offer}
                  title="Rehome your pet’s litter"
                  description="Has your pet had a litter? Offer them for sale or adoption to families who'll love them."
                />
              </FeatureCardCarousel>

              <RegisterButton className="pp-app__cta" source="pet-parents-app" />
            </div>
          </div>
        </section>
      </template>

      <template data-bp="desktop">
        <section className="pp-intro">
          <div className="pp-intro__header pp-reveal" data-reveal="">
            <p className="pp-intro__eyebrow">Introducing</p>
            <h2 className="pp-intro__title">Pawfront App</h2>
            <p className="pp-intro__subtitle">Provides everything your pet needs in one simple app.</p>
          </div>

          <div className="pp-intro__body">
            {/* Every screen stays mounted, so the incoming one is already decoded
               when it fades in. The swap state is a data attribute, not a class,
               so it never fights the reveal class on the same element. */}
            <div className="pp-intro__phone pp-reveal" data-reveal="" data-pp-intro-phone="">
              {screens.map((screen, index) => (
                <Img
                  key={index}
                  src={screen.src}
                  alt={index === 0 ? screen.alt : ''}
                  aria-hidden={index === 0 ? undefined : 'true'}
                  className={cx(['pp-intro__phone-screen', { 'pp-intro__phone-screen--active': index === 0 }])}
                  data-intro-screen={screen.id}
                  data-screen-alt={screen.alt}
                />
              ))}
              <Img src={phoneFrame} alt="" className="pp-intro__phone-frame" />
            </div>

            <div className="pp-intro__grid" role="group" aria-label="Pawfront App features">
              <Card
                index={0}
                active
                id="services"
                title="Every pet service, in one app"
                description="Find and book sitters, groomers, trainers and vets near you, without searching five different places."
              />
              <Card
                index={1}
                id="providers"
                title="Get to know your Service Provider"
                description="Chat, meet in person and read reviews from other pet parents, before you book."
              />
              <Card
                index={2}
                id="free"
                title="Free for Pet Parents"
                description="Free to use. The price you see is the price you pay your provider."
              />
              <Card
                index={3}
                id="organised"
                title="Your pet’s world, organised"
                description="Pet profiles, bookings and invoices all in one place, so nothing gets lost in old messages."
              />
              <Card
                index={4}
                id="rehome"
                comingSoon
                title="Rehome your pet’s litter"
                description="Has your pet had a litter? Offer them for sale or adoption to families who'll love them."
              />
            </div>
          </div>
        </section>
      </template>
    </div>
  );
}
