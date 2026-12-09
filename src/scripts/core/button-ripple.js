/**
 * Ink ripple on every primary (`.btn--button`) button, from the press point.
 * One delegated listener for the whole document, so buttons stamped in later
 * (dialog screens, breakpoint variants) are covered without extra wiring.
 */
export function initButtonRipple() {
  const handleButtonRipple = (event) => {
    const button = event.target.closest?.('.btn--button');
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');
    const hasPointerCoords = event.clientX !== 0 || event.clientY !== 0;
    const centerX = hasPointerCoords ? event.clientX - rect.left : rect.width / 2;
    const centerY = hasPointerCoords ? event.clientY - rect.top : rect.height / 2;

    ripple.className = 'ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${centerX - size / 2}px`;
    ripple.style.top = `${centerY - size / 2}px`;

    button.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  };

  document.addEventListener('click', handleButtonRipple);
  return () => document.removeEventListener('click', handleButtonRipple);
}
