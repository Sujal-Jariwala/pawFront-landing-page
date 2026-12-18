import Reveal from '../Shared/Reveal';
import { css } from '../../lib/jsx';

/**
 * Help & Support title and search box. The search box is read by
 * Questions.astro, which filters the list as the reader types.
 */
export default function Header() {
  return (
    <div className="help-support__header">
      <h1 className="help-support__title" data-motion="up">
        Find answers to your Queries
      </h1>

      <div className="help-support__search-container" data-motion="up" style={css('--rv-delay: 90ms')}>
        <div className="help-support__search-bar">
          <svg className="help-support__search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input type="text" placeholder="Write your query here" className="help-support__search-input" data-help-search="" />
        </div>
      </div>
      {/* Entrances for the title and the search box. */}
      <Reveal />
    </div>
  );
}
