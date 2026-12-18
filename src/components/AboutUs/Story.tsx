import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { logo: Pic };
}

/**
 * "Why we exist" — a quote hero, then three pinned chapters whose elements
 * animate in sync with scroll progress (the script below):
 * the pet parent's routine, the provider's side, and the resolution.
 */
export default function Story({ images }: Props) {
  const { logo } = images;
  return (
    <div className="about-story" data-about-story="">
      <div className="story-hero">
        <div className="quote" aria-hidden="true">
          &ldquo;
        </div>
        <p className="eyebrow">Why we exist</p>
        <h2>Finding a good groomer shouldn’t take five apps, three group chats and a leap of faith.</h2>
        <div className="scroll-cue">
          Scroll
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 4v16m0 0l-6-6m6 6l6-6"></path>
          </svg>
        </div>
      </div>

      <section className="chapter" id="ch-routine">
        <div className="stage">
          <h2 className="ch-title fx" id="routine-title">
            Every pet parent knows the routine.
          </h2>

          <div className="card fx" id="c1">
            <div className="bar">
              <span className="dots">
                <span></span>
                <span></span>
                <span></span>
              </span>
              happypaws-vetclinic.com
            </div>
            <p className="msg">The vet is on one website.</p>
          </div>

          <div className="card fx" id="c2">
            <div className="bar">Neighbourhood Pet People · Group</div>
            <div className="bubble">Can anyone recommend a sitter??</div>
            <p className="msg">The sitter came from a Facebook group.</p>
          </div>

          <div className="card fx" id="c3">
            <div className="bar">Messages · Jo</div>
            <div className="bubble">my mate knows a trainer, forwarding his number</div>
            <p className="msg">The trainer was a friend-of-a-friend.</p>
          </div>

          <div className="card call fx" id="c4">
            <div className="bar">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"></path>
              </svg>
              Missed call (3) · voicemail full
            </div>
            <p className="msg">The groomer only takes bookings by phone.</p>
          </div>

          <p className="beat fx" id="beat1">
            The pet world is full of wonderful people —
          </p>
          <p className="beat fx" id="beat2">
            scattered across a <em>fragmented mess</em> of platforms.
          </p>
        </div>
      </section>

      <section className="chapter" id="ch-provider">
        <div className="stage dark-stage">
          <p className="eyebrow flip-label fx" id="flip-label">
            Meanwhile, on the other side of the counter
          </p>
          <h2 className="ch-title fx" id="provider-title">
            Providers have it just as hard.
          </h2>
          <p className="flip-sub fx" id="provider-sub">
            A freelance dog walker and a full vet clinic face the same problem from the other side:
          </p>
          <ul className="pain-list">
            <li className="fx" id="p1">
              <span className="x" aria-hidden="true">
                &#10005;
              </span>
              Finding customers
            </li>
            <li className="fx" id="p2">
              <span className="x" aria-hidden="true">
                &#10005;
              </span>
              Managing bookings
            </li>
            <li className="fx" id="p3">
              <span className="x" aria-hidden="true">
                &#10005;
              </span>
              Chasing payments
            </li>
            <li className="fx" id="p4">
              <span className="x" aria-hidden="true">
                &#10005;
              </span>
              Keeping paperwork straight
            </li>
          </ul>
          <p className="tools-line fx" id="tools-line">
            …usually with tools built for <em>some other industry.</em>
          </p>
        </div>
      </section>

      <section className="chapter" id="ch-resolve">
        <div className="stage">
          <h2 className="ch-title fx" id="resolve-title">
            Pawfront exists to close that gap.
          </h2>

          <span className="chip fx" data-chip="0">
            Vet · website
          </span>
          <span className="chip fx" data-chip="1">
            Sitter · Facebook
          </span>
          <span className="chip fx" data-chip="2">
            Trainer · word of mouth
          </span>
          <span className="chip fx" data-chip="3">
            Groomer · phone only
          </span>
          <span className="chip fx" data-chip="4">
            Finding customers
          </span>
          <span className="chip fx" data-chip="5">
            Managing bookings
          </span>
          <span className="chip fx" data-chip="6">
            Chasing payments
          </span>
          <span className="chip fx" data-chip="7">
            Paperwork
          </span>

          <div className="app-card fx" id="app-card">
            <div className="brand-row">
              <Img src={logo} alt="Pawfront" className="app-card-logo" />
            </div>
            <div className="search">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
              Groomers near you…
            </div>
            <div className="tags">
              <span>Vets</span>
              <span>Sitters</span>
              <span>Trainers</span>
              <span>Groomers</span>
              <span>Shelters</span>
            </div>
            <div className="promise">
              <div>
                <span className="tick" aria-hidden="true">
                  &#10003;
                </span>
                Every essential service, one place
              </div>
              <div>
                <span className="tick" aria-hidden="true">
                  &#10003;
                </span>
                Book and pay without the phone tag
              </div>
              <div>
                <span className="tick" aria-hidden="true">
                  &#10003;
                </span>
                Real tools for providers of every size
              </div>
            </div>
          </div>

          <p className="resolve-para fx" id="resolve-para">
            One reliable, cost-effective marketplace where pet parents find every essential service, and where providers of every size —
            from solo freelancers to professional teams — get the reach and the tools to grow.
          </p>
        </div>
      </section>
    </div>
  );
}
