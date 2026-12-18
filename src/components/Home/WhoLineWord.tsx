import { css } from '../../lib/jsx';

interface Props {
  text: string;
  color?: string;
}

/**
 * One word group of the phone word line, split into per-letter spans so each
 * letter can tilt and settle on its own. A `color` makes it a role noun;
 * without one it is a small grey connective.
 */
export default function WhoLineWord({ text, color }: Props) {
  const letters = Array.from(text);
  return (
    <span className={color ? 'who-hline__role' : 'who-hline__or'} style={css(color ? `--c: ${color}` : undefined)}>
      {letters.map((ch, i) =>
        ch === ' ' ? (
          ' '
        ) : (
          <span key={i} className="who-hline__ltr">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
