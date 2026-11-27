// js/auth-config.js

const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co'; // Ganti dengan Project URL Supabase kamu
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // Ganti dengan Anon Public Key Supabase kamu

// Pastikan CDN Supabase sudah ter-load sebelum menginisialisasi client
if (typeof supabase !== 'undefined') {
    window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
    console.error('Library Supabase belum dimuat! Pastikan tag script CDN Supabase sudah dipasang di HTML.');
}