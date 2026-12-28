JaydreamStore Christmas Edition — Frontend only

Cara pakai:
1. Salin isi folder ini ke folder frontend di proyekmu.
2. Untuk banner popup Home, simpan foto Natal sebagai assets/christmas-banner.jpg.
   Sampai foto itu tersedia, popup memakai assets/Iklanbanner.jpg sebagai fallback.
3. Awan putih dengan parallax ada di Store, About Us, Jasa/Joki, dan Forum.
4. Hutan dan rusa di Home menjadi latar tetap yang tipis, sementara salju jatuh di semua halaman.
5. Buka index.html untuk Home atau forum.html untuk halaman Forum Coming Soon.

Perubahan hanya ada di frontend. Backend tidak disertakan dalam paket ini.
Parallax source switch:
- Buka js/cloud-parallax.js.
- Ubah const PARALLAX_ENABLED = true menjadi false untuk menampilkan awan statis.
- Pengaturan ini hanya ada di source code, tidak ada tombol toggle di website.
