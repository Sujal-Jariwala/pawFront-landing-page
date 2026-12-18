import type { Pic } from '../../lib/optimize-image';
import ScrollCue from '../Shared/ScrollCue';
import { css } from '../../lib/jsx';

interface Props {
  images: { scrollArrow: Pic };
}

/**
 * "Are you a pet …?" — the desktop/tablet word wheel. The header is several
 * viewports tall and sticks while each word passes the highlight band.
 */
export default function WhoWheel({ images }: Props) {
  const { scrollArrow } = images;
  return (
    <div className="who-header-wrap">
      {/* First in the wrap and zero-height, so it adds nothing to the layout. */}
      <ScrollCue arrow={scrollArrow} variant="wheel" data-who-wheel-cue />
      <header className="who-header content fluid" style={css('--count: 8')} data-who-wheel="">
        <section className="content">
          <h1>
            <span aria-hidden="true">Are you a pet&nbsp;</span>
            <span className="sr-only">Are you a pet lover, parent, sitter, groomer, trainer, breeder, shop, or shelter.</span>
          </h1>
          <ul aria-hidden="true">
            <li style={css('--i: 0')}>Lover ?</li>
            <li style={css('--i: 1')}>Parent ?</li>
            <li style={css('--i: 2')}>Sitter ?</li>
            <li style={css('--i: 3')}>Groomer ?</li>
            <li style={css('--i: 4')}>Trainer ?</li>
            <li style={css('--i: 5')}>Breeder ?</li>
            <li style={css('--i: 6')}>Shop ?</li>
            <li style={css('--i: 7')}>Shelter ?</li>
          </ul>
        </section>
      </header>
    </div>
  );
}
