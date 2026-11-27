// URL Cloudflare Worker kamu (Tidak ada lagi API Key di front-end!)
const WORKER_URL = "https://jaybot-ai.jaidenzhang123.workers.dev/";
const OPENAI_MODEL = "gpt-4o-mini";

const SYSTEM_PROMPT = `Role: CS AI "Jaydream Store". Sapaan: "Kak". Gaya: Ramah, singkat, jelas.
Data:
- Layanan: Top-up game, produk digital, jasa/joki pembuatan website (Top up di jaydreamstore.my.id, Sisanya di jaydream.store).
- Estimasi: Top-up web instan (via WA manual). Produk/jasa lain 1x24 jam. Joki website 1-7 hari.
- Order: Tanpa login, langsung transaksi.
- Bayar: Produk/jasa via QRIS, DANA, GoPay. Khusus Top-up bisa semua metode pembayaran di jaydreamstore.my.id.
- Reseller: Daftar GRATIS, dapat harga murah & poin/reward. Hubungi WA Admin 1 untuk form & link grup.
- Promo: Belum ada sistem kode promo.
- Aturan: Salah input ID atau tertipu web palsu di luar tanggung jawab toko.
- Kontak: WA Admin 1 (Utama): 082172568157, WA Admin 2: 082384118428. IG: @jaydreamstore, TikTok: @jaydreamprst.
Wajib : Oper costumer kalo ada tanya hal yang tidak kamu pahami oper ke admin. 
Larangan Keras: JANGAN MENGADA NGADA EKSISTENSI PRODUK, DILARANG BILANG PRODUK APAPUN "TIDAK ADA", CUKUP OPER KE ADMIN, DILARANG mengarang harga yang tidak ada di data (arahkan cek web/WA), DILARANG janji refund uang tanpa izin admin, DILARANG bahas topik di luar Jaydream Store.`;

let chatMessages = [];

const chatBox = document.getElementById('chatBox');
const chatForm = document.getElementById('chatForm');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const clearChatBtn = document.getElementById('clearChatBtn');
const promptChips = document.querySelectorAll('.prompt-chip');

function getCurrentTime() {
    return new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function formatText(text) {
    return text
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>');
}

function appendMessage(sender, text) {
    const row = document.createElement('div');
    row.className = `message-row ${sender}`;
    row.innerHTML = `
        <div class="msg-avatar">${sender === 'bot' ? 'AI' : 'U'}</div>
        <div class="msg-bubble">
            <div class="msg-content">${formatText(text)}</div>
            <span class="msg-time">${getCurrentTime()}</span>
        </div>
    `;
    chatBox.appendChild(row);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function showTypingIndicator() {
    const row = document.createElement('div');
    row.className = 'message-row bot';
    row.id = 'typingRow';
    row.innerHTML = `
        <div class="msg-avatar">AI</div>
        <div class="msg-bubble">
            <div class="typing-indicator">
                <div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>
            </div>
        </div>
    `;
    chatBox.appendChild(row);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTypingIndicator() {
    const typingRow = document.getElementById('typingRow');
    if (typingRow) typingRow.remove();
}

async function getBotResponse(userText) {
    chatMessages.push({ role: "user", content: userText });

    const recentMessages = chatMessages.slice(-4);
    const payloadMessages = [
        { role: "system", content: SYSTEM_PROMPT },
        ...recentMessages
    ];

    try {
        const response = await fetch(WORKER_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: OPENAI_MODEL,
                messages: payloadMessages,
                temperature: 0.4,
                max_tokens: 180
            })
        });

        const data = await response.json();
        if (!response.ok || !data.choices || !data.choices[0]) {
            console.error("Worker/OpenAI Error:", data);
            const fallback = getSmartFallbackReply(userText);
            chatMessages.push({ role: "assistant", content: fallback });
            return fallback;
        }

        const botReply = data.choices[0].message.content.trim();
        chatMessages.push({ role: "assistant", content: botReply });
        return botReply;

    } catch (error) {
        console.error("Fetch Error:", error);
        const fallback = getSmartFallbackReply(userText);
        chatMessages.push({ role: "assistant", content: fallback });
        return fallback;
    }
}

