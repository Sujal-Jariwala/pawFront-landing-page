import { cx } from '../../lib/jsx';

/**
 * Pricing — what Pawfront charges, how it is charged, and a worked example
 * that walks the same four lines. Static: the drawn frame as is.
 */
export default function Pricing() {
  const steps = [
    'A pet parent makes a marketplace booking and pays you directly in cash.',
    'You confirm their payment in the app.',
    'Pawfront sends you its 5% commission invoice.',
    'During launch, every Pawfront invoice comes to CHF 0.',
  ];
  return (
    <section className="sp__pricing">
      <div className="sp__pricing-inner">
        <div className="sp__pricing-head">
          <p className="sp__pricing-eyebrow">Pricing</p>
          <h2 className="sp__pricing-title">Free to join. Free to list.</h2>
          <p className="sp__pricing-sub">What Pawfront charges you</p>
        </div>

        <div className="sp__pricing-charges">
          <div className="sp__charge">
            <p className="sp__charge-rate">
              <span className="sp__charge-pct">5%</span>
              <span className="sp__charge-unit">commission</span>
            </p>
            <p className="sp__charge-title">on Marketplace jobs</p>
            <p className="sp__charge-desc">Bookings received through Pawfront Provider App</p>
            <div className="sp__pricing-stamp" aria-hidden="true">
              <span className="sp__pricing-stamp-label">During launch</span>
              <span className="sp__pricing-stamp-amount">0%</span>
            </div>
          </div>
          <div className="sp__charge">
            <p className="sp__charge-rate">
              <span className="sp__charge-pct">0%</span>
              <span className="sp__charge-unit">commission</span>
            </p>
            <p className="sp__charge-title">on Private jobs</p>
            <p className="sp__charge-desc">Bookings you add yourself in Pawfront Provider App</p>
          </div>
        </div>

        <div className="sp__pricing-how">
          <div className="sp__pricing-copy">
            <h3 className="sp__pricing-how-title">How it’s charged</h3>
            <ol className="sp__pricing-steps">
              {steps.map((step, index) => (
                <li key={index} className="sp__pricing-step">
                  <span className={cx(['sp__pricing-num', { 'sp__pricing-num--yellow': index === 3 }])}>{index + 1}</span>
                  <span className="sp__pricing-step-text">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="sp__example" role="group" aria-label="Example marketplace booking and what Pawfront charges for it">
            <p className="sp__example-title">Example booking</p>

            <div className="sp__example-row">
              <span className="sp__pricing-num sp__pricing-num--sm">1</span>
              <div className="sp__example-label">
                <p className="sp__example-item">Day care · 2h</p>
                <p className="sp__example-note">New marketplace booking</p>
              </div>
              <p className="sp__example-amount">CHF 100.00</p>
            </div>

            <div className="sp__example-row">
              <span className="sp__pricing-num sp__pricing-num--sm">2</span>
              <div className="sp__example-label">
                <p className="sp__example-item">Payment received</p>
                <p className="sp__example-note">Paid to you directly</p>
              </div>
              <span className="sp__example-pill">Received</span>
            </div>

            <div className="sp__example-row">
              <span className="sp__pricing-num sp__pricing-num--sm">3</span>
              <div className="sp__example-label">
                <p className="sp__example-item">Pawfront commission · 5%</p>
                <p className="sp__example-note">On CHF 100.00</p>
              </div>
              <p className="sp__example-amount sp__example-amount--struck">
                <s>CHF 5.00</s>
              </p>
            </div>

            <div className="sp__example-row sp__example-row--total">
              <span className="sp__pricing-num sp__pricing-num--sm sp__pricing-num--yellow">4</span>
              <div className="sp__example-label">
                <p className="sp__example-item sp__example-item--strong">You pay Pawfront</p>
              </div>
              <p className="sp__example-total">CHF 0.00</p>
            </div>
          </div>
        </div>

        <p className="sp__pricing-foot">We haven’t earned your commission yet. Let Pawfront earn your trust first.</p>
      </div>
    </section>
  );
}
