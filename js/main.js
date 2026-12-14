// Shared page enhancements: mobile navigation, footer year, and back-to-top.
const siteHeader = document.querySelector(".site-header");
const siteNavigation = siteHeader?.querySelector(".main-nav");

if (siteHeader && siteNavigation) {
  const navigationList = siteNavigation.querySelector(".nav-list");

  if (navigationList) {
    const toggleButton = document.createElement("button");
    toggleButton.className = "nav-toggle";
    toggleButton.type = "button";
    toggleButton.textContent = "Menu";
    toggleButton.setAttribute("aria-expanded", "false");
    toggleButton.setAttribute("aria-controls", "site-navigation-list");
    navigationList.id = "site-navigation-list";
    siteHeader.insertBefore(toggleButton, siteNavigation);

    const mobileNavigation = window.matchMedia("(max-width: 760px)");
    const setNavigationCollapsed = (isCollapsed) => {
      navigationList.classList.toggle("is-collapsed", isCollapsed);
      toggleButton.setAttribute("aria-expanded", String(!isCollapsed));
    };

    const syncNavigationToScreenSize = () =>
      setNavigationCollapsed(mobileNavigation.matches);
    const closeNavigation = () => setNavigationCollapsed(true);

    syncNavigationToScreenSize();
    mobileNavigation.addEventListener("change", syncNavigationToScreenSize);

    toggleButton.addEventListener("click", () => {
      const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
      setNavigationCollapsed(isExpanded);
    });

    navigationList.addEventListener("click", (event) => {
      if (mobileNavigation.matches && event.target.closest("a"))
        closeNavigation();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileNavigation.matches) closeNavigation();
    });
  }
}

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

const backToTopButton = document.createElement("button");
backToTopButton.className = "back-to-top";
backToTopButton.type = "button";
backToTopButton.textContent = "↑";
backToTopButton.setAttribute("aria-label", "Back to top");
document.body.append(backToTopButton);

const updateBackToTopVisibility = () => {
  backToTopButton.classList.toggle("is-visible", window.scrollY > 480);
};

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
backToTopButton.addEventListener("click", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
});
