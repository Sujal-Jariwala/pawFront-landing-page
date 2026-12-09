/**
 * Breakpoint-dependent markup.
 *
 * A few sections render genuinely different DOM on a phone than on a desktop
 * (a panned card row instead of a scroll-scrubbed deck, a carousel instead of
 * a grid). Rendering both and hiding one with CSS would leave the hidden copy
 * in every selector and every measurement the motion scripts take, so each
 * variant ships as a <template data-bp="desktop|phone"> and only the active
 * one is ever stamped into the page, right after its template.
 *
 * `createBreakpointSwap(root, query)` stamps the variant that matches `query`
 * (true → "desktop") and returns { isDesktop, onChange, destroy }. Listeners
 * registered with onChange run after every re-stamp, which is where sections
 * re-arm the scripts that drive the freshly inserted nodes.
 */
export function createBreakpointSwap(root, query = '(min-width: 769px)') {
  const mq = window.matchMedia(query);
  const templates = Array.from(root.querySelectorAll('template[data-bp]'));
  const stamped = new Map(); // template -> inserted nodes
  const listeners = new Set();

  const stamp = () => {
    const variant = mq.matches ? 'desktop' : 'phone';
    templates.forEach((tpl) => {
      (stamped.get(tpl) || []).forEach((node) => node.remove());
      stamped.delete(tpl);
      if (tpl.dataset.bp !== variant) return;
      // importNode, not cloneNode: the copies are created in this document,
      // so custom elements in them (<feature-carousel>) upgrade at once.
      const nodes = Array.from(document.importNode(tpl.content, true).childNodes);
      // Insert after the template so the variant lands exactly where it sat
      // in the original document order.
      let anchor = tpl;
      nodes.forEach((node) => {
        anchor.after(node);
        anchor = node;
      });
      stamped.set(tpl, nodes);
    });
  };

  stamp();

  const onMqChange = () => {
    stamp();
    listeners.forEach((fn) => fn(mq.matches));
  };
  mq.addEventListener?.('change', onMqChange);

  return {
    isDesktop: () => mq.matches,
    onChange: (fn) => listeners.add(fn),
    destroy: () => {
      mq.removeEventListener?.('change', onMqChange);
      listeners.clear();
    },
  };
}
