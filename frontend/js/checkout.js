const params = new URLSearchParams(window.location.search);
const id = String(params.get("id"));
const qty = Number(params.get("qty")) || 1;

const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQDNQ770MsRwOySzRRpwrLjf91t_Dx_WWyLlEym52l2vMfbqev-PZv5HXN0FTVsnPidDRecNVCQBIqg/pub?gid=0&single=true&output=csv";
// Isi dengan published CSV URL untuk sheet promo (header: No,Kode,Status,Diskon).
const PROMO_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRuHcf9kkWhx7df6TET1cz6zSsOWMqp28SwNmb-BmLhp_TEK-5tMCkpkwiEmKkOaS50-LNx1lUgzhHG/pub?gid=0&single=true&output=csv";
const METODE_LABEL = { qris: "QRIS", gopay: "GoPay", dana: "DANA" };

let currentProduct = null;
let totalTransfer = 0;
let selectedMethod = null;
let checkoutBaseTotal = 0;
let checkoutUniqueCode = 0;
let appliedPromo = null;
let promoCheckVersion = 0;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("pay-button").addEventListener("click", payNow);
    document.getElementById("confirm-qris-btn").addEventListener("click", confirmQris);
    document.getElementById("apply-promo-btn").addEventListener("click", applyPromoCode);
    document.getElementById("promo-code-input").addEventListener("input", onPromoInputChange);
    document.getElementById("promo-code-input").addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            applyPromoCode();
        }
    });
    document.querySelectorAll('input[name="metode"]').forEach(radio => {
        radio.addEventListener("change", onMethodChange);
    });
    setupQrisModal();
    loadCheckoutData();
});

