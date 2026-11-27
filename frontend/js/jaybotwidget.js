(function() {
    const NOMOR_WA = "6282384118428"; 
    const PESAN_WA = "Halo Admin Jaydream, saya butuh bantuan.";
    const URL_BOT = "Jaydreambot.html";

    const style = document.createElement('style');
    style.innerHTML = `
        .jd-floating-container {
            position: fixed;
            bottom: 24px;
            left: 24px;
            z-index: 99999;
            font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        }

        .jd-fab-btn {
            width: 58px;
            height: 58px;
            border-radius: 50%;
            background: linear-gradient(135deg, #f1d263, #f6a65c);
            color: #ffffff;
            border: none;
            box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
            outline: none;
        }

        .jd-fab-btn:hover {
            transform: scale(1.08) translateY(-2px);
            box-shadow: 0 12px 25px rgba(99, 102, 241, 0.55);
        }

        .jd-fab-btn:active {
            transform: scale(0.95);
        }

        .jd-fab-btn svg {
            width: 28px;
            height: 28px;
            fill: currentColor;
            transition: transform 0.3s ease;
        }

        .jd-fab-btn.active svg {
            transform: rotate(90deg);
        }

        .jd-popup-bar {
            position: absolute;
            bottom: 74px;
            left: 0;
            background: #1e1e2e;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 16px;
            padding: 14px;
            width: 260px;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
            display: flex;
            flex-direction: column;
            gap: 10px;
            opacity: 0;
            visibility: hidden;
            transform: translateY(15px) scale(0.95);
            transform-origin: bottom left;
            transition: all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .jd-popup-bar.show {
            opacity: 1;
            visibility: visible;
            transform: translateY(0) scale(1);
        }

        .jd-popup-header {
            font-size: 12px;
            font-weight: 700;
            color: #a1a1aa;
            margin-bottom: 2px;
            padding-left: 4px;
            text-transform: uppercase;
            letter-spacing: 0.8px;
        }

        .jd-item-btn {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 14px;
            border-radius: 12px;
            border: none;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            text-decoration: none;
            color: #ffffff;
            transition: all 0.2s ease;
            width: 100%;
            box-sizing: border-box;
            text-align: left;
        }

        .jd-item-btn svg {
            width: 22px;
            height: 22px;
            flex-shrink: 0;
            fill: currentColor;
        }

        .jd-btn-wa {
            background: linear-gradient(135deg, #25D366, #128C7E);
            box-shadow: 0 4px 12px rgba(37, 211, 102, 0.25);
        }

        .jd-btn-wa:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(37, 211, 102, 0.4);
            filter: brightness(1.05);
        }

        /* Tombol Jaydream Bot */
        .jd-btn-bot {
        background: linear-gradient(135deg, #f1d263, #f6a65c);
            box-shadow: 0 4px 12px rgba(139, 92, 246, 0.25);
        }

        .jd-btn-bot:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(246, 226, 92, 0.4);
            filter: brightness(1.05);
        }

        .jd-btn-text {
            display: flex;
            flex-direction: column;
        }

        .jd-btn-sub {
            font-size: 11px;
            font-weight: 400;
            opacity: 0.85;
            margin-top: 2px;
        }
    `;
    document.head.appendChild(style);

    // 2. Buat elemen HTML Widget secara dinamis
    const container = document.createElement('div');
    container.className = 'jd-floating-container';

    const waUrl = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(PESAN_WA)}`;

    container.innerHTML = `
        <div class="jd-popup-bar" id="jdPopupBar">
            <div class="jd-popup-header">Pusat Bantuan</div>
            
            <!-- Tombol WhatsApp -->
            <button class="jd-item-btn jd-btn-wa" id="jdBtnWa">
                <svg viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.625.846 5.059 2.284 7.033l-1.494 5.467 5.605-1.47c1.908 1.242 4.185 1.97 6.605 1.97 6.627 0 12-5.373 12-12s-5.373-12-12-12z"/>
                </svg>
                <div class="jd-btn-text">
                    <span>Hubungi Admin WA</span>
                    <span class="jd-btn-sub">0823-8411-8428</span>
                </div>
            </button>

            <!-- Tombol Jaydream Bot -->
            <button class="jd-item-btn jd-btn-bot" id="jdBtnBot">
                <svg viewBox="0 0 24 24">
                    <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2M7.5 13A2.5 2.5 0 0 0 5 15.5 2.5 2.5 0 0 0 7.5 18a2.5 2.5 0 0 0 2.5-2.5A2.5 2.5 0 0 0 7.5 13m9 0a2.5 2.5 0 0 0-2.5 2.5 2.5 2.5 0 0 0 2.5 2.5 2.5 2.5 0 0 0 2.5-2.5 2.5 2.5 0 0 0-2.5-2.5z"/>
                </svg>
                <div class="jd-btn-text">
                    <span>Jaydream Bot</span>
                    <span class="jd-btn-sub">Tanya AI / Bantuan Cepat</span>
                </div>
            </button>
        </div>

        <!-- Tombol Trigger Utama -->
        <button class="jd-fab-btn" id="jdFabToggle" aria-label="Buka Kontak">
            <!-- Icon Chat Default -->
            <svg id="jdFabIcon" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12zM7 9h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z"/>
            </svg>
        </button>
    `;

    function initWidget() {
        document.body.appendChild(container);

        const fabToggle = document.getElementById('jdFabToggle');
        const popupBar = document.getElementById('jdPopupBar');
        const fabIcon = document.getElementById('jdFabIcon');
        const btnWa = document.getElementById('jdBtnWa');
        const btnBot = document.getElementById('jdBtnBot');

        const chatIconPath = "M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12zM7 9h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z";
        const closeIconPath = "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z";

        // Fungsi Buka/Tutup Pop-up
        fabToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = popupBar.classList.toggle('show');
            fabToggle.classList.toggle('active', isOpen);
            fabIcon.innerHTML = `<path d="${isOpen ? closeIconPath : chatIconPath}"/>`;
        });

        btnWa.addEventListener('click', () => {
            window.open(waUrl, '_blank');
        });

        // Klik Tombol Jaydream Bot (Buka Tab Jaydreambot.html)
        btnBot.addEventListener('click', () => {
            window.open(URL_BOT, '_blank');
        });

        // Tutup pop-up otomatis kalau user klik di luar area tombol
        document.addEventListener('click', (e) => {
            if (!container.contains(e.target) && popupBar.classList.contains('show')) {
                popupBar.classList.remove('show');
                fabToggle.classList.remove('active');
                fabIcon.innerHTML = `<path d="${chatIconPath}"/>`;
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initWidget);
    } else {
        initWidget();
    }
})();