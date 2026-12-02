document.addEventListener("DOMContentLoaded", () => {
  const parameters = new URLSearchParams(location.search);
  for (const section of document.querySelectorAll("[data-preview-option]")) {
    section.hidden = parameters.get(section.dataset.previewOption) !== "on";
  }

  const biography = document.querySelector("[data-about-biography]");
  if (biography) {
    biography.classList.toggle("about-profile-block", parameters.get("portrait") === "profile");
    const showList = parameters.get("interests") === "list";
    document.querySelector(".research-themes").hidden = showList;
    document.querySelector(".research-interest-list").hidden = !showList;
  }

  if (parameters.get("icons") === "larger") {
    document.querySelectorAll(".professional-links svg").forEach((icon) => {
      icon.style.width = "24px";
      icon.style.height = "24px";
    });
  }

  if (parameters.get("cvIndicator") === "on") {
    document.querySelectorAll(".cv-preview-indicator").forEach((indicator) => {
      indicator.hidden = false;
    });
  }

  const filters = document.querySelector(".publication-filters");
  if (!filters || filters.hidden) return;
  const entries = document.querySelectorAll(".paper-entry[data-category]");
  const message = filters.querySelector("[role='status']");
  filters.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      for (const option of filters.querySelectorAll("button")) {
        option.setAttribute("aria-pressed", String(option === button));
      }
      let visible = 0;
      for (const entry of entries) {
        const filter = button.dataset.filter;
        entry.hidden = filter !== "all" && (filter === "selected"
          ? entry.dataset.selected !== "true"
          : entry.dataset.category !== filter);
        if (!entry.hidden) visible++;
      }
      message.textContent = visible ? visible + " papers" : "No papers carry this label yet.";
    });
  });
});
