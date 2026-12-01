(() => {
  'use strict';

  // Content stays visible without JavaScript or animation support.
  if (
    !window.matchMedia ||
    !('IntersectionObserver' in window) ||
    typeof Element.prototype.animate !== 'function'
  ) {
    return;
  }

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const elements = document.querySelectorAll('[data-reveal]');

  if (motionPreference.matches || elements.length === 0) return;

  const activeAnimations = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      // Each section gets one brief entrance, then remains ordinary content.
      observer.unobserve(entry.target);
      if (motionPreference.matches) continue;

      const animation = entry.target.animate(
        [
          { opacity: 0.45, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        {
          duration: 520,
          easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
          fill: 'none',
        },
      );

      activeAnimations.add(animation);
      animation.finished.then(
        () => activeAnimations.delete(animation),
        () => activeAnimations.delete(animation),
      );
    }
  }, { threshold: 0.12 });

  elements.forEach((element) => observer.observe(element));

  motionPreference.addEventListener('change', (event) => {
    if (!event.matches) return;

    observer.disconnect();
    activeAnimations.forEach((animation) => animation.cancel());
    activeAnimations.clear();
  });
})();
