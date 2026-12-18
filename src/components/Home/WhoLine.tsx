import type { Pic } from '../../lib/optimize-image';
import ScrollCue from '../Shared/ScrollCue';
import Word from './WhoLineWord';

interface Props {
  images: { scrollArrow: Pic };
}

/**
 * "Are you a…?" — phone treatment (≤768px). A single line of roles sweeps
 * right-to-left while the section is pinned, one pixel of scroll per pixel
 * sideways. Desktop and tablet use the word wheel (WhoWheel.astro) instead.
 * Role colours are all already in the product palette.
 */
export default function WhoLine({ images }: Props) {
  const { scrollArrow } = images;
  return (
    <section className="who-hline-wrap" data-who-hline="">
      <h2 className="sr-only">Are you a pet parent, a groomer, a vet, a sitter, a trainer, a breeder, a shop, or a shelter?</h2>
      <div className="who-hline__stage" aria-hidden="true">
        <p className="who-hline">
          {/* Explicit spaces: whitespace between component tags is compressed away. */}
          <Word text="are you" /> <Word text="a" /> <Word text="pet parent?" color="#02a29f" /> <Word text="a" />{' '}
          <Word text="groomer?" color="#ff6b4a" /> <Word text="a" /> <Word text="vet?" color="#3e7c59" /> <Word text="a" />{' '}
          <Word text="sitter?" color="#a1325c" /> <Word text="a" /> <Word text="trainer?" color="#ecaa00" /> <Word text="a" />{' '}
          <Word text="breeder?" color="#1d3a2f" /> <Word text="a" /> <Word text="shop?" color="#7d5bc6" /> <Word text="a" />{' '}
          <Word text="shelter?" color="#d1452e" />{' '}
        </p>
        {/* Pinned to the bottom of the stage, so it cannot shift the line. */}
        <ScrollCue arrow={scrollArrow} variant="hline" />
      </div>
    </section>
  );
}
