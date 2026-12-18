import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  name: string;
  color: string;
  image: Pic;
  mobileImage: Pic;
  arcOffset?: number;
}

/**
 * One profession card. On desktop the card starts hidden at its arc offset
 * (inline, so the first paint never flashes it in place); roles-arc.js
 * raises it. The phone row has no inline state — the pan owns it.
 */
export default function RoleCard({ name, color, image, mobileImage, arcOffset }: Props) {
  const style = arcOffset === undefined ? undefined : `transform: translateY(${-arcOffset}px); opacity: 0`;
  return (
    <div className="roles__card" style={css(style)} data-arc-offset={arcOffset}>
      <span className="roles__label" style={css(`color: ${color}`)}>
        {name}
      </span>
      {/* The phone fetches its own higher-resolution crop (Img's `mobile`). */}
      <Img src={image} mobile={mobileImage} alt={name} className="roles__img" pictureClass="roles__picture" />
    </div>
  );
}
