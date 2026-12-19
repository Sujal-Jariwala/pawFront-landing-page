/**
 * The homepage's scroll animations are CSS scroll-driven animations wherever
 * the browser has them (Chrome, Safari). Firefox and older browsers don't, so
 * they get the same motion scrubbed from JavaScript instead. Only those
 * browsers download that code: everyone else never fetches it.
 */
import { scrollDriven } from '../../lib/scroll-driven.js';

if (!scrollDriven) import('./ScrollFallbackScripts.js');
