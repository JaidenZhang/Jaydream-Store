(() => {
  const hero = document.querySelector('.hero');
  const scene = hero?.querySelector('.home-winter-scene');
  if (!hero || !scene || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const layers = [...scene.querySelectorAll('[data-depth]')];
  const image = hero.querySelector('.hero-image');
  const homeSnow = scene.querySelector('.home-snow-layer');
  const flakeCount = window.innerWidth < 640 ? 12 : 20;
  for (let i = 0; i < flakeCount; i++) {
    const flake = document.createElement('span');
    flake.className = 'home-snow-flake';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.setProperty('--snow-size', `${Math.random() * 2.3 + 1.4}px`);
    flake.style.setProperty('--snow-drift', `${Math.random() * 52 - 26}px`);
    flake.style.setProperty('--snow-duration', `${Math.random() * 9 + 11}s`);
    flake.style.setProperty('--snow-delay', `${Math.random() * -20}s`);
    homeSnow.appendChild(flake);
  }

  let frame = 0;
  let currentScroll = window.scrollY;
  let targetScroll = currentScroll;
  function update() {
    frame = 0;
    currentScroll += (targetScroll - currentScroll) * .18;
    const scrollAmount = Math.min(currentScroll, hero.offsetHeight + window.innerHeight);
    for (const layer of layers) {
      const depth = Number(layer.dataset.depth) || 0;
      layer.style.transform = `translate3d(0, ${Math.round(scrollAmount * depth)}px, 0)`;
    }
    if (image) image.style.transform = `translate3d(0, ${Math.round(scrollAmount * .12)}px, 0)`;
    if (Math.abs(targetScroll - currentScroll) > .5) frame = requestAnimationFrame(update);
  }
  function schedule() {
    targetScroll = window.scrollY;
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  schedule();
})();