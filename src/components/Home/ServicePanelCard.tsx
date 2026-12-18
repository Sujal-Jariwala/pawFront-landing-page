import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  title: string;
  body: string;
  image: Pic;
  color: string;
  crop: string;
}

/**
 * One card of the phone services row (Figma 3197:260): a photo over a panel
 * in the card's colour. `crop` places the animal in the photo window.
 */
export default function ServicePanelCard({ title, body, image, color, crop }: Props) {
  return (
    <article className="spanel__card">
      <div className="spanel__media">
        <Img src={image} alt={title} draggable="false" style={css(`object-position: ${crop}`)} />
      </div>
      <div className="spanel__panel" style={css(`background: ${color}`)}>
        <h3 className="spanel__title">{title}</h3>
        <p className="spanel__body">{body}</p>
      </div>
    </article>
  );
}
