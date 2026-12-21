/* =========================================================
   DATA & LOGIKA HALAMAN JASA / JOKI JAYDREAM STORE
   ========================================================= */
const JOKI_WA_NUMBER = "6282172568157";

const JOKI_SERVICES = [
    // 1. JOKI MONTAGE
    {
        category: "montage",
        categoryLabel: "🎮 Joki Montage",
        title: "Joki Montage Fanny (10 - 20 Detik)",
        price: "Rp 20.000",
        desc: "Jasa pembuatan konten gameplay + edit montage hero Fanny durasi 10–20 detik dengan kabel freestyle & efek keren.",
        features: [
            "Gameplay + Edit Montage",
            "Durasi video 10 - 20 detik",
            "Bisa request lagu & konsep efek",
            "Kualitas video HD / 60 FPS"
        ]
    },
    {
        category: "montage",
        categoryLabel: "🎮 Joki Montage",
        title: "Joki Montage Fanny (20 - 30 Detik)",
        price: "Rp 40.000",
        desc: "Paket lebih puas! Gameplay + edit montage hero Fanny durasi 20–30 detik cocok untuk TikTok / Reels.",
        features: [
            "Gameplay + Edit Montage Full",
            "Durasi video 20 - 30 detik",
            "Sync beat + CC + Shake premium",
            "Kualitas video HD / 60 FPS"
        ]
    },
    {
        category: "montage",
        categoryLabel: "🎮 Joki Montage",
        title: "Joki Montage Hero Lain (Lancelot, Haya, dll)",
        price: "Rp 30.000",
        desc: "Joki montage untuk berbagai hero assassin/fighter selain Fanny (seperti Lancelot, Hayabusa, Ling, Gusion, dll).",
        features: [
            "Bebas pilih hero selain Fanny",
            "Fast hand highlight & outplay",
            "Sudah termasuk editing keren",
            "Siap upload ke sosial media"
        ]
    },

    // 2. JOKI WEBSITE
    {
        category: "website",
        categoryLabel: "💻 Joki Website",
        title: "Paket Website Murah",
        price: "Rp 50.000 - Rp 200.000",
        desc: "Pembuatan website simpel & responsif, cocok untuk tugas sekolah, portofolio pribadi, atau landing page sederhana.",
        features: [
            "Desain rapi & Mobile Friendly",
            "HTML, CSS, & JS bersih",
            "Pengerjaan cepat",
            "Gratis konsultasi konsep"
        ]
    },
    {
        category: "website",
        categoryLabel: "💻 Joki Website",
        title: "Paket Website Standar",
        price: "Rp 100.000 - Rp 300.000",
        desc: "Website multi-section atau multi-halaman dengan tampilan modern dan interaktif untuk profil bisnis/komunitas.",
        features: [
            "Tampilan UI/UX lebih modern",
            "Animasi interaktif & responsif",
            "Integrasi tombol WhatsApp / Form",
            "Support revisi ringan"
        ]
    },
    {
        category: "website",
        categoryLabel: "💻 Joki Website",
        title: "Paket Website Pro",
        price: "Rp 200.000 - Rp 400.000",
        desc: "Website katalog toko online atau layanan digital lengkap dengan fitur filter produk & integrasi data.",
        features: [
            "Desain Premium Dark/Light Mode",
            "Bisa integrasi Google Spreadsheet",
            "Fitur pencarian & kategori produk",
            "Siap pakai untuk jualan"
        ]
    },
    {
        category: "website",
        categoryLabel: "💻 Joki Website",
        title: "Paket Website Lengkap",
        price: "Rp 400.000 - Rp 500.000",
        desc: "Sistem website bisnis lengkap dengan halaman produk, form checkout otomatis, dan sistem manajemen data.",
        features: [
            "Full fitur katalog & transaksi",
            "Integrasi database / Spreadsheet",
            "Bantuan deploy / hosting",
            "Prioritas pengerjaan"
        ]
    },
    {
        category: "website",
        categoryLabel: "💻 Joki Website",
        title: "Paket Website Super (+ Domain)",
        price: "Rp 999.000",
        desc: "Paket terima beres! Website profesional full custom dengan fitur terlengkap + sudah termasuk Domain resmi.",
        features: [
            "Sudah termasuk Domain (.com / .store / dll)",
            "Full Custom Desain & Fitur",
            "Integrasi Sistem Otomatis",
            "Full Support & Maintenance"
        ]
    },

    // 3. JOKI EDIT (PAID EDIT)
    {
        category: "edit",
        categoryLabel: "✨ Joki Edit",
        title: "Paid Edit Jedag-Jedug (JJ)",
        price: "Rp 10.000",
        desc: "Jasa edit video Jedag-Jedug (JJ) Alight Motion / CapCut dengan transisi mulus dan CC tajam.",
        features: [
            "Bebas pilih foto / karakter / klip",
            "Bebas request sound / lagu",
            "Efek shake & transisi rapi",
            "Render HD jernih"
        ]
    },
    {
        category: "edit",
        categoryLabel: "✨ Joki Edit",
        title: "Paid Edit MLBB Scene",
        price: "Rp 10.000 - Rp 20.000",
        desc: "Jasa edit mentahan klip gameplay MLBB kamu jadi video montage keren siap FYP.",
        features: [
            "Cukup kirim klip mentahan kamu",
            "Tambahan efek slowmo, shake & CC",
            "Sinkronisasi beat musik",
            "Harga menyesuaikan tingkat kesulitan"
        ]
    },
    {
        category: "edit",
        categoryLabel: "✨ Joki Edit",
        title: "Paid Edit Custom",
        price: "Rp 10.000 - Rp 30.000",
        desc: "Jasa edit video sesuai konsep atau referensi yang kamu inginkan (Anime edit, Cinematic, dll).",
        features: [
            "Bebas request gaya editing",
            "Bisa kirim video referensi",
            "Kualitas visual & CC premium",
            "Fleksibel sesuai kebutuhanmu"
        ]
    },
    {
        category: "edit",
        categoryLabel: "✨ Joki Edit",
        title: "Paid Edit Mograph / Typography",
        price: "Rp 30.000+",
        desc: "Jasa edit tingkat lanjut dengan elemen Motion Graphics (Mograph) dan teks Typography keren.",
        features: [
            "Animasi teks & elemen mograph halus",
            "Visual profesional & estetik",
            "Cocok untuk intro, promosi, atau showcase",
            "Kualitas render tertinggi"
        ]
    },
    {
        category: "edit",
        categoryLabel: "✨ Joki Edit",
        title: "Request Preset Alight Motion / CC",
        price: "Rp 5.000",
        desc: "Beli atau request preset Alight Motion (XML / Link) maupun Color Correction (CC) khas Jaydream.",
        features: [
            "Mudah dipasang di Alight Motion",
            "Harga super terjangkau",
            "Bisa pilih preset/CC favorit",
            "Langsung kirim via WA"
        ]
    }
];

