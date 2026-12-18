document.querySelectorAll('[data-to-top]').forEach((pill) => {
  const update = () => {
    const scrolledDown = window.scrollY > window.innerHeight * 0.8;
    pill.classList.toggle('to-top-pill--visible', scrolledDown);
    pill.tabIndex = scrolledDown ? 0 : -1;
    if (scrolledDown) pill.removeAttribute('aria-hidden');
    else pill.setAttribute('aria-hidden', 'true');
  };
  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  update();
  pill.addEventListener('click', scrollToTop);
  window.addEventListener('scroll', update, { passive: true });
});
