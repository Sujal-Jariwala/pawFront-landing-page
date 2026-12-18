import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  id: string;
  title: string;
  body: string;
  image: Pic;
  imageAlt: string;
}

export default function DiscoverCard({ id, title, body, image, imageAlt }: Props) {
  return (
    <article className={`comm-discover__card comm-discover__card--${id}`} data-motion="up">
      <Img src={image} alt={imageAlt} className="comm-discover__image" loading="lazy" />
      <div className="comm-discover__text">
        <h3 className="comm-discover__card-title">{title}</h3>
        <p className="comm-discover__card-body">{body}</p>
      </div>
    </article>
  );
}
