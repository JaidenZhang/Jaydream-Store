// js/auth-client.js

window.JDAuth = {
    /**
     * Login user menggunakan email dan password
     */
    async login(email, password) {
        const { data, error } = await window.supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });
        if (error) throw error;
        return data;
    },

    /**
     * Registrasi user baru
     * Metadata tambahan (seperti username) akan otomatis ditangkap oleh trigger SQL handle_new_user()
     */
    async register(email, password, metadata = {}) {
        const { data, error } = await window.supabaseClient.auth.signUp({
            email: email,
            password: password,
            options: {
                data: metadata
            }
        });
        if (error) throw error;
        return data;
    },

    /**
     * Logout user dan hapus session aktif
     */
    async logout() {
        const { error } = await window.supabaseClient.auth.signOut();
        if (error) throw error;
        return true;
    },

    /**
     * Ambil data user yang sedang login saat ini
     */
    async me() {
        const { data: { user }, error } = await window.supabaseClient.auth.getUser();
        if (error || !user) return null;
        return user;
    }
};

// Pengecekan otomatis status login saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', async () => {
    if (!window.supabaseClient) return;

    try {
        const { data: { user } } = await window.supabaseClient.auth.getUser();

        // Cari elemen tombol login di navbar (sesuaikan selector ID/class jika ada yang spesifik di HTML kamu)
        const authBtn = document.querySelector('#nav-auth-btn, #login-btn, .btn-auth, a[href*="login.html"]');

        if (user && authBtn) {
            authBtn.textContent = 'Dashboard';
            authBtn.href = 'dashboard.html';
        } else if (!user && authBtn) {
            authBtn.textContent = 'Login';
            authBtn.href = 'login.html';
        }
    } catch (err) {
        console.error('Gagal memeriksa sesi pengguna:', err);
    }
});