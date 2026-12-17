const JAYDREAM_POPUP_CONFIG = {
    enabled: true, 
    showEveryReload: true, 
    imageUrl: "assets/Iklanbanner.jpg",
    fallbackImage: "assets/logo.png",
    title: "🔥 Promo Spesial JaydreamStore!",
    description: "Top Up MLBB, Robux, dan Valorant, murah dan amanssss!",
    buttonText: "Cek Promo Sekarang",
    buttonLink: "https://jaydreamstore.toko.vip"
};

document.addEventListener("DOMContentLoaded", () => {
    // 1. Cek apakah fitur pop-up diaktifkan
    if (!JAYDREAM_POPUP_CONFIG.enabled) return;

    // 2. Cek apakah user sudah pernah menutup / klik tombol promo di sesi ini
    if (!JAYDREAM_POPUP_CONFIG.showEveryReload && sessionStorage.getItem("jd_popup_closed") === "1") {
        return;
    }

    const overlay = document.createElement("div");
    overlay.className = "jd-popup-overlay";
    overlay.id = "jd-promo-popup";

    overlay.innerHTML = `
        <div class="jd-popup-box">
            <button class="jd-popup-close" id="jd-popup-close-btn" title="Tutup">✕</button>
            <div class="jd-popup-img-wrap">
                <img src="${JAYDREAM_POPUP_CONFIG.imageUrl}" 
                     alt="Promo JaydreamStore" 
                     onerror="this.onerror=null;this.src='${JAYDREAM_POPUP_CONFIG.fallbackImage}';">
            </div>
            <div class="jd-popup-content">
                <h4>${JAYDREAM_POPUP_CONFIG.title}</h4>
                <p>${JAYDREAM_POPUP_CONFIG.description}</p>
                <a href="${JAYDREAM_POPUP_CONFIG.buttonLink}" id="jd-popup-action-btn" class="jd-btn-wa" style="display:inline-block;text-decoration:none;box-sizing:border-box;">
                    ${JAYDREAM_POPUP_CONFIG.buttonText}
                </a>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    setTimeout(() => {
        overlay.classList.add("show");
    }, 250);

    // Fungsi untuk menutup pop-up dan menyimpan status agar tidak muncul lagi
    const closePopup = () => {
        overlay.classList.remove("show");
        sessionStorage.setItem("jd_popup_closed", "1");
        setTimeout(() => overlay.remove(), 300);
    };

    // Kalau klik tombol X
    document.getElementById("jd-popup-close-btn").addEventListener("click", closePopup);

    // Kalau klik area gelap di luar kotak pop-up
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closePopup();
    });

    // Kalau klik tombol "Cek Promo Sekarang"
    document.getElementById("jd-popup-action-btn").addEventListener("click", (e) => {
        // Simpan status bahwa pop-up sudah diklik agar tidak muncul lagi
        sessionStorage.setItem("jd_popup_closed", "1");

        // Jika kebetulan user SUDAH berada di halaman tujuan (misal sudah di topup.html),
        // cukup tutup pop-upnya tanpa perlu reload halaman
        const currentPage = window.location.pathname.split("/").pop();
        if (currentPage === JAYDREAM_POPUP_CONFIG.buttonLink) {
            e.preventDefault();
            closePopup();
        }
    });
});