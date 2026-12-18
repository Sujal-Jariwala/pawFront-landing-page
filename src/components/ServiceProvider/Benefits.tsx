import BenefitCard from './BenefitCard';
import BenefitSlide from './BenefitSlide';
import FeatureCardCarousel from '../Shared/FeatureCardCarousel';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: {
    boss: Pic;
    business: Pic;
    who: Pic;
    customers: Pic;
    bring: Pic;
    customersMobile: Pic;
    businessMobile: Pic;
    bossMobile: Pic;
    whoMobile: Pic;
    bringMobile: Pic;
  };
}

/**
 * "What's in it for you" — Figma 3498:12622. Desktop: five photo cards in two
 * rows whose columns don't line up (figures read off the 1284-wide frame).
 * Phone: the same five as a self-advancing carousel (3s hold, 0.6s slide).
 */
export default function Benefits({ images }: Props) {
  const { boss, business, who, customers, bring, customersMobile, businessMobile, bossMobile, whoMobile, bringMobile } = images;
  return (
    <section className="sp__benefits" data-sp-benefits="">
      <h2 className="sp__benefits-title sp__animate sp__animate--rise" data-animate="">
        What’s in it for you
      </h2>

      <template data-bp="phone">
        <FeatureCardCarousel
          className="sp__benefits-carousel"
          label="What’s in it for you"
          autoplayMs={3000}
          slideMs={600}
          titles={[
            'Get more customers',
            'Know your business better',
            'Be your own boss',
            'Know who you are working with',
            'Bring your own customers',
          ]}
        >
          <BenefitSlide
            active
            photo={customersMobile}
            title="Get more customers"
            desc="Get discovered by pet parents nearby who don't know you yet, and turn them into regular jobs."
            imageAlt="Pet groomer on her phone, surrounded by hands holding phones"
          />
          <BenefitSlide
            photo={businessMobile}
            title="Know your business better"
            desc="See your profile views, bookings, earnings and ratings for the week, month or quarter, all in one dashboard."
            imageAlt="Pet professional reviewing a clipboard beside a cat wearing glasses"
          />
          <BenefitSlide
            photo={bossMobile}
            title="Be your own boss"
            desc="You set your prices, your hours and your rules, and you choose which bookings to accept."
            imageAlt="Pet professional wearing a My Rules cap, standing with a border collie"
          />
          <BenefitSlide
            photo={whoMobile}
            title="Know who you are working with"
            desc="Chat with pet parents and meet them before you accept, so you only take jobs that suit you."
            imageAlt="A pet parent and a provider greeting each other's dogs"
          />
          <BenefitSlide
            photo={bringMobile}
            title="Bring your own customers"
            desc="Add jobs from customers you already have and manage them next to your Pawfront bookings, with no commission."
            imageAlt="Dog walker pulling a wagon of cats labelled Regulars"
          />
        </FeatureCardCarousel>
      </template>

      <template data-bp="desktop">
        <div className="sp__benefits-grid">
          <div className="sp__benefits-row sp__benefits-row--1">
            <BenefitCard
              id="boss"
              photo={boss}
              width="29.5171%"
              gap="0"
              ratio="379 / 381"
              delay={0}
              title="Be your own boss"
              desc="You set your prices, your hours and your rules, and you choose which bookings to accept."
              imageAlt="Pet professional wearing a My Rules cap, standing with a border collie"
            />
            <BenefitCard
              id="business"
              photo={business}
              width="29.9065%"
              gap="1.2461%"
              ratio="384 / 381"
              delay={80}
              title="Know your business better"
              desc="See your profile views, bookings, earnings and ratings for the week, month or quarter, all in one dashboard."
              imageAlt="Pet professional reviewing a clipboard beside a cat wearing glasses"
            />
            <BenefitCard
              id="who"
              photo={who}
              width="38.2399%"
              gap="1.0903%"
              ratio="491 / 381"
              delay={160}
              title="Know who you are working with"
              desc="Chat with pet parents and meet them before you accept, so you only take jobs that suit you."
              imageAlt="A pet parent and a provider greeting each other's dogs"
            />
          </div>
          <div className="sp__benefits-row sp__benefits-row--2">
            <BenefitCard
              id="customers"
              photo={customers}
              width="49.7664%"
              gap="0"
              ratio="639 / 448"
              delay={0}
              title="Get more customers"
              desc="Get discovered by pet parents nearby who don't know you yet, and turn them into regular jobs."
              imageAlt="Pet groomer on her phone, surrounded by hands holding phones"
            />
            <BenefitCard
              id="bring"
              photo={bring}
              width="48.9875%"
              gap="1.2461%"
              ratio="629 / 448"
              delay={80}
              title="Bring your own customers"
              desc="Add jobs from customers you already have and manage them next to your Pawfront bookings, with no commission."
              imageAlt="Dog walker pulling a wagon of cats labelled Regulars"
            />
          </div>
        </div>
      </template>
    </section>
  );
}
