// Adds accessible category filters to the menu page's existing sections.
const menuMain = document.querySelector(".menu-page main");
const menuLayout = menuMain?.querySelector(".menu-layout");

if (menuMain && menuLayout) {
  const menuSections = [...menuLayout.querySelectorAll(".menu-section")];

  if (menuSections.length > 0) {
    const filterBar = document.createElement("div");
    filterBar.className = "menu-filters";
    filterBar.setAttribute("role", "group");
    filterBar.setAttribute("aria-label", "Filter menu categories");

    const status = document.createElement("p");
    status.className = "menu-filter-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    const categoryNames = [
      "All",
      ...menuSections.map((section) => {
        const heading = section.querySelector(".menu-heading");
        return heading?.textContent.trim() || "Category";
      }),
    ];

    categoryNames.forEach((categoryName, index) => {
      const filterButton = document.createElement("button");
      filterButton.className = "menu-filter";
      filterButton.type = "button";
      filterButton.textContent = categoryName;
      filterButton.setAttribute("aria-pressed", String(index === 0));

      filterButton.addEventListener("click", () => {
        menuSections.forEach((section, sectionIndex) => {
          section.hidden = index !== 0 && sectionIndex !== index - 1;
        });

        filterBar.querySelectorAll(".menu-filter").forEach((button) => {
          button.setAttribute("aria-pressed", String(button === filterButton));
        });

        status.textContent =
          index === 0
            ? "Showing all menu categories."
            : `Showing ${categoryName}.`;
      });

      filterBar.append(filterButton);
    });

    menuLayout.before(filterBar, status);
  }
}
