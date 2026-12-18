import Accordion from '../Shared/Accordion';
import Faq from './FaqItem';

/**
 * Community FAQs. The motion group sits on the container rather than on each
 * column, so the two columns cascade as one list.
 */
export default function Faqs() {
  return (
    <section className="community__faqs" data-comm-faqs="">
      <h2 className="community__faqs-title" data-motion="mask">
        FAQs
      </h2>
      <Accordion
        className="community__faqs-container"
        data-motion-group
        itemOpen="community__faq-item--expanded"
        panelOpen="community__faq-body-wrap--open"
      >
        <div className="community__faqs-column">
          <Faq question="What is Pawfront Community?">
            Pawfront Community is where pet lovers find, book and host pet events across Switzerland. You'll find it in both the Pawfront
            app and the Pawfront Provider app, so pet parents and pet professionals meet at the same events.
          </Faq>
          <Faq question="Is Pawfront Community free to use?">
            Yes. Browsing and booking events is free. If an event is paid, you pay the ticket price set by the host directly at the event,
            and nothing more. Hosts pay a 5% commission on the ticket money they receive, currently waived in full.
          </Faq>
          <Faq question="How do I book an event?">
            Open the event and book. There is no approval step, so your place is confirmed straight away.
          </Faq>
          <Faq question="Can I book tickets for friends or family?">No. Each person books their own ticket, for themselves.</Faq>
          <Faq question="How do I pay?">
            Directly to the host at the event, using the payment method the host mentions, usually cash or TWINT. Pawfront does not take
            your payment for cash transactions.
          </Faq>
        </div>
        <div className="community__faqs-column">
          <Faq question="Are there free events?">Yes. Some hosts run their events at no charge.</Faq>
          <Faq question="Can I bring my pet?">
            It depends on the event. Hosts explain this in the event description, so check there before you book.
          </Faq>
          <Faq question="Is there a deadline for cancelling?">
            Each host chooses a 24-hour or 48-hour cancellation period, shown to you before you book. Cancel before that period and nothing
            is recorded.
          </Faq>
          <Faq question="How do I know if a host is reliable?">
            A host’s profile shows how many events they have run and how many they have cancelled over the last 12 months. It is a factual
            record rather than a rating. Ratings and reviews for events are planned for a future release.
          </Faq>
          <Faq question="Who can host an event?">Any Pawfront user, from either app.</Faq>
          <Faq question="Does Pawfront approve my event first?">
            No, it goes live straight away. Pawfront carries out random checks on published events and may remove any event that breaches
            our policies.
          </Faq>
        </div>
      </Accordion>
    </section>
  );
}
