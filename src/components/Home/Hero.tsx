import Img from '../Shared/Img';
import RegisterButton from '../Shared/RegisterButton';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: {
    heroBgE1: Pic;
    heroBgE2: Pic;
    heroBgE3: Pic;
    heroBgE4: Pic;
    heroBgE5: Pic;
    heroBgE6: Pic;
    heroBgE7: Pic;
    mainHero: Pic;
    heroArrow: Pic;
    tabIcon1: Pic;
    tabIcon2: Pic;
    tabIcon3: Pic;
    tabIcon4: Pic;
    tabIcon5: Pic;
    spark: Pic;
  };
}

/**
 * Home hero, in its two compositions.
 *
 * - Desktop — Figma 2146:23136: heading, subtitle, "Launching Soon" above
 *   the button, with the floating service tabs. All of its motion is CSS.
 * - Phone — Figma 3129:343: the frame is one viewport tall and the section
 *   taller, so the frame pins while the wash (four teal discs growing to fill
 *   the screen, then bleaching to #f9f9fb) scrubs with the scroll. The entry
 *   animations are CSS; the scrubbed wash is the script below.
 */
export default function Hero({ images }: Props) {
  const {
    heroBgE1,
    heroBgE2,
    heroBgE3,
    heroBgE4,
    heroBgE5,
    heroBgE6,
    heroBgE7,
    mainHero,
    heroArrow,
    tabIcon1,
    tabIcon2,
    tabIcon3,
    tabIcon4,
    tabIcon5,
    spark,
  } = images;
  return (
    <>
      <div className="hero-wrapper">
        <section className="hero">
          <div className="hero__bg" aria-hidden="true">
            <div className="hero__bg-e hero__bg-e1">
              <Img src={heroBgE1} alt="" />
            </div>
            <div className="hero__bg-e hero__bg-e2">
              <Img src={heroBgE2} alt="" />
            </div>
            <div className="hero__bg-e hero__bg-e3">
              <Img src={heroBgE3} alt="" />
            </div>
            <div className="hero__bg-e hero__bg-e4">
              <Img src={heroBgE4} alt="" />
            </div>
            <div className="hero__bg-e hero__bg-e5">
              <Img src={heroBgE5} alt="" />
            </div>
            <div className="hero__bg-e hero__bg-e6">
              <Img src={heroBgE6} alt="" />
            </div>
            <div className="hero__bg-e hero__bg-e7">
              <Img src={heroBgE7} alt="" />
            </div>
          </div>

          <div className="hero__content">
            <h1 className="hero__heading">Hey cat people. Hey dog people</h1>
            <p className="hero__subtitle">Finally, an app made for you and everyone who cares for your pet</p>
            <p className="hero__launch">Launching Soon in Switzerland</p>
            <RegisterButton className="hero__cta" source="home-hero" />
          </div>

          <div className="hero__main-image">
            <Img src={mainHero} alt="A fluffy cat and a Dalmatian, both wearing round yellow glasses" className="hero__main-img" />
          </div>

          <div className="hero__arrow" aria-hidden="true">
            <Img src={heroArrow} alt="" />
          </div>

          <div className="hero__tab hero__tab--1" aria-hidden="true">
            <Img src={tabIcon1} alt="" className="hero__tab-icon" />
            <span className="hero__tab-label">
              <span>Vet</span>
            </span>
          </div>
          <div className="hero__tab hero__tab--2" aria-hidden="true">
            <Img src={tabIcon2} alt="" className="hero__tab-icon hero__tab-icon--flip" />
            <span className="hero__tab-label">
              <span>Sitter</span>
            </span>
          </div>
          <div className="hero__tab hero__tab--3" aria-hidden="true">
            <Img src={tabIcon3} alt="" className="hero__tab-icon" />
            <span className="hero__tab-label">
              <span>Trainer</span>
            </span>
          </div>
          <div className="hero__tab hero__tab--4" aria-hidden="true">
            <Img src={tabIcon4} alt="" className="hero__tab-icon" />
            <span className="hero__tab-label">
              <span>Groomer</span>
            </span>
          </div>
          <div className="hero__tab hero__tab--5" aria-hidden="true">
            <Img src={tabIcon5} alt="" className="hero__tab-icon" />
            <span className="hero__tab-label">
              <span>Shelter</span>
            </span>
          </div>
        </section>
      </div>

      <section className="hero-mobile" data-hero-mobile="">
        <div className="hero-mobile__frame">
          {/* Four flat teal ellipses, largest first, drawn as boxes so the wash can
         animate both their scale and their fill. */}
          <div className="hero-mobile__art" aria-hidden="true">
            <div className="hero-mobile__disc hero-mobile__disc--1"></div>
            <div className="hero-mobile__disc hero-mobile__disc--2"></div>
            <div className="hero-mobile__disc hero-mobile__disc--3"></div>
            <div className="hero-mobile__disc hero-mobile__disc--4"></div>

            <div className="hero-mobile__mascot">
              {/* The LCP candidate on a phone: never lazy, fetched first. */}
              <Img className="hero-mobile__mascot-img" src={mainHero} alt="" fetchPriority="high" />
              {/* Pre-rotated in the asset: the entry animation owns this transform. */}
              <span className="hero-mobile__spark">
                <Img src={spark} alt="" />
              </span>
            </div>
          </div>

          <div className="hero-mobile__copy">
            {/* Each block rises out of its own clipped box. Figma 3058:243 puts dog
           people first here. */}
            <h1 className="hero-mobile__heading">
              <span className="hero-mobile__mask">
                <span>Hey dog people</span>
              </span>
              <span className="hero-mobile__mask">
                <span>Hey cat people</span>
              </span>
            </h1>
            <p className="hero-mobile__subtitle">
              <span className="hero-mobile__mask">
                <span>Finally, an app made for you and everyone who cares for your pet</span>
              </span>
            </p>
            <p className="hero-mobile__launch">
              <span className="hero-mobile__mask">
                <span>Launching Soon in Switzerland</span>
              </span>
            </p>
            <RegisterButton className="hero-mobile__cta" source="home-hero-mobile" />
          </div>
        </div>
      </section>
    </>
  );
}
