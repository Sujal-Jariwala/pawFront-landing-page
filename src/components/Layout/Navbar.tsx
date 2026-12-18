import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { cx, css } from '../../lib/jsx';

interface Props {
  images: { pawfrontMark: Pic };
  /** The current URL's pathname (BaseLayout passes Astro.url.pathname). */
  pathname: string;
}

/**
 * Floating navigation pill (Figma 2841:11867) plus the phone dropdown menu.
 *
 * Plain links: every page is a normal page load. The server marks the
 * current page's item; the script below measures the selected capsule onto
 * it and runs the auto-hide and the phone menu.
 */
export default function Navbar({ images, pathname }: Props) {
  const { pawfrontMark } = images;
  const path = pathname.replace(/\/$/, '') || '/';
  const isHome = path === '/';
  const is = (href: string) => path === href;
  return (
    <nav className="navbar" data-navbar="">
      {/* The transform lives on the rail, not on .navbar: a transformed element
       becomes the containing block for its fixed-position descendants, and
       the overlay and fullscreen menu below would slide away with the bar. */}
      <div className="navbar-rail">
        {/* Outer frosted shell — Figma 2841:11871 */}
        <div className="nav-shell">
          {/* Navigation Pill — Figma 2841:11872 */}
          <div className={cx(['nav-pill', { 'nav-pill--home': isHome }])} data-nav-pill="">
            {/* Selected Tab Capsule — Figma 2841:11873. One element for the whole
             row, measured onto the current page's link on load. */}
            <span
              className="nav-pill__capsule"
              style={css('transform: translate(0px, -50%); width: 0px; height: 53px')}
              aria-hidden="true"
              data-nav-capsule=""
            ></span>

            <a
              href="/"
              className={cx(['nav-pill__brand', { active: isHome }])}
              aria-current={isHome ? 'page' : undefined}
              data-nav-item="/"
            >
              <span className="nav-pill__mark">
                <Img src={pawfrontMark} alt="" aria-hidden="true" />
              </span>
              <span className="nav-pill__wordmark">Pawfront</span>
            </a>

            {/* Dividers stay mounted so the row keeps a stable width while the
             capsule travels; the ones touching the active link collapse. */}
            <div className="nav-pill__links">
              <a
                href="/pet-parents"
                className={cx(['nav-pill__link', { active: is('/pet-parents') }])}
                aria-current={is('/pet-parents') ? 'page' : undefined}
                data-nav-item="/pet-parents"
              >
                For Pet Parents
              </a>
              <span
                className={cx(['nav-pill__divider', { 'is-collapsed': is('/pet-parents') || is('/service-provider') }])}
                aria-hidden="true"
                data-nav-divider="1"
              ></span>
              <a
                href="/service-provider"
                className={cx(['nav-pill__link', { active: is('/service-provider') }])}
                aria-current={is('/service-provider') ? 'page' : undefined}
                data-nav-item="/service-provider"
              >
                For Service Providers
              </a>
              <span
                className={cx(['nav-pill__divider', { 'is-collapsed': is('/service-provider') || is('/community') }])}
                aria-hidden="true"
                data-nav-divider="2"
              ></span>
              <a
                href="/community"
                className={cx(['nav-pill__link', { active: is('/community') }])}
                aria-current={is('/community') ? 'page' : undefined}
                data-nav-item="/community"
              >
                Community
              </a>
            </div>

            {/* Hamburger sits inside the pill on small screens */}
            <button className="hamburger-menu" aria-label="Toggle navigation menu" aria-expanded="false" data-nav-toggle="">
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Menu Overlay */}
      <div className="menu-overlay" data-nav-overlay=""></div>

      {/* Phones: a black box that grows out of the hamburger, rows that slide in
       one after another, and a white pill marking the current page. Home
       leads the list here only — below 768px the pill sheds its link row.
       `display: none` above the phone breakpoint. */}
      <div className="nav-menu-fullscreen" data-nav-menu="">
        <ul className="nav-menu__list">
          <li className="nav-menu__pill" aria-hidden="true" data-nav-menu-pill=""></li>
          <li className="nav-menu__item" data-nav-menu-row="">
            <a href="/" className="nav-link-fullscreen" tabIndex={-1} data-nav-menu-link="/">
              Home
            </a>
          </li>
          <li className="nav-menu__item" data-nav-menu-row="">
            <a href="/pet-parents" className="nav-link-fullscreen" tabIndex={-1} data-nav-menu-link="/pet-parents">
              For Pet Parents
            </a>
          </li>
          <li className="nav-menu__item" data-nav-menu-row="">
            <a href="/service-provider" className="nav-link-fullscreen" tabIndex={-1} data-nav-menu-link="/service-provider">
              For Service Providers
            </a>
          </li>
          <li className="nav-menu__item" data-nav-menu-row="">
            <a href="/community" className="nav-link-fullscreen" tabIndex={-1} data-nav-menu-link="/community">
              Community
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
