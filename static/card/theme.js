(() => {
  const root = document.documentElement;
  const variants = ["h1", "h2", "h3", "h4"];
  const requested = new URLSearchParams(location.search).get("style");
  const theme = !root.hasAttribute("data-profile-home") && variants.includes(requested)
    ? requested : root.dataset.cardTheme;
  root.dataset.cardTheme = theme;

  if (theme === "h1") return;

  document.addEventListener("DOMContentLoaded", () => {
    for (const link of document.querySelectorAll("a[data-card-link]")) {
      const url = new URL(link.href);
      url.searchParams.set("style", theme);
      link.href = url.href;
    }

    const home = document.querySelector("a[data-card-home]");
    if (home) home.href = new URL(theme + "/", home.href).href;
  });
})();
