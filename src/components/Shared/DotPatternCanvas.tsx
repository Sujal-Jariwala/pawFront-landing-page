/**
 * Animated dot field behind a phone mockup: idle-bobbing dots fading out from
 * the centre, plus a yellow ripple whenever the shown feature changes —
 * dispatch a `ripple` event on the canvas to send one. Drawn on a canvas (no
 * CSS equivalent for hundreds of independently bobbing dots).
 */
export default function DotPatternCanvas() {
  return <canvas className="dot-pattern" aria-hidden="true" data-dot-pattern=""></canvas>;
}
