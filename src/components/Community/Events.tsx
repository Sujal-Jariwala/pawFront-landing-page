import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { cx } from '../../lib/jsx';

interface Props {
  images: {
    adoption: Pic;
    celebrations: Pic;
    health: Pic;
    charity: Pic;
    shows: Pic;
    sports: Pic;
    talks: Pic;
    training: Pic;
    walks: Pic;
    meetups: Pic;
  };
}

/**
 * "Events for every pet lover" — Figma 3755:298. Each category is a card: its
 * photo on top, its name and a line about it underneath. The current one sits
 * full size in the middle and its neighbours peek in smaller at either side;
 * the arrows and dots step through them, as do a click on a side card, a
 * swipe, a mouse drag and ← / →. Behaviour: the script below.
 */
export default function Events({ images }: Props) {
  const { adoption, celebrations, health, charity, shows, sports, talks, training, walks, meetups } = images;
  const categories = [
    {
      image: adoption,
      label: 'Adoption and Rescue',
      description: 'Events where pets looking for a home meet their future families, such as shelter open days and adoption days.',
      imageAlt: 'Two volunteers in Rescue t-shirts petting two cats on a wooden bench',
    },
    {
      image: celebrations,
      label: 'Celebrations',
      description: 'Seasonal parties, birthdays and festive photo days where pets and their people celebrate together.',
      imageAlt: 'Two dogs in Christmas scarves posing for a photographer in front of a lit tree',
    },
    {
      image: health,
      label: 'Health and Wellness',
      description: 'Check-up days, vaccination drives and wellness sessions run by vets and pet-care professionals.',
      imageAlt: 'Two vets checking a cat on an examination table at an outdoor clinic',
    },
    {
      image: charity,
      label: 'Charity and Volunteering',
      description: 'Fundraisers, donation drives and volunteer days that support shelters and animal-welfare causes.',
      imageAlt: 'Volunteers with a donation jar and a dog wearing an Adopt Me bandana',
    },
    {
      image: shows,
      label: 'Shows and Demonstrations',
      description: 'Breed shows, talent displays and demonstrations where pets get to show what they can do.',
      imageAlt: 'Two owners with a golden retriever and a dalmatian wearing prize rosettes',
    },
    {
      image: sports,
      label: 'Sports and Competitions',
      description: 'Agility trials, dog sports and friendly competitions for active pets and their owners.',
      imageAlt: 'A border collie leaping a jump on an agility course',
    },
    {
      image: talks,
      label: 'Talks and Learning',
      description: 'Talks, workshops and Q&As where experts share advice on pet health, behaviour and care.',
      imageAlt: 'A speaker presenting to an audience beside a slide of a golden retriever',
    },
    {
      image: training,
      label: 'Training and Workshops',
      description: 'Group classes and hands-on workshops for puppies, young dogs and anyone working on good manners.',
      imageAlt: 'Owners and their puppies at an outdoor training class',
    },
    {
      image: walks,
      label: 'Walks and Outdoors',
      description: 'Group walks, hikes and outdoor adventures with other pet owners near you.',
      imageAlt: 'Three hikers walking Bernese mountain dogs along a forest trail',
    },
    {
      image: meetups,
      label: 'Meetups and Socials',
      description: 'Relaxed get-togethers in parks and cafés where pets play and their owners make new friends.',
      imageAlt: 'A group of friends relaxing on the grass with their dogs',
    },
  ];
  return (
    <section className="comm-events-track" data-comm-events="">
      <div className="comm-events" aria-roledescription="carousel" aria-label="Event categories">
        <h2 className="comm-events__title" data-motion="mask">
          Events for every pet lover
        </h2>
        <div className="comm-events__viewport">
          <ul className="comm-events__row">
            {categories.map((category, index) => (
              <li
                key={index}
                className={cx(['comm-events__card', { 'comm-events__card--active': index === 0 }])}
                aria-hidden={index === 0 ? undefined : 'true'}
                data-label={category.label}
              >
                <div className="comm-events__media">
                  <Img src={category.image} alt={category.imageAlt} className="comm-events__image" />
                </div>
                <div className="comm-events__body">
                  <h3 className="comm-events__label">{category.label}</h3>
                  <p className="comm-events__desc">{category.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="comm-events__controls">
          <button
            type="button"
            className="comm-events__arrow comm-events__arrow--prev"
            disabled
            aria-label="Previous event category"
            data-step="-1"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <polyline points="15 5 8 12 15 19"></polyline>
            </svg>
          </button>
          <div className="comm-events__dots">
            {categories.map((category, index) => (
              <button
                key={index}
                type="button"
                className={cx(['comm-events__dot', { 'comm-events__dot--active': index === 0 }])}
                aria-label={category.label}
                aria-current={index === 0 ? 'true' : undefined}
              >
                {index === 0 && <span className="comm-events__dot-fill" aria-hidden="true" />}
              </button>
            ))}
          </div>
          <button type="button" className="comm-events__arrow comm-events__arrow--next" aria-label="Next event category" data-step="1">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <polyline points="9 5 16 12 9 19"></polyline>
            </svg>
          </button>
        </div>
        <p className="comm-events__status" aria-live="polite">
          Adoption and Rescue, 1 of {categories.length}
        </p>
      </div>
    </section>
  );
}
