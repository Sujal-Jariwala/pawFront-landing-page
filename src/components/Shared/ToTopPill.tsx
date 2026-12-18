/**
 * "To top" pill: fixed bottom right, fading in once the reader is a screen
 * down. Each long page renders its own, so it only appears where wanted.
 */
export default function ToTopPill() {
  return (
    <button type="button" className="to-top-pill" tabIndex={-1} aria-hidden="true" data-to-top="">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7"></path>
      </svg>
      To top
    </button>
  );
}
