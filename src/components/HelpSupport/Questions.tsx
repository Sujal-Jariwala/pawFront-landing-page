import Accordion from '../Shared/Accordion';
import HelpChips from './Chips';
import HelpFaqList from './FaqList';
import { cx, css } from '../../lib/jsx';

/**
 * Help & Support questions: tab, category chip and free-text search filters
 * over the pre-rendered question list.
 */
export default function Questions() {
  const tabs = [
    { id: 'parents', label: 'For Pet Parents' },
    { id: 'partner', label: 'For Pawfront Partner Users' },
    { id: 'pro', label: 'For Pawfront Pro Users' },
    { id: 'community', label: 'Community' },
  ];
  return (
    <div className="help-support__content" data-help-questions="">
      <div className="help-support__tabs" data-motion="up" style={css('--rv-delay: 150ms')}>
        {tabs.map((tab, index) => (
          <button key={index} className={cx(['help-support__tab', { 'help-support__tab--active': index === 0 }])} data-help-tab={tab.id}>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="help-support__chips-container">
        <div className="help-support__available-chips" data-motion-group="" data-help-chips="">
          <HelpChips />
        </div>
      </div>

      <Accordion
        className="help-support__faq-list"
        data-help-list
        itemOpen="help-support__faq-item--expanded"
        panelOpen="help-support__faq-body-wrap--open"
      >
        <HelpFaqList />
        <div className="help-support__empty-state" data-help-empty="" hidden>
          <p>No questions found. Try adjusting your search or filters.</p>
        </div>
      </Accordion>

      {/* Stamped into the active chip by the script below. */}
      <template id="help-chip-close">
        <button className="help-support__chip-close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </template>
    </div>
  );
}
