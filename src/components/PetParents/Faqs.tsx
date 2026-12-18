import Accordion from '../Shared/Accordion';
import FaqItem from '../Shared/FaqItem';

/** Pet Parents FAQs: six on the left, the rest on the right. */
export default function Faqs() {
  const p = 'pp-faqs__';
  return (
    <section className="pp-faqs" data-pp-faqs="">
      <h2 className="pp-section-title pp-faqs__title">FAQs</h2>
      <Accordion className="pp-faqs__grid" itemOpen="pp-faqs__item--open" panelOpen="pp-faqs__answer-wrap--open">
        <div className="pp-faqs__col">
          <FaqItem prefix={p} index={0} question="What is Pawfront?">
            Pawfront is a Swiss app that connects pet parents with pet service providers. You can find a sitter, groomer, trainer or vet
            near you, send a booking request, agree a time and keep a record of every booking in one place. Pawfront is operated by
            LitterSoft GmbH in Zurich.
          </FaqItem>
          <FaqItem prefix={p} index={1} question="Is Pawfront free for pet parents?">
            Yes. Pawfront charges pet parents nothing. There is no booking fee, service fee or platform fee, and the price you see before
            you confirm is the whole price you pay your provider.
          </FaqItem>
          <FaqItem prefix={p} index={2} question="Does Pawfront provide the service?">
            The provider does. Your agreement is directly with them, and Pawfront is not a part of it. Pawfront gives you the tools to find
            them, book them, chat with them and keep a record, and it does not deliver the service itself.
          </FaqItem>
          <FaqItem prefix={p} index={3} question="What services can I find on Pawfront?">
            Pet sitting as day care or a night stay, pet grooming, private pet training lessons and general veterinary consultations. You
            can also arrange to buy or adopt a pet (coming soon), and attend pet events.
          </FaqItem>
          <FaqItem prefix={p} index={4} question="Does Pawfront check providers before they join?">
            Vets must upload their documents before they can list, and Pawfront checks each vet's entry in the Swiss federal register of
            medical professions. Other providers can choose to upload documents and earn the Documents Added badge. Before the Documents
            Added badge appears, Pawfront checks that the name on the document matches the person's name or business name on the profile,
            and that the document hasn't expired, if it shows an expiry date. Pawfront does not check anything else and does not guarantee
            the authenticity of the document. A badge is not a guarantee of quality.
          </FaqItem>
          <FaqItem prefix={p} index={5} question="Can I talk to or meet a provider before I book?">
            Yes. You can chat with a provider in the app before you send any request, to ask about your pet's needs, their experience and
            their availability. You can also use the chat to arrange a meeting. A meeting arranged this way isn't a booking, so nothing is
            recorded and nothing is owed.
          </FaqItem>
        </div>

        <div className="pp-faqs__col">
          <FaqItem prefix={p} index={0} question="How do I leave a review?">
            After your provider confirms the payment, the app invites you to rate them and write a review. Your review is public.
          </FaqItem>
          <FaqItem prefix={p} index={1} question="How do I book a service?">
            Choose the service, the date and time and the pet, check the price and the cancellation policy, and send the request. The
            provider accepts or declines within 24 hours, and your booking is confirmed the moment they accept.
          </FaqItem>
          <FaqItem prefix={p} index={2} question="How do I pay for a service?">
            You pay your provider directly, by cash, TWINT or any method they accept. Your money never passes through Pawfront. Once your
            provider confirms the payment in the app, your invoice appears in Pawfront straight away.
          </FaqItem>
          <FaqItem prefix={p} index={3} question="Can I cancel or change a booking?">
            Yes. You can cancel at any time before the start. Cancelling before your provider's notice period (24 or 48 hours) is free and
            nothing is recorded; cancelling inside it counts against your reliability score. You can also ask to move the date or time, and
            the change applies once your provider agrees.
          </FaqItem>
          <FaqItem prefix={p} index={4} question="Can I adopt, buy or rehome a pet on Pawfront?">
            Coming soon. In an upcoming release you'll be able to find pets from shelters, pet shops and breeders, and list your own pet for
            sale or rehoming. Shelters, pet shops and sellers upload their documents first, and you'll be able to meet the pet before you
            commit.
          </FaqItem>
        </div>
      </Accordion>
    </section>
  );
}
