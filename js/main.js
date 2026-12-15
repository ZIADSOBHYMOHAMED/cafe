// Dynamic Copyright Year
document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Back to Top Button
const backToTopButton = document.createElement("button");
backToTopButton.className = "back-to-top";
backToTopButton.type = "button";
backToTopButton.textContent = "↑";
backToTopButton.setAttribute("aria-label", "Back to top");
document.body.append(backToTopButton);

// Show button when scrolling
window.addEventListener(
  "scroll",
  () => {
    backToTopButton.classList.toggle("is-visible", window.scrollY > 480);
  },
  { passive: true },
);

// Scroll to top
backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
});
