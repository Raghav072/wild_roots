// WildRoots: mobile navigation and combined species filters.
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");

  // Toggle the mobile menu and keep its expanded state accessible.
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  // Close the menu after a visitor chooses a section.
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  const groupFilter = document.querySelector("#group-filter");
  const habitatFilter = document.querySelector("#habitat-filter");
  const riskFilter = document.querySelector("#risk-filter");
  const resetButton = document.querySelector("#reset-filters");
  const cards = Array.from(document.querySelectorAll(".species-card"));
  const resultsCount = document.querySelector("#results-count");
  const noResults = document.querySelector("#no-results");

  // Each filter is applied together, so a card must match every selected value.
  function filterSpecies() {
    const group = groupFilter.value;
    const habitat = habitatFilter.value;
    const risk = riskFilter.value;
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesGroup = group === "all" || card.dataset.group === group;
      const matchesHabitat = habitat === "all" || card.dataset.habitat === habitat;
      const matchesRisk = risk === "all" || card.dataset.risk === risk;
      const shouldShow = matchesGroup && matchesHabitat && matchesRisk;

      card.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    resultsCount.textContent = `Showing ${visibleCount} of ${cards.length} species`;
    noResults.hidden = visibleCount !== 0;
  }

  [groupFilter, habitatFilter, riskFilter].forEach((filter) => {
    filter.addEventListener("change", filterSpecies);
  });

  resetButton.addEventListener("click", () => {
    groupFilter.value = "all";
    habitatFilter.value = "all";
    riskFilter.value = "all";
    filterSpecies();
    groupFilter.focus();
  });

  filterSpecies();
});
