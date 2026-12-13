/* Pause the decorative snow whenever the hero or browser tab is not visible. */
(() => {
  'use strict';
  const snow = document.querySelector('.holiday-snowfall');
  if (!snow) return;
  const stage = snow.closest('.holiday-stage');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = !('IntersectionObserver' in window);

  const sync = () => {
    snow.classList.toggle('is-paused', document.hidden || !inView || reducedMotion.matches);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      sync();
    }, {threshold:.01});
    observer.observe(stage);
  }

  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);
  sync();
})();
