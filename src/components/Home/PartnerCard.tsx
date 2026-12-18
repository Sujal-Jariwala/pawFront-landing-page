import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';
import { css } from '../../lib/jsx';

interface Props {
  id: string;
  title: string;
  desc: string;
  tint: string;
  photo: Pic;
  mobilePhoto?: Pic;
}

/**
 * One partner card (Figma 3496:12338): a full-bleed photograph with the copy
 * over its backdrop. `tint` is the photo's own backdrop colour, shown while it
 * decodes. A `mobilePhoto` swaps the picture on phones (Img's `mobile`).
 */
export default function PartnerCard({ id, title, desc, tint, photo, mobilePhoto }: Props) {
  return (
    <div className={`psec__card psec__card--${id}`} style={css(`--psec-tint: ${tint}`)}>
      <Img src={photo} mobile={mobilePhoto} alt="" className="psec__photo" pictureClass="psec__picture" aria-hidden="true" />
      <div className="psec__card-text">
        <h3 className="psec__card-title">{title}</h3>
        <p className="psec__card-desc">{desc}</p>
      </div>
    </div>
  );
}
