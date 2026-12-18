import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  phoneFrame: Pic;
  screen: Pic;
}

/** A screen inside the Pet Parents phone frame. */
export default function PhoneMockup({ screen, phoneFrame }: Props) {
  return (
    <div className="pp-phone">
      <div className="pp-phone__screen-wrap">
        <Img className="pp-phone__screen" src={screen} alt="" />
      </div>
      <Img className="pp-phone__frame" src={phoneFrame} alt="" />
    </div>
  );
}
