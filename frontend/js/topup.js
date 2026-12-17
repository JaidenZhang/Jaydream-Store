const WA_NUMBER = "6282384118428";
const SHEET_ID = "10kcjC1JodCpFVCG5TNZc9J8J_kcQwwu582yGG0ytcF0";
const SHEET_GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=0`;

const FALLBACK_TOPUP_PRODUCTS = [
    { id: "078215726y-19", name: "Weekly Diamond Pass MLBB x1", origPrice: 34500, promoPrice: 32000, isPromo: 1, price: 32000, available: 1, recommended: 0, img: "assets/products/wdp.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-20", name: "Weekly Diamond Pass MLBB x3", origPrice: 97500, promoPrice: 95000, isPromo: 0, price: 97500, available: 1, recommended: 1, img: "assets/products/wdp.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-21", name: "5 Diamond MLBB", origPrice: 2500, promoPrice: 2000, isPromo: 1, price: 2000, available: 1, recommended: 0, img: "assets/products/diamond1.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-22", name: "10 Diamond MLBB", origPrice: 4000, promoPrice: 3500, isPromo: 0, price: 4000, available: 1, recommended: 0, img: "assets/products/diamond1.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-23", name: "50 Diamond MLBB + 4 Bonus", origPrice: 18000, promoPrice: 17100, isPromo: 0, price: 18000, available: 1, recommended: 0, img: "assets/products/diamond2.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-24", name: "110 Diamond MLBB + 10 Bonus", origPrice: 36000, promoPrice: 34800, isPromo: 0, price: 36000, available: 1, recommended: 0, img: "assets/products/diamond2.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-25", name: "250 Diamond MLBB + 7 Bonus", origPrice: 82000, promoPrice: 79600, isPromo: 0, price: 82000, available: 1, recommended: 0, img: "assets/products/diamond2.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-26", name: "280 Diamond MLBB + 21 Bonus", origPrice: 95000, promoPrice: 92700, isPromo: 0, price: 95000, available: 1, recommended: 0, img: "assets/products/diamond2.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-27", name: "400 Diamond MLBB + 8 Bonus", origPrice: 128000, promoPrice: 125000, isPromo: 0, price: 128000, available: 1, recommended: 0, img: "assets/products/diamond2.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-28", name: "500 Diamond MLBB + 12 Bonus", origPrice: 162000, promoPrice: 158000, isPromo: 0, price: 162000, available: 1, recommended: 0, img: "assets/products/diamond3.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-29", name: "1000 Diamond MLBB + 50 Bonus", origPrice: 325000, promoPrice: 316000, isPromo: 0, price: 325000, available: 1, recommended: 0, img: "assets/products/diamond3.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-30", name: "First Top Up 50 + 50 Diamond MLBB", origPrice: 20000, promoPrice: 16000, isPromo: 1, price: 16000, available: 1, recommended: 0, img: "assets/products/diamond2.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-31", name: "First Top Up 150 + 150 Diamond MLBB", origPrice: 50000, promoPrice: 48000, isPromo: 0, price: 50000, available: 1, recommended: 0, img: "assets/products/diamond2.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-32", name: "First Top Up 250 + 250 Diamond MLBB", origPrice: 84000, promoPrice: 82000, isPromo: 0, price: 84000, available: 1, recommended: 0, img: "assets/products/diamond3.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-33", name: "First Top Up 500 + 500 Diamond MLBB", origPrice: 170000, promoPrice: 165000, isPromo: 0, price: 170000, available: 1, recommended: 0, img: "assets/products/diamond3.jpg", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-34", name: "Weekly Elite Bundle MLBB", origPrice: 17500, promoPrice: 16900, isPromo: 0, price: 17500, available: 1, recommended: 0, img: "assets/products/weekdiamond.png", game: "Mobile Legend Bang Bang" },
    { id: "078215726y-35", name: "Monthly Epic Bundle MLBB", origPrice: 86000, promoPrice: 84000, isPromo: 0, price: 86000, available: 1, recommended: 0, img: "assets/products/monthmlbb.webp", game: "Mobile Legend Bang Bang" },

    { id: "078215726y-37", name: "Top Up 1000 Robux | Roblox", origPrice: 210000, promoPrice: 160000, isPromo: 1, price: 160000, available: 1, recommended: 0, img: "assets/products/robux.jpg", game: "Roblox" },
    { id: "078215726y-39", name: "Top Up 1500 Robux | Roblox", origPrice: 240000, promoPrice: 230000, isPromo: 0, price: 240000, available: 1, recommended: 0, img: "assets/products/robux.jpg", game: "Roblox" },
    { id: "078215726y-38", name: "Top Up 2000 Robux | Roblox", origPrice: 320000, promoPrice: 305000, isPromo: 0, price: 320000, available: 1, recommended: 0, img: "assets/products/robux.jpg", game: "Roblox" },
    { id: "078215726y-40", name: "Top Up 5000 Robux | Roblox", origPrice: 800000, promoPrice: 760000, isPromo: 0, price: 800000, available: 1, recommended: 0, img: "assets/products/robux.jpg", game: "Roblox" },
    { id: "078215726y-41", name: "Top Up 10000 Robux | Roblox", origPrice: 1599000, promoPrice: 1550000, isPromo: 0, price: 1599000, available: 1, recommended: 0, img: "assets/products/robux.jpg", game: "Roblox" },

    { id: "078215726y-42", name: "Valorant | 475 VPoint", origPrice: 56000, promoPrice: 53000, isPromo: 0, price: 56000, available: 1, recommended: 0, img: "assets/products/valo.jpg", game: "Valorant" },
    { id: "078215726y-43", name: "Valorant | 1000 VPoint", origPrice: 108000, promoPrice: 105000, isPromo: 0, price: 108000, available: 1, recommended: 0, img: "assets/products/valo.jpg", game: "Valorant" },
    { id: "078215726y-44", name: "Valorant | 1475 VPoint", origPrice: 160000, promoPrice: 157000, isPromo: 0, price: 160000, available: 1, recommended: 0, img: "assets/products/valo.jpg", game: "Valorant" },
    { id: "078215726y-45", name: "Valorant | 2050 VPoint", origPrice: 210000, promoPrice: 209000, isPromo: 0, price: 210000, available: 1, recommended: 0, img: "assets/products/valo.jpg", game: "Valorant" },
    { id: "078215726y-46", name: "Valorant | 2525 VPoint", origPrice: 265000, promoPrice: 263000, isPromo: 0, price: 265000, available: 1, recommended: 0, img: "assets/products/valo.jpg", game: "Valorant" },
    { id: "078215726y-47", name: "Valorant | 3050 VPoint", origPrice: 324000, promoPrice: 315000, isPromo: 0, price: 324000, available: 1, recommended: 0, img: "assets/products/valo.jpg", game: "Valorant" }
];

let allTopUpProducts = [...FALLBACK_TOPUP_PRODUCTS];
let activeGame = "Mobile Legend Bang Bang";
let selectedItem = null;

const formatRupiah = (angka) => {
    return "Rp " + Number(angka).toLocaleString("id-ID");
};

// Render Form Input Akun Berdasarkan Game
function renderAccountForm(game) {
    const titleEl = document.getElementById("account-form-title");
    const container = document.getElementById("account-form-container");

    if (game === "Mobile Legend Bang Bang") {
        titleEl.textContent = "Masukkan Data Akun Mobile Legends";
        container.innerHTML = `
            <div class="jd-form-row">
                <div class="jd-form-group">
                    <label for="ml-userid">User ID *</label>
                    <input type="text" id="ml-userid" class="jd-input" placeholder="Contoh: 123456789">
                </div>
                <div class="jd-form-group">
                    <label for="ml-zoneid">Zone ID / Server *</label>
                    <input type="text" id="ml-zoneid" class="jd-input" placeholder="Contoh: 1234">
                </div>
            </div>
            <div class="jd-form-group">
                <label for="ml-nick">Nickname In-Game (Opsional)</label>
                <input type="text" id="ml-nick" class="jd-input" placeholder="Contoh: Jaydream">
            </div>
            <p class="jd-helper-text">💡 Untuk melihat User ID & Zone ID, buka profil MLBB kamu dan lihat angka di bawah foto profil (Contoh: 12345678 (1234)).</p>
        `;
    } else if (game === "Roblox") {
        titleEl.textContent = "Masukkan Data Login Akun Roblox (Via Login)";
        container.innerHTML = `
            <div class="jd-form-row">
                <div class="jd-form-group">
                    <label for="rbx-username">Email / Username Roblox *</label>
                    <input type="text" id="rbx-username" class="jd-input" placeholder="Masukkan Username / Email Roblox">
                </div>
                <div class="jd-form-group">
                    <label for="rbx-password">Password Akun Roblox *</label>
                    <input type="password" id="rbx-password" class="jd-input" placeholder="Masukkan Password Roblox">
                </div>
            </div>
            <div class="jd-form-group">
                <label for="rbx-note">Backup Code 2-Step Verification / Catatan (Opsional)</label>
                <input type="text" id="rbx-note" class="jd-input" placeholder="Isi kode backup 2FA jika verifikasi 2 langkah aktif">
            </div>
            <p class="jd-helper-text">🔒 Top Up Robux menggunakan metode <strong>Login Top Up</strong>. Pastikan password benar dan siapkan kode verifikasi 2 langkah agar proses cepat.</p>
        `;
    } else if (game === "Valorant") {
        titleEl.textContent = "Masukkan Riot ID & Tagline Valorant";
        container.innerHTML = `
            <div class="jd-form-row">
                <div class="jd-form-group">
                    <label for="valo-riotid">Riot ID (Username In-Game) *</label>
                    <input type="text" id="valo-riotid" class="jd-input" placeholder="Contoh: Jaydream">
                </div>
                <div class="jd-form-group">
                    <label for="valo-tag">Tagline (Tanpa atau Dengan #) *</label>
                    <input type="text" id="valo-tag" class="jd-input" placeholder="Contoh: #ID1">
                </div>
            </div>
            <p class="jd-helper-text">💡 Cek Riot ID dan Tagline kamu di dalam client Valorant (Contoh format lengkap: <strong>Jaydream#ID1</strong>).</p>
        `;
    }
}

// Render Daftar Produk Top Up
function renderTopUpItems(game) {
    const grid = document.getElementById("topup-items-grid");
    const items = allTopUpProducts.filter(
        (p) => p.game.toLowerCase() === game.toLowerCase() && p.available === 1
    );

    if (items.length === 0) {
        grid.innerHTML = `<p style="color:#94a3b8;">Produk untuk kategori ini sedang kosong.</p>`;
        return;
    }

    grid.innerHTML = items.map((item) => {
        const isSelected = selectedItem && selectedItem.id === item.id ? "selected" : "";
        let badgeHtml = "";
        if (item.recommended === 1) {
            badgeHtml = `<span class="jd-item-badge best">Best Seller</span>`;
        } else if (item.isPromo === 1) {
            badgeHtml = `<span class="jd-item-badge">Promo</span>`;
        }

        const strikeHtml = item.isPromo === 1 && item.origPrice > item.price
            ? `<span class="jd-price-strike">${formatRupiah(item.origPrice)}</span>`
            : "";

        return `
            <div class="jd-item-card ${isSelected}" data-id="${item.id}">
                ${badgeHtml}
                <div class="jd-item-top">
                    <img src="${item.img}" alt="${item.name}" onerror="this.src='assets/logo.png'">
                    <div class="jd-item-name">${item.name}</div>
                </div>
                <div class="jd-item-prices">
                    <span class="jd-price-final">${formatRupiah(item.price)}</span>
                    ${strikeHtml}
                </div>
            </div>
        `;
    }).join("");

    // Event klik pilih nominal
    document.querySelectorAll(".jd-item-card").forEach((card) => {
        card.addEventListener("click", () => {
            const id = card.getAttribute("data-id");
            selectedItem = allTopUpProducts.find((p) => p.id === id) || null;
            document.querySelectorAll(".jd-item-card").forEach((c) => c.classList.remove("selected"));
            card.classList.add("selected");
            updateSummary();
        });
    });
}

function updateSummary() {
    document.getElementById("summary-game").textContent = activeGame;
    document.getElementById("summary-item").textContent = selectedItem ? selectedItem.name : "- Belum dipilih -";
    document.getElementById("summary-price").textContent = selectedItem ? formatRupiah(selectedItem.price) : "Rp 0";
    document.getElementById("topup-error-msg").textContent = "";
}

// Ambil Data Live dari Google Spreadsheet
async function fetchLiveSpreadsheetProducts() {
    try {
        const res = await fetch(SHEET_GVIZ_URL);
        const text = await res.text();
        const jsonStr = text.substring(text.indexOf("{"), text.lastIndexOf("}") + 1);
        const data = JSON.parse(jsonStr);
        const rows = data.table.rows;

        const parsed = [];
        rows.forEach((r) => {
            const c = r.c;
            if (!c) return;
            const name = c[1]?.v ? String(c[1].v).trim() : "";
            const typeItem = c[12]?.v ? String(c[12].v).trim() : "";
            const gameType = c[14]?.v ? String(c[14].v).trim() : "";

            if (name && typeItem.toLowerCase() === "top up" && gameType) {
                const origPrice = Number(c[3]?.v || 0);
                const promoPrice = Number(c[4]?.v || 0);
                const isPromo = Number(c[5]?.v || 0);
                const finalPrice = Number(c[6]?.v || (isPromo === 1 ? promoPrice : origPrice));
                const available = Number(c[7]?.v ?? 1);
                const id = c[8]?.v ? String(c[8].v).trim() : name;
                const recommended = Number(c[9]?.v || 0);
                const img = c[11]?.v ? String(c[11].v).trim().replace(/\\/g, "/") : "assets/logo.png";

                parsed.push({
                    id,
                    name,
                    origPrice,
                    promoPrice,
                    isPromo,
                    price: finalPrice,
                    available,
                    recommended,
                    img,
                    game: gameType
                });
            }
        });

        if (parsed.length > 0) {
            allTopUpProducts = parsed;
            renderTopUpItems(activeGame);
        }
    } catch (err) {
        // Jika gagal fetch karena CORS/jaringan, otomatis menggunakan FALLBACK_TOPUP_PRODUCTS
        console.log("Menggunakan data produk bawaan spreadsheet:", err.message);
    }
}

// Validasi & Kirim Pesanan ke WhatsApp
function handleOrderWhatsApp() {
    const errEl = document.getElementById("topup-error-msg");
    errEl.textContent = "";

    if (!selectedItem) {
        errEl.textContent = "⚠️ Silakan pilih nominal Top Up terlebih dahulu!";
        return;
    }

    let accountDetailsText = "";

    if (activeGame === "Mobile Legend Bang Bang") {
        const userId = document.getElementById("ml-userid")?.value.trim();
        const zoneId = document.getElementById("ml-zoneid")?.value.trim();
        const nick = document.getElementById("ml-nick")?.value.trim();

        if (!userId || !zoneId) {
            errEl.textContent = "⚠️ Harap isi User ID dan Zone ID Mobile Legends kamu!";
            return;
        }
        accountDetailsText = `*User ID:* ${userId}\n*Zone ID:* (${zoneId})\n*Nickname:* ${nick || "-"}`;
    } else if (activeGame === "Roblox") {
        const user = document.getElementById("rbx-username")?.value.trim();
        const pass = document.getElementById("rbx-password")?.value.trim();
        const note = document.getElementById("rbx-note")?.value.trim();

        if (!user || !pass) {
            errEl.textContent = "⚠️ Harap isi Email/Username dan Password akun Roblox kamu!";
            return;
        }
        accountDetailsText = `*Metode:* Login Top Up\n*Username/Email:* ${user}\n*Password:* ${pass}\n*Catatan/2FA:* ${note || "-"}`;
    } else if (activeGame === "Valorant") {
        const riotId = document.getElementById("valo-riotid")?.value.trim();
        const tag = document.getElementById("valo-tag")?.value.trim();

        if (!riotId || !tag) {
            errEl.textContent = "⚠️ Harap isi Riot ID dan Tagline Valorant kamu!";
            return;
        }
        const cleanTag = tag.startsWith("#") ? tag : `#${tag}`;
        accountDetailsText = `*Riot ID:* ${riotId}${cleanTag}`;
    }

    const buyerWa = document.getElementById("buyer-wa")?.value.trim();

    const message = 
`Halo Admin *JaydreamStore*, aku mau order *Top Up Game*! 🎮

*DETAIL PESANAN:*
• *Game:* ${activeGame}
• *Item:* ${selectedItem.name}
• *ID Produk:* ${selectedItem.id}
• *Total Harga:* ${formatRupiah(selectedItem.price)}

*DATA AKUN:*
${accountDetailsText}
${buyerWa ? `\n*No. WA Pembeli:* ${buyerWa}` : ""}

Mohon diproses ya kak, terima kasih! 🙏`;

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
    renderAccountForm(activeGame);
    renderTopUpItems(activeGame);
    updateSummary();
    fetchLiveSpreadsheetProducts();

    // Event ganti tab kategori game
    document.querySelectorAll(".jd-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".jd-tab-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeGame = btn.getAttribute("data-game");
            selectedItem = null;
            renderAccountForm(activeGame);
            renderTopUpItems(activeGame);
            updateSummary();
        });
    });

    document.getElementById("btn-order-topup").addEventListener("click", handleOrderWhatsApp);
});