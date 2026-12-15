const loginForm = document.querySelector(".login-form");

if (loginForm) {
  const emailInput = loginForm.querySelector("#email");
  const passwordInput = loginForm.querySelector("#password");
  const feedback = loginForm.querySelector(".form-feedback");

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.classList.remove("is-error");

    if (!emailInput.validity.valid) {
      feedback.textContent = "Enter a valid email address.";
      feedback.classList.add("is-error");
      emailInput.focus();
      return;
    }

    if (!passwordInput.validity.valid) {
      feedback.textContent = "Your password must contain at least 8 characters.";
      feedback.classList.add("is-error");
      passwordInput.focus();
      return;
    }

    feedback.textContent = "Your details look valid. Connect an authentication service to finish signing in.";
  });
}
