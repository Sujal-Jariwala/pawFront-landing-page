/* The tablet-landscape breakpoint scales the whole page with CSS `zoom` so the
   desktop composition renders uniformly smaller (see the tablet block at the
   foot of HomePage.css).

   `zoom` splits the DOM's measurement APIs into two coordinate spaces:

     scaled   — getBoundingClientRect(), and pointer event clientX/clientY
     unscaled — offsetWidth/offsetHeight/offsetTop, getComputedStyle() lengths,
                window.innerWidth/innerHeight, and any px written into a style

   Scroll-driven code that compares a rect against an offset, or that measures
   with a rect and then writes the result back as a px transform, is mixing the
   two and drifts by exactly this factor. Multiply to go unscaled → scaled;
   divide to go the other way.

   Returns 1 when no zoom is in effect, so every call site stays a no-op on
   desktop and on phones. */
export const zoomFactor = () => {
  const root = document.getElementById('root');
  const unscaled = root?.offsetWidth;
  if (!unscaled) return 1;
  return root.getBoundingClientRect().width / unscaled;
};
