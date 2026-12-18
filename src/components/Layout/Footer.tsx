import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  images: { logo: Pic; instagramIcon: Pic; linkedinIcon: Pic; facebookIcon: Pic; xIcon: Pic };
}

/**
 * Site footer. Persisted across navigation (it sat outside the routed view
 * before). [data-motion-phone] keeps its entrance phone-only: above 768px
 * motion.css cancels the hidden state outright.
 */
export default function Footer({ images }: Props) {
  const { logo, instagramIcon, linkedinIcon, facebookIcon, xIcon } = images;
  return (
    <footer className="footer" data-motion-phone="" data-footer="">
      <div className="footer-container">
        <div className="footer-content" data-motion-group="">
          {/* Left: logo, tagline and social links */}
          <div className="footer-left" data-motion="up">
            <div className="logo-tagline">
              <a href="/" className="footer-logo" aria-label="Pawfront home" data-footer-logo="">
                <Img src={logo} alt="Pawfront Logo" />
              </a>
              {/* The "made with love" line always starts on its own line. */}
              <p className="tagline">
                Your one-stop pet services platform.
                <br />
                Made with love in Switzerland by LitterSoft GmbH.
              </p>
            </div>

            <div className="social-icons">
              <a
                href="https://www.instagram.com/pawfront_app/?hl=en"
                className="social-link"
                title="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Img src={instagramIcon} alt="Instagram" />
              </a>
              <a
                href="https://www.linkedin.com/showcase/pawfront-app/"
                className="social-link"
                title="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Img src={linkedinIcon} alt="LinkedIn" />
              </a>
              <a
                href="https://www.facebook.com/people/Pawfront-App/61592340901780/"
                className="social-link"
                title="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Img src={facebookIcon} alt="Facebook" />
              </a>
              <a href="https://x.com/Pawfront_App" className="social-link" title="X" target="_blank" rel="noopener noreferrer">
                <Img src={xIcon} alt="X" />
              </a>
            </div>
          </div>

          {/* Right: link columns */}
          <div className="footer-links">
            <div className="footer-column" data-motion="up">
              <h3 className="footer-heading">Products</h3>
              <ul className="footer-list">
                <li>
                  <a href="/pet-parents">For Pet Parents</a>
                </li>
                <li>
                  <a href="/service-provider">For Providers</a>
                </li>
                <li>
                  <a href="/community">Pawfront Community</a>
                </li>
              </ul>
            </div>

            <div className="footer-column" data-motion="up">
              <h3 className="footer-heading">Company</h3>
              <ul className="footer-list">
                <li>
                  <a href="/about-us">About Us</a>
                </li>
                <li>
                  <a href="/legal">Legal</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-copyright" data-motion="fade">
          <p>© 2026 LitterSoft GmbH, Zurich, Switzerland. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
