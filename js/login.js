// Legacy login-form helper retained from the earlier page; current pages do not load it because this demo has no authentication service.
const loginForm = document.querySelector(".login-form");

if (loginForm) {
  const feedback = document.createElement("p");
  feedback.className = "form-feedback";
  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");
  loginForm.append(feedback);

  const showFeedback = (message) => {
    feedback.textContent = message;
  };

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!loginForm.reportValidity()) return;

    showFeedback(
      "Your details are valid. Sign-in needs a connected account service.",
    );
  });

  const createAccountButton = loginForm.querySelector(".btn-secondary");
  createAccountButton?.addEventListener("click", () => {
    showFeedback(
      "Account creation is unavailable until an account service is connected.",
    );
  });

  const forgotPasswordLink = loginForm.querySelector(".forgot-link");
  forgotPasswordLink?.addEventListener("click", (event) => {
    event.preventDefault();
    showFeedback("Password reset needs a connected account service.");
  });
}