async function loadCheckoutData() {
    try {
        const response = await fetch(SHEET_CSV_URL, { cache: "no-store" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const csvText = await response.text();
        const products = parseCSV(csvText).map(normalizeProduct).filter(p => p.id && p.name);

        currentProduct = products.find(item => String(item.id) === id);

        if (!currentProduct) {
            alert("Produk tidak ditemukan.");
            window.location.href = 'store.html';
            return;
        }

        renderCheckoutUI();

    } catch (error) {
        console.error("Gagal memuat produk:", error);
        alert("Gagal memuat produk. Periksa koneksi internet.");
    }
}

function renderCheckoutUI() {
    // Basic Details
    document.getElementById("checkout-image").src = currentProduct.image || "assets/logo.png";
    document.getElementById("checkout-name").textContent = currentProduct.name;
    document.getElementById("checkout-category").textContent = "Kategori : " + currentProduct.category;
    document.getElementById("checkout-price").textContent = formatRupiah(currentProduct.price);
    document.getElementById("checkout-qty").textContent = `Kuantitas: ${qty}`;

    // Summary
    checkoutBaseTotal = currentProduct.price * qty;
    document.getElementById("summary-qty-count").textContent = qty;
    document.getElementById("summary-price").textContent = formatRupiah(checkoutBaseTotal);

    const emailBox = document.getElementById("email-box");
    const emailNote = document.getElementById("email-note");
    const paymentBox = document.getElementById("payment-box");

    if (currentProduct.category === "Top Up") {
        emailBox.style.display = "none";
        paymentBox.style.display = "none";
        document.getElementById("row-kode-unik").style.display = "none";
    } else {
        emailBox.style.display = "block";
        paymentBox.style.display = "block";

        if (currentProduct.category === "Preset") {
            emailNote.textContent = "* Produk Preset akan dikirim otomatis ke email ini setelah pembayaran terdeteksi.";
        } else {
            emailNote.textContent = "* Produk Premium akan dikirim dalam 1x24 jam ke email ini setelah pembayaran terdeteksi.";
        }

        // Kode unik (ambil angka dari ID, atau acak 1-999 kalau tidak ada)
        checkoutUniqueCode = parseInt(String(currentProduct.id).replace(/\D/g, ""), 10);
        if (isNaN(checkoutUniqueCode) || checkoutUniqueCode === 0) {
            checkoutUniqueCode = Math.floor(Math.random() * 999) + 1;
        }

        // Maksimal 3 digit
        checkoutUniqueCode %= 1000;
        if (checkoutUniqueCode === 0) checkoutUniqueCode = 1;

        document.getElementById("row-kode-unik").style.display = "flex";
        document.getElementById("summary-unique-code").textContent = `+ ${formatRupiah(checkoutUniqueCode)}`;
    }

    updateCheckoutTotal();
    updatePayButton();
    document.getElementById("pay-button").disabled = false;
}

function updateCheckoutTotal() {
    const promoDiscount = appliedPromo ? calculatePromoDiscount(appliedPromo, checkoutBaseTotal) : 0;
    const discountRow = document.getElementById("row-promo-discount");

    discountRow.style.display = promoDiscount > 0 ? "flex" : "none";
    document.getElementById("summary-promo-discount").textContent = `- ${formatRupiah(promoDiscount)}`;

    totalTransfer = Math.max(0, checkoutBaseTotal - promoDiscount + checkoutUniqueCode);
    document.getElementById("summary-total").textContent = formatRupiah(totalTransfer);
}

function onPromoInputChange() {
    promoCheckVersion++;
    const inputCode = normalizePromoCode(document.getElementById("promo-code-input").value);
    if (appliedPromo && inputCode !== appliedPromo.code) {
        appliedPromo = null;
        updateCheckoutTotal();
        setPromoStatus("");
    }
}

async function applyPromoCode() {
    const input = document.getElementById("promo-code-input");
    const button = document.getElementById("apply-promo-btn");
    const code = normalizePromoCode(input.value);
    const requestVersion = ++promoCheckVersion;

    if (!code) {
        setPromoStatus("Masukkan kode promo terlebih dahulu.", "is-error");
        input.focus();
        return;
    }
    if (!PROMO_CSV_URL || PROMO_CSV_URL.includes("PASTE_PUBLISHED_PROMO_CSV_URL_HERE")) {
        setPromoStatus("Pengecekan promo belum tersedia. URL CSV promo belum dipasang.", "is-error");
        return;
    }

    // Minta hasil terbaru dari spreadsheet setiap kali tombol Gunakan ditekan.
    appliedPromo = null;
    updateCheckoutTotal();
    input.value = code;
    button.disabled = true;
    button.textContent = "Mengecek...";
    setPromoStatus("Sedang mengecek kode promo...", "");

    try {
        const response = await fetch(PROMO_CSV_URL, { cache: "no-store" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const rows = parseCSV(await response.text());
        if (!rows.length || !("kode" in rows[0]) || !("status" in rows[0])) {
            throw new Error("Format CSV promo tidak sesuai");
        }

        if (requestVersion !== promoCheckVersion) return;
        const promoRow = rows.find(row => normalizePromoCode(row.kode) === code);
        if (!promoRow) {
            appliedPromo = null;
            updateCheckoutTotal();
            setPromoStatus("Kode promo tidak valid.", "is-invalid");
            return;
        }

        const status = String(promoRow.status || "").trim().toLowerCase();
        if (status === "expired") {
            appliedPromo = null;
            updateCheckoutTotal();
            setPromoStatus("Kode promo ini sudah expired.", "is-expired");
            return;
        }
        if (status !== "active") {
            appliedPromo = null;
            updateCheckoutTotal();
            setPromoStatus("Status kode promo belum aktif.", "is-invalid");
            return;
        }

        const discount = parsePromoDiscount(promoRow.diskon);
        if (!discount) {
            appliedPromo = null;
            updateCheckoutTotal();
            setPromoStatus("Kode promo aktif, tapi nilai Diskon di spreadsheet belum valid.", "is-error");
            return;
        }

        appliedPromo = { code, discountType: discount.type, discountValue: discount.value };
        updateCheckoutTotal();
        const discountAmount = calculatePromoDiscount(appliedPromo, checkoutBaseTotal);
        setPromoStatus(
            discountAmount > 0
                ? `Kode promo aktif. Diskon ${formatRupiah(discountAmount)} berhasil dipakai.`
                : "Kode promo aktif, tetapi nilai diskonnya Rp0.",
            "is-success"
        );
    } catch (error) {
        if (requestVersion !== promoCheckVersion) return;
        console.error("Gagal mengecek kode promo:", error);
        setPromoStatus("Tidak bisa mengecek promo saat ini. Coba lagi nanti.", "is-error");
    } finally {
        button.disabled = false;
        button.textContent = "Gunakan";
    }
}

function normalizePromoCode(value) {
    return String(value || "").trim().toUpperCase();
}

function parsePromoDiscount(value) {
    const raw = String(value ?? "").trim();
    if (!raw) return null;

    const percentMatch = raw.match(/^(\d+(?:[.,]\d+)?)\s*%$/);
    if (percentMatch) {
        const percent = Number(percentMatch[1].replace(",", "."));
        return Number.isFinite(percent) && percent >= 0 && percent <= 100
            ? { type: "percent", value: percent }
            : null;
    }

    // Nilai tanpa tanda % dianggap nominal Rupiah, contoh 15000 atau Rp15.000.
    const amount = Number(raw.replace(/[^\d]/g, ""));
    return Number.isFinite(amount) ? { type: "amount", value: amount } : null;
}

function calculatePromoDiscount(promo, baseTotal) {
    if (!promo) return 0;
    const amount = promo.discountType === "percent"
        ? Math.round(baseTotal * promo.discountValue / 100)
        : promo.discountValue;
    return Math.min(baseTotal, Math.max(0, amount));
}

function setPromoStatus(message, state = "") {
    const status = document.getElementById("promo-code-status");
    status.textContent = message;
    status.className = `promo-code-status ${state}`.trim();
}

function updatePayButton() {
    const btn = document.getElementById("pay-button");

    if (currentProduct.category === "Top Up") {
        btn.textContent = "Pesan via WhatsApp";
        btn.style.background = "#25D366";
        return;
    }

    btn.textContent = selectedMethod
        ? `Bayar via ${METODE_LABEL[selectedMethod]}`
        : "Pilih Metode Pembayaran";
    btn.style.background = "linear-gradient(135deg, #e74c3c, #c0392b)";
}

function onMethodChange(e) {
    selectedMethod = e.target.value;

    document.querySelectorAll(".pay-option").forEach(opt => {
        opt.classList.toggle("is-selected", opt.querySelector("input").checked);
    });

    updatePayButton();
}

function payNow() {
    if (!currentProduct) return alert("Data produk belum selesai dimuat.");

    // Top Up: langsung ke WA
    if (currentProduct.category === "Top Up") {
        const promoText = appliedPromo ? ` Kode promo ${appliedPromo.code}; diskon ${formatRupiah(calculatePromoDiscount(appliedPromo, checkoutBaseTotal))}; total ${formatRupiah(totalTransfer)}.` : "";
        const text = `Halo JaydreamStore, saya mau order Top Up ${currentProduct.name} sebanyak ${qty} buah.${promoText}`;
        window.open(`https://wa.me/6282384118428?text=${encodeURIComponent(text)}`, '_blank');
        return;
    }

    // Preset / Premium: validasi email
    const waInput = document.getElementById("wa");
    const wa = waInput.value.replace(/\D/g, "");
    if (!/^(08|628)\d{7,12}$/.test(wa)) {
        alert("Mohon masukkan nomor WhatsApp yang valid (contoh: 08123456789)!");
        waInput.focus();
        return;
    }
    waInput.disabled = true;
    const emailInput = document.getElementById("email");
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Mohon masukkan alamat email yang valid!");
        emailInput.focus();
        return;
    }

    // Validasi metode pembayaran
    if (!selectedMethod) {
        alert("Pilih metode pembayaran dulu ya (QRIS, GoPay, atau DANA).");
        return;
    }

    // Kunci email & pilihan metode, lalu tampilkan instruksi
    emailInput.disabled = true;
    document.querySelectorAll('input[name="metode"]').forEach(radio => radio.disabled = true);
    document.querySelector(".pay-options").classList.add("is-locked");
    document.getElementById("pay-button").style.display = "none";
    document.getElementById("confirm-qris-btn").style.display = "block";

    showPaymentInstructions(email);
}

function showPaymentInstructions(email) {
    document.getElementById("payment-instructions").style.display = "block";

    ["qris", "gopay", "dana"].forEach(metode => {
        document.getElementById(`ins-${metode}`).style.display = metode === selectedMethod ? "block" : "none";
    });

    const deliveryText = currentProduct.category === "Preset"
        ? "dikirim secara otomatis (Instan)"
        : "dikirim dalam kurun waktu 1x24 Jam";

    // Teks dibuat dengan textContent agar aman dari karakter HTML di email
    const note = document.getElementById("qris-note");
    note.textContent = `PENTING: Produk ${currentProduct.name} akan ${deliveryText} ke email ${email}. Pastikan transfer sejumlah ${formatRupiah(totalTransfer)}!`;

    document.getElementById("ins-warning").textContent = selectedMethod === "qris"
        ? "*Sistem kami akan memverifikasi pembayaran QRIS secara otomatis. Jangan tutup halaman ini jika belum mentransfer."
        : "*Setelah transfer, tekan tombol \"Saya Sudah Transfer\" di bawah. Jangan tutup halaman ini jika belum mentransfer.";
}

// Kirim data ke Spreadsheet saat tombol "Saya Sudah Transfer" ditekan
async function confirmQris() {
    const email = document.getElementById("email").value.trim();
    const btn = document.getElementById("confirm-qris-btn");

    btn.textContent = "Mencatat Pesanan...";
    btn.disabled = true;

    const wa = document.getElementById("wa").value.replace(/\D/g, "");

    const orderData = {
        product: currentProduct.name,
        email: email,
        wa: wa,
        qty: qty,
        total: totalTransfer,
        promoCode: appliedPromo ? appliedPromo.code : "",
        promoDiscount: appliedPromo ? calculatePromoDiscount(appliedPromo, checkoutBaseTotal) : 0,
        payment: METODE_LABEL[selectedMethod]
    };

    // TODO: GANTI URL INI DENGAN URL WEB APP GOOGLE APPS SCRIPT KAMU NANTI
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx7nS_zJ4iWsa6qLfo0QGK5Zv7wO2fzYQYqEXFowha5uEHcdZhst_se50XY7qBoVw6l/exec";

    try {
        if (SCRIPT_URL !== "PASTE_URL_WEB_APP_GOOGLE_SCRIPT_DI_SINI") {
            await fetch(SCRIPT_URL, {
                method: "POST",
                // text/plain agar Google Apps Script tidak kena error CORS preflight
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(orderData)
            });
        } else {
            console.log("Simulasi (URL Apps Script belum diisi). Data yang akan dikirim:", orderData);
        }

        alert("Pesanan berhasil dicatat! Sistem sedang mengecek mutasi pembayaran. Jika transfer sesuai nominal (termasuk kode unik), produk akan dikirim ke email kamu.");
        window.location.href = 'store.html';
    } catch (error) {
        console.error("Error:", error);
        alert("Gagal mencatat pesanan. Pastikan koneksi internet lancar.");
        btn.textContent = "Saya Sudah Transfer";
        btn.disabled = false;
    }
}

// ==========================================
// MODAL QRIS (klik gambar untuk memperbesar)
// ==========================================
function setupQrisModal() {
    const modal = document.getElementById("qris-modal");
    const qrisImg = document.getElementById("qris-image");

    const openModal = () => {
        modal.hidden = false;
        document.body.style.overflow = "hidden";
    };
    const closeModal = () => {
        modal.hidden = true;
        document.body.style.overflow = "";
    };

    qrisImg.addEventListener("click", openModal);
    modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !modal.hidden) closeModal();
    });
}

