/**
 * FeatureCardCarousel behaviour.
 *
 * Swiping is native scroll-snap. Every frame of scroll writes `--fcc-p`
 * (0 far … 1 dead-centre) onto each card and the stylesheet turns it into a
 * scale, so a card reaches its true size exactly as it snaps to the middle.
 * Autoplay is the active dot filling up: when its fill animation ends the
 * next card comes in; it pauses off screen or under a finger.
 *
 * @param {HTMLElement} root  .fcc
 * @param {{ initialIndex?: number, onSelect?: (index: number) => void }} [options]
 * @returns {{ setActive: (index: number) => void, destroy: () => void }}
 */
function initFeatureCarousel(root, { initialIndex = 0, onSelect } = {}) {
  const track = root.querySelector('.fcc__track');
  const cards = Array.from(track.querySelectorAll(':scope > .fcc__card'));
  const dots = Array.from(root.querySelectorAll('.fcc__dot'));
  const autoplayMs = Number(root.dataset.autoplay) || 0;
  const slideMs = Number(root.dataset.slideMs) || 0;
  const autoplaying = Boolean(autoplayMs) && cards.length > 1;

  let activeIndex = -1;
  let rafId = 0;
  let slideRaf = 0;
  let sliding = false; // a timed slide's own scroll must not pick cards
  let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let inView = false;
  let holding = false;

  /* Which card sits closest to the middle — measured, so it still holds when
     the card is capped narrower on a small phone. */
  const readIndex = () => {
    const centre = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - centre);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    return best;
  };

  const scrollToIndex = (index, behavior) => {
    const card = cards[index];
    if (!card) return;
    const left = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;

    if (behavior === 'smooth' && slideMs) {
      // A timed glide: snapping is lifted for its length and restored on
      // arrival, where the strip is already exactly on a snap point.
      cancelAnimationFrame(slideRaf);
      const from = track.scrollLeft;
      const start = performance.now();
      sliding = true;
      track.style.scrollSnapType = 'none';
      const step = (now) => {
        const t = Math.min((now - start) / slideMs, 1);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        track.scrollLeft = from + (left - from) * eased;
        if (t < 1) {
          slideRaf = requestAnimationFrame(step);
        } else {
          track.style.scrollSnapType = '';
          sliding = false;
        }
      };
      slideRaf = requestAnimationFrame(step);
      return;
    }
    track.scrollTo({ left, behavior });
  };

  /* Size every card by how close its centre sits to the middle. Reads first,
     then writes, so the loop never forces a layout per card. */
  const applyProximity = () => {
    if (reduced || !cards.length) return;
    const centre = track.scrollLeft + track.clientWidth / 2;
    const mids = cards.map((card) => card.offsetLeft + card.offsetWidth / 2);
    const pitch = (mids.length > 1 ? Math.abs(mids[1] - mids[0]) : cards[0].offsetWidth) || 1;
    cards.forEach((card, i) => {
      const offset = Math.min(Math.abs(mids[i] - centre) / pitch, 1);
      const eased = offset * offset * (3 - 2 * offset); // smoothstep
      card.style.setProperty('--fcc-p', (1 - eased).toFixed(4));
      // Scale idle cards toward the edge facing the centre, so the peek
      // stays pinned and only the far edge recedes.
      card.style.transformOrigin =
        mids[i] < centre - 1 ? 'right center' : mids[i] > centre + 1 ? 'left center' : 'center center';
    });
  };

  const paintPlaying = () => root.classList.toggle('fcc--playing', autoplaying && inView && !holding);

  const advance = () => select((activeIndex + 1) % cards.length);

  /* Every change mounts a fresh fill in the active dot, so a swipe or a dot
     tap gets a full hold too. */
  const paint = () => {
    cards.forEach((card, i) => card.classList.toggle('fcc__card--active', i === activeIndex));
    dots.forEach((dot, i) => {
      const active = i === activeIndex;
      dot.classList.toggle('fcc__dot--active', active);
      dot.setAttribute('aria-current', String(active));
      dot.querySelector('.fcc__dot-fill')?.remove();
      if (active) {
        const fill = document.createElement('span');
        fill.className = `fcc__dot-fill${autoplaying ? '' : ' fcc__dot-fill--full'}`;
        fill.setAttribute('aria-hidden', 'true');
        if (autoplaying) fill.addEventListener('animationend', advance);
        dot.append(fill);
      }
    });
  };

  /* The selection drives scrolling (dots, autoplay, a page changing the
     feature from elsewhere) — guarded on readIndex() so a scroll-born change
     doesn't scroll again. */
  const setActive = (index, { scroll = true, instant = false } = {}) => {
    if (index === activeIndex) return;
    const first = activeIndex === -1 || instant;
    activeIndex = index;
    paint();
    if (first) {
      scrollToIndex(index, 'auto');
      applyProximity();
    } else if (scroll && readIndex() !== index) {
      scrollToIndex(index, reduced ? 'auto' : 'smooth');
    }
  };

  function select(index) {
    setActive(index);
    onSelect?.(index);
  }

  // Scrolling drives the selection and the proximity scale, rAF-coalesced.
  const onScroll = () => {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      applyProximity();
      if (sliding) return;
      const index = readIndex();
      if (index !== activeIndex) {
        setActive(index, { scroll: false });
        onSelect?.(index);
      }
    });
  };

  const onResize = () => applyProximity();
  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onReducedChange = (event) => {
    reduced = event.matches;
    if (event.matches) {
      cards.forEach((card) => {
        card.style.removeProperty('--fcc-p');
        card.style.removeProperty('transform-origin');
      });
    } else {
      applyProximity();
    }
  };

  const onHold = () => {
    holding = true;
    paintPlaying();
  };
  const onRelease = () => {
    holding = false;
    paintPlaying();
  };

  track.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  reducedMq.addEventListener?.('change', onReducedChange);
  const onDotClick = (event) => select(dots.indexOf(event.currentTarget));
  dots.forEach((dot) => dot.addEventListener('click', onDotClick));

  let observer = null;
  if (autoplayMs) {
    track.addEventListener('touchstart', onHold, { passive: true });
    track.addEventListener('touchend', onRelease);
    track.addEventListener('touchcancel', onRelease);
    // Autoplay only while the strip is mostly on screen.
    observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        paintPlaying();
      },
      { threshold: 0.5 }
    );
    observer.observe(root);
  }

  setActive(Math.max(0, Math.min(cards.length - 1, initialIndex)));

  return {
    setActive: (index, options) => setActive(index, options),
    destroy: () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(slideRaf);
      observer?.disconnect();
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      reducedMq.removeEventListener?.('change', onReducedChange);
      dots.forEach((dot) => dot.removeEventListener('click', onDotClick));
      track.removeEventListener('touchstart', onHold);
      track.removeEventListener('touchend', onRelease);
      track.removeEventListener('touchcancel', onRelease);
    },
  };
}

class FeatureCarousel extends HTMLElement {
  static observedAttributes = ['data-index'];

  connectedCallback() {
    this.carousel = initFeatureCarousel(this, {
      initialIndex: Number(this.dataset.index) || 0,
      onSelect: (index) => this.dispatchEvent(new CustomEvent('fcc-select', { detail: index, bubbles: true })),
    });
  }

  disconnectedCallback() {
    this.carousel?.destroy();
    this.carousel = null;
  }

  /* A section restoring the reader's choice sets data-index; the card is
     shown at once, without a smooth scroll. Before this script has loaded
     the attribute simply waits and becomes the starting card. */
  attributeChangedCallback() {
    this.carousel?.setActive(Number(this.dataset.index) || 0, { instant: true });
  }
}

if (!customElements.get('feature-carousel')) customElements.define('feature-carousel', FeatureCarousel);
