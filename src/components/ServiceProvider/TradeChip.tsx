import Img from '../Shared/Img';
import type { Pic } from '../../lib/optimize-image';

interface Props {
  trade: string;
  label: string;
  icon: Pic;
  variant: 'chip' | 'pill';
  comingSoon?: boolean;
}

/** A trade chip of the "Built for" picker — desktop (`chip`) or phone (`pill`) styling. */
export default function TradeChip({ trade, label, icon, variant, comingSoon = false }: Props) {
  return (
    <>
      {variant === 'chip' ? (
        <button type="button" className="sp__chip-item" aria-pressed="false" data-trade={trade}>
          <Img src={icon} alt="" className="sp__chip-icon" />
          <span>{label}</span>
          {comingSoon && <span className="sp__chip-soon">Coming Soon!</span>}
        </button>
      ) : (
        <button type="button" role="tab" aria-selected="false" className="sp__partner-mobile-pill" data-trade={trade}>
          <Img className="sp__partner-mobile-pill-icon" src={icon} alt="" />
          {label}
          {comingSoon && <span className="sp__chip-soon">Coming Soon!</span>}
        </button>
      )}
    </>
  );
}
