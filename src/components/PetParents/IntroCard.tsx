import { cx, css } from '../../lib/jsx';

interface Props {
  id: string;
  title: string;
  description: string;
  index: number;
  active?: boolean;
  comingSoon?: boolean;
}

/**
 * A desktop intro card. The reveal lives on the wrapper, whose class never
 * changes; the button underneath carries the active state.
 */
export default function IntroCard({ id, title, description, index, active = false, comingSoon = false }: Props) {
  return (
    <div
      className={cx(['pp-intro__slot pp-reveal', { 'pp-intro__slot--soon': comingSoon }])}
      data-reveal=""
      style={css(`--reveal-delay: ${index * 70}ms`)}
    >
      <button
        type="button"
        className={cx(['pp-intro__card', { 'pp-intro__card--soon': comingSoon, 'pp-intro__card--active': active }])}
        aria-pressed={active ? 'true' : 'false'}
        data-intro={id}
      >
        <span className="pp-intro__card-text">
          <span className="pp-intro__card-title">{title}</span>
          <span className="pp-intro__card-desc">{description}</span>
        </span>
        {comingSoon && <span className="pp-intro__soon">Coming Soon!</span>}
      </button>
    </div>
  );
}
