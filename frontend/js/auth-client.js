
const API_BASE = "https://api.jaydream.store";

let csrfToken = null;

async function authRequest(endpoint, options = {}) {
    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    if (csrfToken) {
        headers["X-CSRF-TOKEN"] = csrfToken;
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers,
        credentials: "include",
        cache: "no-store"
    });

    let result;

    try {
        result = await response.json();
    } catch {
        throw new Error("Server memberikan respons yang tidak valid.");
    }

    if (!response.ok || result.success === false) {
    const error = new Error(
        result.message || "Terjadi kesalahan."
    );

    error.status = response.status;
    throw error;
}

    if (result.csrf_token) {
        csrfToken = result.csrf_token;
    }

    return result;
    
}

window.JDAuth = {
    async login(email, password) {
        return authRequest("/login", {
            method: "POST",
            body: JSON.stringify({ email, password })
        });
    },

    async register(email, password, metadata = {}) {
        return authRequest("/register", {
            method: "POST",
            body: JSON.stringify({
                email,
                password,
                username: metadata.username
            })
        });
    },

    async me() {
        try {
            const result = await authRequest("/me", {
                method: "GET"
            });

            return result.user;
        } catch (error) {
            if (error.status === 401) return null;
            throw error;
        }
    },

    async logout() {
        const result = await authRequest("/logout", {
            method: "POST"
        });

        csrfToken = null;
        return result;
    }
};

document.addEventListener("DOMContentLoaded", async () => {
    const authBtn = document.querySelector(
        "#nav-auth-btn, #login-btn, .btn-auth, a[href*='login.html']"
    );

    try {
        const user = await JDAuth.me();

        if (!authBtn) return;

        if (user) {
            authBtn.textContent = "Dashboard";
            authBtn.href = "dashboard.html";
        } else {
            authBtn.textContent = "Login";
            authBtn.href = "login.html";
        }
    } catch (error) {
        console.error("Auth check error:", error);
    }
});
