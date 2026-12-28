
const registerForm = document.getElementById("account-form");

registerForm.addEventListener("submit", async event => {
    event.preventDefault();

    const form = event.currentTarget;
    const button = form.querySelector("button");
    const status = document.getElementById("account-status");

    if (!form.reportValidity() || button.disabled) return;

    button.disabled = true;
    status.textContent = "Membuat akun...";

    try {
        const formData = new FormData(form);

        await JDAuth.register(
            formData.get("email"),
            formData.get("password"),
            {
                username: formData.get("username")
            }
        );

        location.replace("login.html?registered=1");

    } catch (error) {
        status.textContent = error.message;
    } finally {
        button.disabled = false;
    }
});
