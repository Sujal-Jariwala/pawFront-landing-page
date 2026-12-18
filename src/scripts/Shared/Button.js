/* Ink ripple from the press point. The spread and fade are a CSS animation
   (.ripple in base.css); JS only places the circle where the finger or
   cursor landed, which CSS cannot know. One delegated listener for the
   whole visit covers every .btn--button, including the dialog's. */
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('.btn--button');
  if (!button) return;

  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const hasPointerCoords = event.clientX !== 0 || event.clientY !== 0;
  const centerX = hasPointerCoords ? event.clientX - rect.left : rect.width / 2;
  const centerY = hasPointerCoords ? event.clientY - rect.top : rect.height / 2;

  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${centerX - size / 2}px`;
  ripple.style.top = `${centerY - size / 2}px`;
  button.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
});