function renderJokiServices(filterCategory = "all") {
    const grid = document.getElementById("joki-services-grid");
    const filtered = filterCategory === "all"
        ? JOKI_SERVICES
        : JOKI_SERVICES.filter((item) => item.category === filterCategory);

    grid.innerHTML = filtered.map((srv) => {
        const featuresList = srv.features.map((f) => `<li>✅ <span>${f}</span></li>`).join("");
        const waText = `Halo Admin *JaydreamStore*, aku tertarik order layanan *${srv.title}* (${srv.price}). Boleh tanya-tanya / langsung order kak?`;
        const waLink = `https://wa.me/${JOKI_WA_NUMBER}?text=${encodeURIComponent(waText)}`;

        return `
            <div class="jd-joki-card">
                <div>
                    <span class="jd-joki-cat-tag">${srv.categoryLabel}</span>
                    <h3 class="jd-joki-title">${srv.title}</h3>
                    <div class="jd-joki-price">${srv.price}</div>
                    <p class="jd-joki-desc">${srv.desc}</p>
                    <ul class="jd-joki-features">
                        ${featuresList}
                    </ul>
                </div>
                <button class="jd-btn-wa" onclick="window.open('${waLink}', '_blank')">
                    💬 Pesan via WhatsApp
                </button>
            </div>
        `;
    }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
    renderJokiServices("all");

    document.querySelectorAll(".jd-joki-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".jd-joki-tab").forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            const category = tab.getAttribute("data-category");
            renderJokiServices(category);
        });
    });
});