// ==========================================
// UTILITY FUNCTIONS (CSV PARSER)
// ==========================================
function parseCSV(csv) {
    const rows = []; let row = []; let value = ""; let insideQuotes = false;
    for (let i = 0; i < csv.length; i++) {
        const char = csv[i], next = csv[i + 1];
        if (char === '"' && insideQuotes && next === '"') { value += '"'; i++; continue; }
        if (char === '"') { insideQuotes = !insideQuotes; continue; }
        if (char === "," && !insideQuotes) { row.push(value); value = ""; continue; }
        if ((char === "\n" || char === "\r") && !insideQuotes) {
            if (char === "\r" && next === "\n") i++;
            row.push(value); value = "";
            if (row.some(cell => cell.trim() !== "")) rows.push(row);
            row = []; continue;
        }
        value += char;
    }
    if (value !== "" || row.length) {
        row.push(value);
        if (row.some(cell => cell.trim() !== "")) rows.push(row);
    }
    if (!rows.length) return [];
    const headers = rows[0].map(h => h.replace(/^\uFEFF/, "").trim().toLowerCase().replace(/\s+/g, " "));
    return rows.slice(1).map(row => {
        const item = {};
        headers.forEach((h, index) => { item[h] = (row[index] ?? "").trim(); });
        return item;
    });
}

function normalizeProduct(row) {
    const getValue = (keys) => { for (let k of keys) if (row[k] !== undefined && row[k] !== "") return row[k]; return ""; };
    const parseNumber = (val) => {
        if (!val) return 0;
        const cleaned = String(val).replace(/rp/gi, "").replace(/[\s\.,]/g, "");
        return Number.isFinite(Number(cleaned)) ? Number(cleaned) : 0;
    };

    return {
        id: getValue(["id", "kode", "product id", "no"]),
        name: getValue(["nama produk", "nama", "product", "product name"]),
        category: getValue(["type item", "kategori", "category"]),
        price: parseNumber(getValue(["harga", "price", "harga jual"])),
        image: getValue(["foto produk", "foto", "image"]),
    };
}

function formatRupiah(value) {
    return `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
}
