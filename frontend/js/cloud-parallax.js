(() => {
  // Source switch: set false to keep the clouds visible but fully static.
  const PARALLAX_ENABLED = true;
  const scene = document.querySelector('.christmas-cloud-parallax');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!scene || !PARALLAX_ENABLED || reducedMotion) return;

  const layers = [...scene.querySelectorAll('[data-cloud-depth]')];
  const MAX_OFFSET = 42;
  let frame = 0;
  const update = () => {
    frame = 0;
    const scroll = Math.max(0, window.scrollY || 0);
    for (const layer of layers) {
      const depth = Number(layer.dataset.cloudDepth) || 0;
      const y = Math.min(scroll * depth, MAX_OFFSET);
      layer.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    }
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  update();
})();