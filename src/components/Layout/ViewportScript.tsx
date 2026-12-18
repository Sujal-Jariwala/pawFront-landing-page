/**
 * Runs before first paint, inline in <head>, on purpose: it rewrites the
 * viewport for iPadOS "Request Desktop Website" mode before any layout.
 * It also records viewport and error diagnostics for /tablet-check.html.
 */
// Kept as a plain file and inlined verbatim (?raw): it has to run in <head>
// before first paint, so it cannot be a deferred module.
import code from '../../scripts/Layout/viewport.inline.js?raw';

export default function ViewportScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
