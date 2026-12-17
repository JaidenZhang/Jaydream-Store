
const loginForm = document.getElementById("account-form");

loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const form = event.currentTarget;
    const button = form.querySelector("button");
    const status = document.getElementById("account-status");

    if (!form.reportValidity() || button.disabled) return;

    button.disabled = true;
    status.textContent = "Memproses login...";

    try {
        const formData = new FormData(form);

        await JDAuth.login(
            formData.get("email"),
            formData.get("password")
        );

        location.replace("dashboard.html");

    } catch (error) {
        status.textContent = error.message;
    } finally {
        button.disabled = false;
    }
});

if (new URLSearchParams(location.search).get("registered")) {
    document.getElementById("account-status").textContent =
        "Akun berhasil dibuat. Silakan login.";
}
