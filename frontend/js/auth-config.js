// Development: jalankan frontend dari http://localhost:5500.
// Production: langsung arahkan ke origin API HTTPS Railway milikmu
window.JD_AUTH_API = ['localhost', '127.0.0.1'].includes(location.hostname)
  ? 'https://localhost:5000'           // URL Backend saat tes di komputer lokal
  : 'https://api.jaydream.store';     // URL Backend Railway kamu saat di-deploy// js/auth-config.js

const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co'; // Ganti dengan Project URL Supabase kamu
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // Ganti dengan Anon Public Key Supabase kamu

// Pastikan CDN Supabase sudah ter-load sebelum menginisialisasi client
if (typeof supabase !== 'undefined') {
    window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
    console.error('Library Supabase belum dimuat! Pastikan tag script CDN Supabase sudah dipasang di HTML.');
}
