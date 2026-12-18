import FeatureCardCarousel from '../Shared/FeatureCardCarousel';
import Slide from './HighlightSlide';
import DiscoverCard from './DiscoverCard';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { highlightDiscover: Pic; highlightCreate: Pic; highlightJoin: Pic; discover: Pic; join: Pic; host: Pic };
}

/**
 * "Introducing Pawfront Community". Phones (Figma 3379:21301): the three
 * highlights as a full-photo card carousel. Desktop and tablet (Figma
 * 3565:20290): three photo cards, 399 × 380 on the 1440 board, 42px apart.
 *
 * Different markup per breakpoint, so each ships as a template and only the
 * current one is stamped (inside a display:contents wrapper).
 */
export default function Introducing({ images }: Props) {
  const { highlightDiscover, highlightCreate, highlightJoin, discover, join, host } = images;
  return (
    <div className="contents" data-comm-intro="">
      <template data-bp="phone">
        <section className="comm-highlights">
          <div className="comm-highlights__header" data-motion-group="">
            <p className="comm-highlights__eyebrow" data-motion="up">
              Introducing
            </p>
            <h2 className="comm-highlights__title" data-motion="mask">
              Pawfront Community
            </h2>
            <p className="comm-highlights__subtitle" data-motion="up">
              Discover, join &amp; create pet events around you.
            </p>
          </div>
          <FeatureCardCarousel
            className="comm-highlights__carousel"
            data-motion="up"
            label="Pawfront Community highlights"
            autoplayMs={3000}
            slideMs={600}
            titles={['Discover trending Pet Events', 'Create your own Pet Events', 'Join your neighbourhood Pet Community']}
          >
            <Slide
              active
              image={highlightDiscover}
              title="Discover trending Pet Events"
              body="Find meetups, walks, workshops, shows and more, near you or anywhere in Switzerland."
            />
            <Slide
              image={highlightCreate}
              title="Create your own Pet Events"
              body="Plan and host your own pet gathering, from casual park meetups to organized adoption days."
            />
            <Slide
              image={highlightJoin}
              title="Join your neighbourhood Pet Community"
              body="Connect with fellow pet lovers, grow your local pet community and never miss a moment."
            />
          </FeatureCardCarousel>
        </section>
      </template>

      <template data-bp="desktop">
        <section className="comm-discover">
          <div className="comm-discover__header" data-motion-group="">
            <p className="comm-eyebrow" data-motion="up">
              Introducing
            </p>
            <h2 className="community__section-title" data-motion="mask">
              Pawfront Community
            </h2>
            <p className="community__section-subtitle" data-motion="up">
              Discover, join and host pet events near you.
            </p>
          </div>
          <div className="comm-discover__grid" data-motion-group="">
            <DiscoverCard
              id="discover"
              image={discover}
              title="Discover Events Near You"
              body="Find meetups, walks, workshops, shows and more, near you or anywhere in Switzerland."
              imageAlt="White cat looking through a pair of binoculars"
            />
            <DiscoverCard
              id="join"
              image={join}
              title="Join The Events You Love"
              body="Find the most popular dog walks, adoption drives, meetups & pet markets happening near you."
              imageAlt="French bulldog in a party hat holding an event ticket in its mouth"
            />
            <DiscoverCard
              id="host"
              image={host}
              title="Host Your Own Events"
              body="Bring pet lovers together with an event of your own, big or small, free or paid."
              imageAlt="Hand holding a phone showing the Pawfront event list with a Create button"
            />
          </div>
        </section>
      </template>
    </div>
  );
}
