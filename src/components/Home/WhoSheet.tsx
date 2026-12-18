import type { Pic } from '../../lib/optimize-image';
import ScrollCue from '../Shared/ScrollCue';
import { css } from '../../lib/jsx';

interface Props {
  images: { scrollArrow: Pic };
}

/**
 * The rising sheet (Figma 2663:12094): three full-width layers — teal, yellow,
 * white — on a spring chain (the script below), then the
 * "built for everyone" line whose highlights sweep in while it is pinned.
 * Layer tops are the stack's rest offsets; heights keep each flush with the
 * card's bottom edge.
 */
export default function WhoSheet({ images }: Props) {
  const { scrollArrow } = images;
  return (
    <div className="who-main-wrap">
      <main className="who-main" data-who-sheet="">
        <div className="who-main__layer who-main__layer--teal" style={css('height: 100%; top: 0%')}></div>
        <div className="who-main__layer who-main__layer--yellow" style={css('height: 97.21%; top: 2.79%')}></div>
        <div className="who-main__layer who-main__layer--white" style={css('height: 92.59%; top: 7.41%')}>
          <section>
            <p className="fluid">
              <span className="who-hl who-hl-accent">Pawfront</span> is built for everyone in
              <br />
              the <span className="who-hl who-hl-teal">pet world</span>
            </p>
            <ScrollCue arrow={scrollArrow} />
          </section>
        </div>
      </main>
    </div>
  );
}
