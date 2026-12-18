import Accordion from '../Shared/Accordion';
import FaqItem from '../Shared/FaqItem';

/** FAQs — Figma 2169:20399: two columns, the shorter one on the left. */
export default function Faqs() {
  return (
    <section className="sp__faqs" data-sp-faqs="">
      <div className="sp__faqs-inner">
        <h2 className="sp__faqs-title sp__animate sp__animate--rise" data-animate="">
          FAQs
        </h2>
        <Accordion className="sp__faqs-grid" itemOpen="sp__faq-item--open" panelOpen="sp__faq-answer-wrap--open">
          <div className="sp__faqs-col">
            <FaqItem prefix="sp__faq-" index={0} question="What is the Pawfront Provider app?">
              Pawfront is a Swiss marketplace that connects pet parents with pet service providers. You list your services, receive booking
              requests, run the job in the app and keep a record of everything in one place. Pawfront Provider helps you gain more customers
              and run your daily business professionally using the in-app tools. Pawfront is operated by LitterSoft GmbH in Zurich.
            </FaqItem>
            <FaqItem prefix="sp__faq-" index={1} question="What does it cost to be on Pawfront Provider?">
              Free to join and free to list. There is no subscription, onboarding, registration, verification, listing, placement or
              advertising fee. Pawfront charges a commission of 5% on the agreed price of bookings you have been paid for, and that
              commission is waived in full at launch.
            </FaqItem>
            <FaqItem prefix="sp__faq-" index={2} question="How do I join as a provider?">
              Download the Pawfront Provider app from the Apple App Store or Google Play, register, choose your persona, and set up your
              profile, your services, your prices, your capacity and your working hours. If your category requires documents, upload them
              and wait for Pawfront to approve them before you go live. Vets go live once Pawfront has also checked their entry in the Swiss
              federal register of medical professions.
            </FaqItem>
            <FaqItem prefix="sp__faq-" index={3} question="Do I need to be a registered business?">
              Not necessarily. You can join as a freelancer. But if you board five or more animals at a time, you do need to be a registered
              business. Whichever you choose, you are responsible for your own registration, licensing and tax position.
            </FaqItem>
            <FaqItem prefix="sp__faq-" index={4} question="Am I working for Pawfront?">
              No. You are independent and you run your own business. You set your prices, your hours and your rules, and you choose which
              bookings to accept. Pawfront is not your employer or your agent, and the contract for each job is between you and the pet
              parent (your customer).
            </FaqItem>
          </div>

          <div className="sp__faqs-col">
            <FaqItem prefix="sp__faq-" index={0} question="How do I set my prices?">
              You set a price for each service on your profile. The total a pet parent sees before confirming is the agreed price. It is the
              whole amount they pay, and Pawfront adds nothing to it. It is very important that you set your price with Pawfront's 5%
              commission in mind. The price page shows you the commission on the price you enter and the amount left with you.
            </FaqItem>
            <FaqItem prefix="sp__faq-" index={1} question="How do booking requests work?">
              A pet parent chooses your service, a date and a price and sends you a request. Once you receive the booking request, you can
              open their public profile, see their pet, and chat with them before you decide. Then you accept or decline, within 24 hours of
              the request arriving.
            </FaqItem>
            <FaqItem prefix="sp__faq-" index={2} question="What is a Private Job?">
              A job you got outside the Pawfront marketplace and record in the Provider app so your own scheduling and earnings records are
              complete. It is shown together with your marketplace jobs in your agenda. You manually add a private job once, and it gets
              integrated into the agenda, Payouts, Pawprints and job status'.
            </FaqItem>
            <FaqItem prefix="sp__faq-" index={3} question="How do I get paid?">
              Directly by the pet parent, outside the Pawfront apps, by any method you both agree. No money passes through Pawfront at any
              stage, so there is no wallet, no balance and no payout from Pawfront. However, upon receiving the money, you must perform the
              swipe action in-app to confirm money received. This action is the trigger for your customer invoice generation, Payouts being
              updated, job status being updated, and Pawprints being updated.
            </FaqItem>
            <FaqItem prefix="sp__faq-" index={4} question="What if I'm not paid after my service?">
              Record the booking as Payment Unpaid. The pet parent is notified and has 24 hours to dispute it, and an unpaid service is the
              heaviest entry against their reliability score. Recovering the money is a matter directly between you and them. Pawfront is
              not a collection agent and cannot pursue cash payments, recover or reimburse any amount.
            </FaqItem>
            <FaqItem prefix="sp__faq-" index={5} question="How do I know if a pet parent is reliable?">
              Pawfront keeps a reliability record for every pet parent, based on their late cancellations, no-shows and unpaid services. If
              a pet parent's record falls below the threshold Pawfront applies, you see a red flag on their booking request before you
              accept. The choice is then yours, and you never have to give a reason for declining. You can also chat with the pet parent and
              meet them before you decide.
            </FaqItem>
          </div>
        </Accordion>
      </div>
    </section>
  );
}
