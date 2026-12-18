import Img from '../Shared/Img';
import PrivacyPolicy from './PrivacyPolicy';
import TermsOfService from './TermsOfService';
import CookiePolicy from './CookiePolicy';
import type { Pic } from '../../lib/optimize-image';
import { cx } from '../../lib/jsx';

interface Props {
  images: { clockIcon: Pic };
}

/**
 * The Legal page body: three pre-rendered policies behind tabs, smooth
 * in-page contents links, a "To top" pill, and deep links — /legal#terms-annex-2
 * or #cookie-policy-3 open on that policy's tab and land on that part.
 */
export default function Policies({ images }: Props) {
  const { clockIcon } = images;
  /* The dates are facts, not copy: kept here and formatted once at build. */
  const formatDate = (iso: string) => new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));

  const tabs = [
    { id: 'privacy', label: 'Privacy Policy', updated: formatDate('2026-10-23') },
    { id: 'terms', label: 'Terms of Usage', updated: formatDate('2026-10-21') },
    { id: 'cookie', label: 'Cookies Policy', updated: formatDate('2026-10-23') },
  ];
  return (
    <div className="legal-container" data-legal-policies="">
      <h1 className="legal-heading">Legal</h1>

      <div className="tabs-container">
        <div className="tabs-wrapper">
          {tabs.map((tab, index) => (
            <button key={index} className={cx(['tab-button', { active: index === 0 }])} data-legal-tab={tab.id}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="update-status-chip">
        <Img src={clockIcon} alt="Clock" className="clock-icon" />
        <span className="update-text" data-legal-updated="">
          Last Updated on {tabs[0].updated}
        </span>
      </div>

      <div className="policy-content">
        <div className="legal-panel" data-legal-panel="privacy" data-updated={tabs[0].updated}>
          <PrivacyPolicy />
        </div>
        <div className="legal-panel" data-legal-panel="terms" data-updated={tabs[1].updated} hidden>
          <TermsOfService />
        </div>
        <div className="legal-panel" data-legal-panel="cookie" data-updated={tabs[2].updated} hidden>
          <CookiePolicy />
        </div>

        {/* A "To top" pill appears once the reader is well into a policy. */}
        <button type="button" className="legal-to-top" tabIndex={-1} aria-hidden="true" data-legal-to-top="">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7"></path>
          </svg>
          To top
        </button>
      </div>
    </div>
  );
}
