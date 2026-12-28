(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.getElementById('bg-particles')) return;

  const layer = document.createElement('div');
  layer.id = 'bg-particles';
  layer.className = 'snowfall-layer';
  layer.setAttribute('aria-hidden', 'true');
  const count = window.innerWidth < 640 ? 15 : 23;
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowfall-flake';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.setProperty('--snow-size', `${Math.random() * 2.4 + 1.2}px`);
    flake.style.setProperty('--snow-drift', `${Math.random() * 80 - 40}px`);
    flake.style.setProperty('--snow-duration', `${Math.random() * 12 + 14}s`);
    flake.style.setProperty('--snow-delay', `${Math.random() * -24}s`);
    flake.style.setProperty('--snow-alpha', `${Math.random() * .35 + .28}`);
    layer.appendChild(flake);
  }
  document.body.appendChild(layer);
})();