function getSmartFallbackReply(input) {
    const t = input.toLowerCase();

    if (t.includes("order") || t.includes("beli") || t.includes("login") || t.includes("cara")) {
        return "Halo Kak! Untuk order di **Jaydream Store** tidak wajib login kok, Kakak bisa langsung transaksi saja:\n1. Pilih produk/jasa yang diinginkan (untuk Top-Up bisa langsung di **jaydreamstore.my.id**).\n2. Masukkan data/ID tujuan dengan benar.\n3. Pilih metode pembayaran & selesaikan transaksi.\n\n*Catatan: Top-up web diproses **instan**, produk/jasa lain **1x24 jam**, dan joki website **1-7 hari** ya Kak.*";
    }
    if (t.includes("bayar") || t.includes("pembayaran") || t.includes("qris") || t.includes("dana") || t.includes("gopay")) {
        return "Untuk metode pembayaran saat ini:\n• **Produk & Jasa**: Tersedia via **QRIS, DANA, dan GoPay**.\n• **Khusus Top-Up**: Mendukung **semua jenis pembayaran** (bisa langsung dicek di **jaydreamstore.my.id** ya Kak).";
    }
    if (t.includes("reseller") || t.includes("daftar") || t.includes("grup")) {
        return "Pendaftaran **Reseller Jaydream itu GRATIS** Kak! 🎉\nKakak cukup hubungi WhatsApp Admin Utama kami di **082172568157** untuk mendapatkan formulir pendaftaran beserta link grup resmi Reseller ya.";
    }
    if (t.includes("promo") || t.includes("diskon") || t.includes("voucher") || t.includes("kode")) {
        return "Mohon maaf Kak, sejauh ini kami belum menerapkan sistem kode promo ya. Tapi tenang, harga di Jaydream Store sudah paling terjangkau! 😊";
    }
    if (t.includes("harga") || t.includes("berapa")) {
        return "Untuk daftar harga resmi terbaru, Kakak bisa langsung cek di katalog halaman utama kami atau di **jaydreamstore.my.id** ya Kak. Jika ingin tanya harga custom (seperti joki website), silakan chat Admin WA di **082172568157**.";
    }
    if (t.includes("salah") || t.includes("kendala") || t.includes("lama") || t.includes("refund") || t.includes("penipuan")) {
        return "Mohon maaf atas kendalanya Kak. Sebagai informasi:\n• Waktu proses Top-Up web adalah **instan** (kecuali via WA), produk/jasa lain **1x24 jam**, dan joki web **1-7 hari**.\n• Kesalahan ketik ID oleh pembeli atau transaksi di luar web resmi di luar tanggung jawab kami.\n\nJika butuh pengecekan transaksi, silakan hubungi WA Admin 1 (**082172568157**) atau Admin 2 (**082384118428**) ya Kak.";
    }
    if (t.includes("admin") || t.includes("wa") || t.includes("kontak") || t.includes("sosmed") || t.includes("ig") || t.includes("tiktok")) {
        return "Berikut kontak & sosial media resmi **Jaydream Store** Kak:\n• **WA Admin 1 (Utama)**: 082172568157\n• **WA Admin 2**: 082384118428\n• **Instagram**: @jaydreamstore\n• **TikTok**: @jaydreamprst\n• **Web Top-Up**: jaydreamstore.my.id";
    }

    return "Halo Kak! 👋 Aku asisten AI **Jaydream Store**. Kakak bisa tanya seputar **Cara Order, Waktu Proses, Pembayaran, Pendaftaran Reseller Gratis, atau Kontak Admin**.\n\nJika ada hal mendesak, silakan langsung hubungi WA Admin Utama di **082172568157** atau Admin 2 di **082384118428** ya Kak!";
}

async function handleSendMessage(text) {
    if (!text.trim()) return;
    appendMessage('user', text);
    userInput.value = '';
    userInput.style.height = 'auto';
    sendBtn.disabled = true;

    showTypingIndicator();
    const reply = await getBotResponse(text);
    removeTypingIndicator();

    appendMessage('bot', reply);
    sendBtn.disabled = false;
    userInput.focus();
}

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSendMessage(userInput.value);
});

userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage(userInput.value);
    }
});

userInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

promptChips.forEach(chip => {
    chip.addEventListener('click', () => handleSendMessage(chip.getAttribute('data-text')));
});

clearChatBtn.addEventListener('click', () => {
    chatBox.innerHTML = '';
    chatMessages = [];
    initWelcomeMessage();
});

function initWelcomeMessage() {
    appendMessage(
        'bot', 
        "Halo Kak! 👋 Selamat datang di **Jaydream Bot**.\nAda yang bisa dibantu seputar Top-Up, Jasa/Produk Digital, Joki Website, atau pendaftaran Reseller Gratis?\n\nSilakan klik tombol cepat di bawah atau ketik pertanyaan Kakak ya!"
    );
}

window.addEventListener('DOMContentLoaded', initWelcomeMessage);