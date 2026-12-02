(() => {
  const root = document.documentElement;
  const variants = ["h1", "h2", "h3", "h4", "refined"];
  const parameters = new URLSearchParams(location.search);
  const requested = parameters.get("style");
  const theme = !root.hasAttribute("data-profile-home") && variants.includes(requested)
    ? requested : root.dataset.cardTheme;
  root.dataset.cardTheme = theme;

  let appearance;
  if (theme === "refined") {
    const preference = parameters.get("appearance");
    const device = window.matchMedia("(prefers-color-scheme: dark)");
    appearance = ["light", "dark"].includes(preference) ? preference : null;

    function syncAppearance() {
      root.dataset.cardAppearance = appearance || (device.matches ? "dark" : "light");
    }

    syncAppearance();
    if (!appearance) device.addEventListener("change", syncAppearance);
  }

  if (theme === "h1") return;

  document.addEventListener("DOMContentLoaded", () => {
    for (const link of document.querySelectorAll("a[data-card-link]")) {
      const url = new URL(link.href);
      url.searchParams.set("style", theme);
      if (appearance) url.searchParams.set("appearance", appearance);
      link.href = url.href;
    }

    const home = document.querySelector("a[data-card-home]");
    if (home) {
      const url = new URL(theme + "/", home.href);
      if (appearance) url.searchParams.set("appearance", appearance);
      home.href = url.href;
    }
  });
})();
