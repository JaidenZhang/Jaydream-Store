(() => {
  const config = {
    imageUrl: 'assets/christmas-banner.jpg',
    fallbackImage: 'assets/Iklanbanner.jpg',
    title: 'JaydreamStore Christmas Edition',
    description: 'Rayakan musim liburan dengan suasana baru di JaydreamStore.',
    buttonText: 'Lihat Store',
    buttonLink: 'store.html'
  };
  const dismissedKey = 'jd_christmas_popup_dismissed';
  const isDismissed = () => {
    try { return localStorage.getItem(dismissedKey) === '1'; }
    catch { return sessionStorage.getItem(dismissedKey) === '1'; }
  };
  const rememberDismissal = () => {
    try { localStorage.setItem(dismissedKey, '1'); }
    catch { sessionStorage.setItem(dismissedKey, '1'); }
  };
  if (isDismissed()) return;

  const overlay = document.createElement('div');
  overlay.className = 'jd-popup-overlay';
  overlay.id = 'jd-christmas-popup';
  overlay.innerHTML = `
    <section class="jd-popup-box" role="dialog" aria-modal="true" aria-labelledby="jd-christmas-title">
      <button class="jd-popup-close" type="button" id="jd-popup-close-btn" aria-label="Tutup popup">✕</button>
      <div class="jd-popup-img-wrap">
        <img src="${config.imageUrl}" alt="Banner Christmas Edition JaydreamStore" onerror="this.onerror=null;this.src='${config.fallbackImage}';">
      </div>
      <div class="jd-popup-content">
        <h4 id="jd-christmas-title">${config.title}</h4>
        <p>${config.description}</p>
        <a href="${config.buttonLink}" id="jd-popup-action-btn" class="jd-btn-wa">${config.buttonText}</a>
      </div>
    </section>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));

  const close = () => {
    rememberDismissal();
    overlay.classList.remove('show');
    window.setTimeout(() => overlay.remove(), 280);
  };
  overlay.querySelector('#jd-popup-close-btn').addEventListener('click', close);
  overlay.querySelector('#jd-popup-action-btn').addEventListener('click', rememberDismissal);
  overlay.addEventListener('click', (event) => { if (event.target === overlay) close(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.isConnected) close();
  }, { once: true });
})();