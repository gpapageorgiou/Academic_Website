(() => {
  const root = document.documentElement;
  if (root.dataset.cardTheme === "refined") return;

  const key = "gp-card-preview-settings";
  const allowed = {
    position: ["center", "offset"],
    width: ["520", "560", "600", "640"],
    portrait: ["96", "112", "128"],
    heading: ["serif", "sans"],
    links: ["icons", "text"],
    navigation: ["outline", "filled", "plain"],
    appearance: ["light", "dark"],
  };
  const comparison = root.hasAttribute("data-profile-home") &&
    ["h1", "h4"].includes(root.dataset.cardTheme) &&
    new URLSearchParams(location.search).get("comparison") === "current";
  const settings = comparison ? {
    position: "offset",
    width: "640",
    portrait: "128",
    heading: "serif",
    links: "icons",
    navigation: "filled",
  } : {};

  if (!comparison) {
    try {
      Object.assign(settings, JSON.parse(localStorage.getItem(key) || "{}"));
    } catch {
      // Default settings remain available without browser storage.
    }
  }

  function applySettings() {
    for (const [name, values] of Object.entries(allowed)) {
      if (values.includes(settings[name])) root.dataset[name] = settings[name];
      else delete root.dataset[name];
    }
  }

  applySettings();

  document.addEventListener("DOMContentLoaded", () => {
    for (const select of document.querySelectorAll("select[data-setting]")) {
      const name = select.dataset.setting;
      select.value = settings[name] || "";
      select.addEventListener("change", () => {
        settings[name] = select.value;
        applySettings();
        try {
          localStorage.setItem(key, JSON.stringify(settings));
        } catch {
          // Current page settings still work.
        }
      });
    }
  });
})();
