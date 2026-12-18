import Img from '../Shared/Img';
import FeatureCardCarousel from '../Shared/FeatureCardCarousel';
import Slide from './InsideSlide';
import Copy from './InsideCopy';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: {
    arrow: Pic;
    phoneFrame: Pic;
    agenda: Pic;
    workingHours: Pic;
    chats: Pic;
    customers: Pic;
    pawprints: Pic;
    payouts: Pic;
    bullet: Pic;
  };
}

/**
 * "A look inside the app" — Figma 3519:12100. Desktop: six tabs beside a
 * phone whose screen cross-fades per tab. Phone: one carousel card per tab.
 */
export default function Inside({ images }: Props) {
  const { arrow, phoneFrame, agenda, workingHours, chats, customers, pawprints, payouts, bullet } = images;
  return (
    <section className="sp__inside" data-sp-inside="">
      <h2 className="sp__inside-title sp__animate sp__animate--rise" data-animate="">
        A look inside the app
      </h2>

      <template data-bp="phone">
        <FeatureCardCarousel
          className="sp__inside-carousel"
          label="Pawfront Provider app features"
          autoplayMs={3000}
          slideMs={600}
          titles={['Agenda', 'Working Hours', 'Chats', 'Customers', 'Pawprints', 'Payouts']}
        >
          <Slide
            phoneFrame={phoneFrame}
            active
            title="Agenda"
            subtitle="See every job you take on in one calendar."
            screen={agenda}
            screenAlt="Agenda screen in the Pawfront Provider app"
          >
            <li>Every job you accept appears in your agenda automatically.</li>
            <li>Private jobs you add go into the same agenda, so you never need a second calendar.</li>
            <li>Push notifications remind you of upcoming jobs so you're always on time.</li>
          </Slide>
          <Slide
            phoneFrame={phoneFrame}
            title="Working Hours"
            subtitle="Work the hours that suit you."
            screen={workingHours}
            screenAlt="Working hours screen in the Pawfront Provider app"
          >
            <li>Set your weekly hours when you register, and change them whenever your week changes.</li>
            <li>Block days off and holidays so nobody can book you while you are away.</li>
            <li>Add buffer time between jobs and cap how many pets you take per slot, so bookings never overlap.</li>
          </Slide>
          <Slide
            phoneFrame={phoneFrame}
            title="Chats"
            subtitle="Talk to pet parents without leaving the app."
            screen={chats}
            screenAlt="Chats screen in the Pawfront Provider app"
          >
            <li>Chat in real time before and after a booking, with no paywall before the conversation starts.</li>
            <li>Send confirmations, reminders and updates about the pet from the same thread.</li>
            <li>Keep every conversation in one inbox instead of long email chains.</li>
          </Slide>
          <Slide
            phoneFrame={phoneFrame}
            title="Customers"
            subtitle="Keep every customer and their history in one place."
            screen={customers}
            screenAlt="Customers screen in the Pawfront Provider app"
          >
            <li>See the pet parents you have worked with and open their full booking history.</li>
            <li>Check previous services and preferences before a repeat visit.</li>
            <li>Keep private customers next to your marketplace ones, in the same list.</li>
          </Slide>
          <Slide
            phoneFrame={phoneFrame}
            title="Pawprints"
            subtitle="See how your services are performing."
            screen={pawprints}
            screenAlt="Pawprints performance screen in the Pawfront Provider app"
          >
            <li>Track views, taps, likes, chats and bookings for every service you list.</li>
            <li>Follow your ratings and review history as they come in.</li>
            <li>Compare the week, the month or the quarter to see what is working.</li>
          </Slide>
          <Slide
            phoneFrame={phoneFrame}
            title="Payouts"
            subtitle="Know exactly what you are getting paid."
            screen={payouts}
            screenAlt="Payouts screen in the Pawfront Provider app"
          >
            <li>Receive weekly digital payouts for the jobs you complete.</li>
            <li>See your next payout date, the amount and the jobs it covers.</li>
            <li>Review every past payout and its status in one record.</li>
          </Slide>
        </FeatureCardCarousel>
      </template>

      <template data-bp="desktop">
        <Img src={arrow} alt="" className="sp__inside-arrow" aria-hidden="true" />

        <div className="sp__inside-layout">
          <div className="sp__inside-tabs" role="tablist" aria-label="Pawfront Provider app features">
            <button
              type="button"
              role="tab"
              id="sp-inside-tab-agenda"
              aria-selected="true"
              aria-controls="sp-inside-panel"
              className="sp__inside-tab sp__inside-tab--active"
              data-tab="agenda"
            >
              Agenda
            </button>
            <button
              type="button"
              role="tab"
              id="sp-inside-tab-workingHours"
              aria-selected="false"
              aria-controls="sp-inside-panel"
              className="sp__inside-tab"
              data-tab="workingHours"
            >
              Working Hours
            </button>
            <button
              type="button"
              role="tab"
              id="sp-inside-tab-chats"
              aria-selected="false"
              aria-controls="sp-inside-panel"
              className="sp__inside-tab"
              data-tab="chats"
            >
              Chats
            </button>
            <button
              type="button"
              role="tab"
              id="sp-inside-tab-customers"
              aria-selected="false"
              aria-controls="sp-inside-panel"
              className="sp__inside-tab"
              data-tab="customers"
            >
              Customers
            </button>
            <button
              type="button"
              role="tab"
              id="sp-inside-tab-pawprints"
              aria-selected="false"
              aria-controls="sp-inside-panel"
              className="sp__inside-tab"
              data-tab="pawprints"
            >
              Pawprints
            </button>
            <button
              type="button"
              role="tab"
              id="sp-inside-tab-payouts"
              aria-selected="false"
              aria-controls="sp-inside-panel"
              className="sp__inside-tab"
              data-tab="payouts"
            >
              Payouts
            </button>
          </div>

          <div
            className="sp__inside-panel sp__animate sp__animate--rise"
            data-animate=""
            id="sp-inside-panel"
            role="tabpanel"
            aria-labelledby="sp-inside-tab-agenda"
          >
            <div className="sp__inside-mockup">
              <div className="sp__phone-card sp__inside-phone" data-sp-inside-phone="">
                {/* Mounted once per tab and cross-faded: never an empty frame. */}
                <div className="sp__inside-screens">
                  <Img
                    src={agenda}
                    alt="Agenda screen in the Pawfront Provider app"
                    className="sp__inside-screen sp__inside-screen--active"
                    data-screen-alt="Agenda screen in the Pawfront Provider app"
                  />
                  <Img
                    src={workingHours}
                    alt=""
                    className="sp__inside-screen"
                    aria-hidden="true"
                    data-screen-alt="Working hours screen in the Pawfront Provider app"
                  />
                  <Img
                    src={chats}
                    alt=""
                    className="sp__inside-screen"
                    aria-hidden="true"
                    data-screen-alt="Chats screen in the Pawfront Provider app"
                  />
                  <Img
                    src={customers}
                    alt=""
                    className="sp__inside-screen"
                    aria-hidden="true"
                    data-screen-alt="Customers screen in the Pawfront Provider app"
                  />
                  <Img
                    src={pawprints}
                    alt=""
                    className="sp__inside-screen"
                    aria-hidden="true"
                    data-screen-alt="Pawprints performance screen in the Pawfront Provider app"
                  />
                  <Img
                    src={payouts}
                    alt=""
                    className="sp__inside-screen"
                    aria-hidden="true"
                    data-screen-alt="Payouts screen in the Pawfront Provider app"
                  />
                </div>
                <Img src={phoneFrame} alt="" className="sp__phone-card__frame" />
              </div>
            </div>
            <Copy
              bullet={bullet}
              active
              tab="agenda"
              title="Agenda"
              subtitle="See every job you take on in one calendar."
              points={[
                'Every job you accept appears in your agenda automatically.',
                'Private jobs you add go into the same agenda, so you never need a second calendar.',
                "Push notifications remind you of upcoming jobs so you're always on time.",
              ]}
            />
            <Copy
              bullet={bullet}
              tab="workingHours"
              title="Working Hours"
              subtitle="Work the hours that suit you."
              points={[
                'Set your weekly hours when you register, and change them whenever your week changes.',
                'Block days off and holidays so nobody can book you while you are away.',
                'Add buffer time between jobs and cap how many pets you take per slot, so bookings never overlap.',
              ]}
            />
            <Copy
              bullet={bullet}
              tab="chats"
              title="Chats"
              subtitle="Talk to pet parents without leaving the app."
              points={[
                'Chat in real time before and after a booking, with no paywall before the conversation starts.',
                'Send confirmations, reminders and updates about the pet from the same thread.',
                'Keep every conversation in one inbox instead of long email chains.',
              ]}
            />
            <Copy
              bullet={bullet}
              tab="customers"
              title="Customers"
              subtitle="Keep every customer and their history in one place."
              points={[
                'See the pet parents you have worked with and open their full booking history.',
                'Check previous services and preferences before a repeat visit.',
                'Keep private customers next to your marketplace ones, in the same list.',
              ]}
            />
            <Copy
              bullet={bullet}
              tab="pawprints"
              title="Pawprints"
              subtitle="See how your services are performing."
              points={[
                'Track views, taps, likes, chats and bookings for every service you list.',
                'Follow your ratings and review history as they come in.',
                'Compare the week, the month or the quarter to see what is working.',
              ]}
            />
            <Copy
              bullet={bullet}
              tab="payouts"
              title="Payouts"
              subtitle="Know exactly what you are getting paid."
              points={[
                'Receive weekly digital payouts for the jobs you complete.',
                'See your next payout date, the amount and the jobs it covers.',
                'Review every past payout and its status in one record.',
              ]}
            />
          </div>
        </div>
      </template>
    </section>
  );
}
