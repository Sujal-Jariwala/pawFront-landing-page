import Button from './Button';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  images: { pawfrontMark: Pic };
}

/**
 * REGISTER YOUR INTEREST — the three-screen sign-up flow.
 *
 * One instance for the whole site; every button carrying
 * `data-register-interest` opens it (see ui/RegisterButton.astro). The dialog
 * is appended to <body>, outside #root, ON PURPOSE: the >1440 page zoom
 * would otherwise scale this panel and its type with the page.
 *
 * Everything ships as <template>s and is stamped in by
 * the script below, exactly as the screens were
 * mounted and unmounted before — so the enter/leave animations in
 * RegisterInterest.css run on real insertions.
 */
export default function RegisterInterest({ images }: Props) {
  const { pawfrontMark: mark } = images;

  const errorIcon = `<svg viewBox="0 0 16 16" aria-hidden="true" class="ri__error-icon"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.6"></circle><path d="M8 4.6v4.2M8 11.2v.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>`;
  const goIcon = `<svg viewBox="0 0 20 20"><path d="m7.5 4.5 5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
  const tickIcon = `<svg viewBox="0 0 14 14"><path d="m3 7.4 2.6 2.6L11 4.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
  return (
    <div hidden data-ri-host="">
      {/* Error line, cloned under any field that fails validation */}
      <template data-ri-error="">
        <p className="ri__error" dangerouslySetInnerHTML={{ __html: errorIcon }} />
      </template>

      {/* Header variants: the back button on the form, the mark elsewhere */}
      <template data-ri-back="">
        <button type="button" className="ri__back" aria-label="Back to choosing your role">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path
              d="M12.5 4.5 7 10l5.5 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
          <span>Back</span>
        </button>
      </template>
      <template data-ri-mark="">
        <span className="ri__mark" aria-hidden="true">
          <img src={mark.src} alt="" />
        </span>
      </template>

      {/* The dialog shell */}
      <template data-ri-shell="">
        <div className="ri">
          <div className="ri__scrim" role="presentation" data-ri-close=""></div>
          <div className="ri__panel" role="dialog" aria-modal="true" aria-labelledby="ri-title" tabIndex={-1}>
            <span className="ri__grip" aria-hidden="true"></span>
            <span className="ri__deco" aria-hidden="true">
              <svg viewBox="0 0 240 240" fill="none">
                <circle cx="120" cy="120" r="112" stroke="#FFE550" strokeWidth="2" strokeDasharray="14 16"></circle>
                <circle cx="120" cy="120" r="84" stroke="#FFE550" strokeWidth="2" strokeDasharray="10 14" opacity="0.7"></circle>
              </svg>
            </span>
            <div className="ri__head">
              <span data-ri-head-slot=""></span>
              <ol className="ri__steps" aria-hidden="true">
                <li className="ri__step"></li>
                <li className="ri__step"></li>
                <li className="ri__step"></li>
              </ol>
              <button type="button" className="ri__close" aria-label="Close" data-ri-close="">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="m5.5 5.5 9 9m0-9-9 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </template>

      {/* Screen 1 — choose your role */}
      <template data-ri-screen="role">
        <div className="ri__flow">
          <div className="ri__body">
            <div className="ri__intro">
              <h2 className="ri__title" id="ri-title">
                Tell us who you are
              </h2>
              <p className="ri__sub">We’ll ask a few questions based on your answer. It takes under a minute.</p>
            </div>

            <div className="ri__roles">
              <button type="button" className="ri__role" style={css('--ri-i: 0')} data-ri-role="parent">
                <span className="ri__role-icon" aria-hidden="true">
                  {/* Figma "pawprints" — node 3256:311 */}
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <g fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 6C12.1046 6 13 5.10457 13 4C13 2.89543 12.1046 2 11 2C9.89543 2 9 2.89543 9 4C9 5.10457 9.89543 6 11 6Z"></path>
                      <path d="M18 10C19.1046 10 20 9.10457 20 8C20 6.89543 19.1046 6 18 6C16.8954 6 16 6.89543 16 8C16 9.10457 16.8954 10 18 10Z"></path>
                      <path d="M20 18C21.1046 18 22 17.1046 22 16C22 14.8954 21.1046 14 20 14C18.8954 14 18 14.8954 18 16C18 17.1046 18.8954 18 20 18Z"></path>
                      <path d="M8.99999 10C9.6566 10 10.3068 10.1293 10.9134 10.3806C11.52 10.6319 12.0712 11.0002 12.5355 11.4645C12.9998 11.9288 13.3681 12.48 13.6194 13.0866C13.8707 13.6932 14 14.3434 14 15V18.5C13.9997 19.3365 13.6999 20.1452 13.1548 20.7796C12.6097 21.4141 11.8554 21.8324 11.0286 21.9587C10.2017 22.085 9.35695 21.9111 8.64729 21.4683C7.93763 21.0255 7.41001 20.3432 7.15999 19.545C6.73333 18.1683 5.83333 17.2667 4.45999 16.84C3.66218 16.5901 2.98016 16.0629 2.53735 15.3538C2.09455 14.6446 1.92021 13.8004 2.04588 12.9739C2.17155 12.1473 2.58893 11.3931 3.2225 10.8476C3.85607 10.3021 4.66396 10.0015 5.49999 10H8.99999Z"></path>
                    </g>
                  </svg>
                </span>
                <span className="ri__role-copy">
                  <span className="ri__role-title">Pet parent</span>
                  <span className="ri__role-desc">I have a pet and I book pet services</span>
                </span>
                <span className="ri__role-go" aria-hidden="true" dangerouslySetInnerHTML={{ __html: goIcon }} />
              </button>

              <button type="button" className="ri__role" style={css('--ri-i: 1')} data-ri-role="provider">
                <span className="ri__role-icon" aria-hidden="true">
                  {/* Figma "briefcase-06" — node 3256:321 */}
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <g fill="currentColor">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M2.94942 14.0013C3.50099 13.9732 3.97089 14.3976 3.99897 14.9492C4.07445 16.4315 4.14896 17.4635 4.32178 18.2399C4.48695 18.9819 4.72226 19.394 5.06355 19.698C5.44105 20.0343 5.96857 20.2557 6.94292 20.3756C7.9396 20.4983 9.25286 20.5 11.1264 20.5H12.8741C14.7477 20.5 16.0609 20.4983 17.0576 20.3756C18.032 20.2557 18.5595 20.0343 18.937 19.698C19.2783 19.394 19.5136 18.9819 19.6788 18.2399C19.8516 17.4635 19.9261 16.4315 20.0016 14.9492C20.0296 14.3976 20.4995 13.9732 21.0511 14.0013C21.6027 14.0294 22.0271 14.4993 21.999 15.0509C21.9251 16.501 21.8468 17.7049 21.631 18.6744C21.4075 19.6783 21.0184 20.5223 20.2673 21.1914C19.4602 21.9104 18.4715 22.2167 17.3019 22.3606C16.1687 22.5001 14.7321 22.5001 12.9413 22.5H11.0592C9.26847 22.5001 7.83179 22.5001 6.69865 22.3606C5.52904 22.2167 4.54034 21.9104 3.73321 21.1914C2.9821 20.5223 2.59301 19.6783 2.36956 18.6744C2.15375 17.7049 2.0754 16.501 2.00156 15.0509C1.97348 14.4993 2.39785 14.0294 2.94942 14.0013Z"
                      ></path>
                      <path d="M1.98194 7.40879C2.33904 6.32293 3.19914 5.25 4.64816 5.25H19.3522C20.8012 5.25 21.6613 6.32292 22.0184 7.40879C22.3726 8.486 22.3323 9.81185 21.8168 10.7921C20.2143 13.8395 16.9562 15.2869 13.7141 15.6539C13.5426 15.6733 13.3913 15.7763 13.3142 15.9306L12.9472 16.6646C12.7678 17.0234 12.4011 17.25 12 17.25C11.5988 17.25 11.2321 17.0234 11.0528 16.6646L10.6857 15.9305C10.6086 15.7762 10.4573 15.6732 10.2858 15.6538C7.0439 15.2868 3.78598 13.8393 2.18353 10.7921C1.66803 9.81185 1.62769 8.486 1.98194 7.40879Z"></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M11.8252 1.5C11.9423 1.50001 12.06 1.50001 12.1765 1.5C12.8218 1.49995 13.4008 1.49989 13.8807 1.56382C14.4114 1.63451 14.9183 1.79327 15.3723 2.17507C15.8132 2.54582 16.0764 3.02008 16.2809 3.53295C16.4753 4.02046 16.6521 4.63914 16.8604 5.36828L16.9624 5.72529L15.0393 6.27473L14.951 5.96567C14.7253 5.17561 14.5755 4.6557 14.4232 4.27373C14.2767 3.90647 14.168 3.7755 14.0851 3.70581C14.0154 3.64718 13.9125 3.58572 13.6166 3.54631C13.2844 3.50205 12.8403 3.50001 12.1178 3.50001H11.8839C11.1614 3.50001 10.7173 3.50205 10.3851 3.54631C10.0891 3.58572 9.98625 3.64718 9.91652 3.70581C9.83364 3.7755 9.72494 3.90647 9.5785 4.27373C9.42619 4.6557 9.27639 5.17561 9.05066 5.96567L8.96235 6.27473L7.03931 5.72529C7.07331 5.60629 7.10731 5.48729 7.1413 5.3683C7.3496 4.63915 7.52635 4.02046 7.72074 3.53295C7.92525 3.02008 8.18844 2.54582 8.62934 2.17507C9.08338 1.79327 9.59024 1.63451 10.121 1.56382C10.6009 1.49989 11.1798 1.49995 11.8252 1.5Z"
                      ></path>
                    </g>
                  </svg>
                </span>
                <span className="ri__role-copy">
                  <span className="ri__role-title">Service provider</span>
                  <span className="ri__role-desc">I offer pet services: Sitter, Groomer, Vet, Trainer, Breeder, Shelter or Pet Shop</span>
                </span>
                <span className="ri__role-go" aria-hidden="true" dangerouslySetInnerHTML={{ __html: goIcon }} />
              </button>

              <button type="button" className="ri__role" style={css('--ri-i: 2')} data-ri-role="both">
                <span className="ri__role-icon" aria-hidden="true">
                  {/* Figma "favourite" — node 3256:804 */}
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4.1449 3.35515C7.12587 1.52662 9.8001 2.25537 11.4156 3.46861C11.6814 3.6682 11.8638 3.8048 11.9996 3.89704C12.1354 3.8048 12.3178 3.6682 12.5836 3.46861C14.1991 2.25537 16.8734 1.52662 19.8543 3.35515C21.9156 4.61952 23.0754 7.2606 22.6684 10.2951C22.2595 13.3443 20.2859 16.7929 16.1063 19.8865C14.6549 20.9614 13.5897 21.7503 11.9996 21.7503C10.4095 21.7503 9.34433 20.9614 7.89294 19.8865C3.71334 16.7929 1.73976 13.3443 1.33081 10.2951C0.923824 7.2606 2.08365 4.61952 4.1449 3.35515Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </span>
                <span className="ri__role-copy">
                  <span className="ri__role-title">Both</span>
                  <span className="ri__role-desc">I have a pet and I offer services.</span>
                </span>
                <span className="ri__role-go" aria-hidden="true" dangerouslySetInnerHTML={{ __html: goIcon }} />
              </button>

              <button type="button" className="ri__role" style={css('--ri-i: 3')} data-ri-role="aspiring">
                <span className="ri__role-icon" aria-hidden="true">
                  {/* A house with a heart in it — a home waiting for a pet */}
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 10.2 12 3.5l8.5 6.7V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19v-8.8Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M12 17.2s-3.6-2.1-3.6-4.6a1.9 1.9 0 0 1 3.6-.9 1.9 1.9 0 0 1 3.6.9c0 2.5-3.6 4.6-3.6 4.6Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </span>
                <span className="ri__role-copy">
                  <span className="ri__role-title">I want to be a pet parent</span>
                  <span className="ri__role-desc">I want to adopt or buy a pet</span>
                </span>
                <span className="ri__role-go" aria-hidden="true" dangerouslySetInnerHTML={{ __html: goIcon }} />
              </button>
            </div>
          </div>
        </div>
      </template>

      {/* Screen 2 — the form. Provider-only groups carry data-ri-provider. */}
      <template data-ri-screen="form">
        <form className="ri__flow" noValidate>
          <div className="ri__body">
            <div className="ri__intro">
              <h2 className="ri__title" id="ri-title">
                Good to meet you
              </h2>
            </div>

            <div className="ri__fields">
              <div className="ri__field" data-ri-field="name">
                <label className="ri__label" htmlFor="ri-name">
                  Your name
                </label>
                <input id="ri-name" className="ri__input" type="text" name="name" autoComplete="name" placeholder="Jamie Rossi" />
              </div>

              <div className="ri__field" data-ri-field="email">
                <label className="ri__label" htmlFor="ri-email">
                  Email
                </label>
                <input
                  id="ri-email"
                  className="ri__input"
                  type="email"
                  name="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="jamie@example.com"
                />
              </div>

              {/* Optional for every role, providers included. */}
              <div className="ri__field" data-ri-field="phone">
                <label className="ri__label" htmlFor="ri-phone">
                  Phone<span className="ri__optional">optional</span>
                </label>
                <input
                  id="ri-phone"
                  className="ri__input"
                  type="tel"
                  name="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+41 79 123 45 67"
                />
              </div>

              <div className="ri__group" role="group" aria-labelledby="ri-services" data-ri-provider="" data-ri-group="services">
                <span className="ri__label" id="ri-services">
                  What do you do?<span className="ri__optional">choose any</span>
                </span>
                <div className="ri__chips">
                  <button type="button" className="ri__chip" aria-pressed="false" data-ri-service="Pet Sitter">
                    <span className="ri__chip-tick" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tickIcon }} />
                    Pet Sitter
                  </button>
                  <button type="button" className="ri__chip" aria-pressed="false" data-ri-service="Vet">
                    <span className="ri__chip-tick" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tickIcon }} />
                    Vet
                  </button>
                  <button type="button" className="ri__chip" aria-pressed="false" data-ri-service="Pet Trainer">
                    <span className="ri__chip-tick" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tickIcon }} />
                    Pet Trainer
                  </button>
                  <button type="button" className="ri__chip" aria-pressed="false" data-ri-service="Pet Groomer">
                    <span className="ri__chip-tick" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tickIcon }} />
                    Pet Groomer
                  </button>
                  <button type="button" className="ri__chip" aria-pressed="false" data-ri-service="Pet Breeder">
                    <span className="ri__chip-tick" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tickIcon }} />
                    Pet Breeder
                  </button>
                  <button type="button" className="ri__chip" aria-pressed="false" data-ri-service="Pet Shop">
                    <span className="ri__chip-tick" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tickIcon }} />
                    Pet Shop
                  </button>
                  <button type="button" className="ri__chip" aria-pressed="false" data-ri-service="Pet Shelter">
                    <span className="ri__chip-tick" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tickIcon }} />
                    Pet Shelter
                  </button>
                </div>
              </div>

              <div className="ri__group" role="group" aria-labelledby="ri-work" data-ri-provider="" data-ri-group="work">
                <span className="ri__label" id="ri-work">
                  How do you work?
                </span>
                <div className="ri__picks">
                  <button type="button" className="ri__pick" aria-pressed="false" data-ri-work="I work as a freelancer">
                    <span className="ri__radio" aria-hidden="true"></span>Freelancer
                  </button>
                  <button type="button" className="ri__pick" aria-pressed="false" data-ri-work="I run a registered business">
                    <span className="ri__radio" aria-hidden="true"></span>Registered business
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="ri__foot">
            <Button type="submit" className="ri__submit">
              Register my interest
            </Button>
          </div>
        </form>
      </template>

      {/* Screen 3 — confirmation */}
      <template data-ri-screen="done">
        <div className="ri__flow">
          <div className="ri__body">
            <div className="ri__done">
              <span className="ri__seal" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path
                    d="m7 16.8 6 6L25 9.6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </span>
              <h2 className="ri__title ri__title--done" id="ri-title">
                You’re on the list
              </h2>
              <p className="ri__sub" data-ri-confirmation=""></p>
            </div>

            <div className="ri__share">
              <h3 className="ri__share-title">A little act of kindness goes a long way. Help a friend grow their business.</h3>
              <p className="ri__share-body">
                If your friend works with animals, share your link. The Pawfront Provider app brings them new clients and integrates their
                bookings, scheduling, earnings, analytics and messaging into one app.
              </p>

              <Button className="ri__share-cta" data-ri-get-link>
                Get my link
              </Button>

              <p className="ri__share-note" aria-live="polite" data-ri-share-note=""></p>
            </div>
          </div>

          <div className="ri__foot ri__foot--done">
            <button type="button" className="ri__done-btn btn btn--hover" data-ri-close="">
              Done
            </button>
          </div>
        </div>
      </template>

      {/* Share link row, swapped in for the "Get my link" button */}
      <template data-ri-link="">
        <div className="ri__link">
          <input className="ri__link-text" readOnly aria-label="Your share link" />
          <button type="button" className="ri__link-copy" aria-label="Copy your share link">
            Copy
          </button>
        </div>
      </template>
    </div>
  );
}
