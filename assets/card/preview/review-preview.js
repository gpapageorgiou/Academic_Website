document.addEventListener("DOMContentLoaded", () => {
  const parameters = new URLSearchParams(location.search);
  for (const section of document.querySelectorAll("[data-preview-option]")) {
    section.hidden = parameters.get(section.dataset.previewOption) !== "on";
  }


  if (parameters.get("icons") === "larger") {
    document.querySelectorAll(".professional-links svg").forEach((icon) => {
      icon.style.width = "24px";
      icon.style.height = "24px";
    });
  }
});
