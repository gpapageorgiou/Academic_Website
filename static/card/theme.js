(() => {
  const root = document.documentElement;
  const variants = ["h1", "h2", "h3", "h4", "refined", "final"];
  const parameters = new URLSearchParams(location.search);
  const requested = parameters.get("style");
  const initialTheme = root.hasAttribute("data-card-review") ? "review"
    : root.hasAttribute("data-card-finish") ? "final" : root.dataset.cardTheme;
  const theme = root.hasAttribute("data-card-development") && !root.hasAttribute("data-profile-home") && variants.includes(requested)
    ? requested : initialTheme;
  const review = theme === "review";
  const finishing = review || theme === "final";
  root.dataset.cardTheme = finishing ? "refined" : theme;
  root.toggleAttribute("data-card-finish", finishing);
  root.toggleAttribute("data-card-review", review);

  if (theme === "h1") return;

  const device = theme === "refined" || finishing ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const storageKey = "gp-card-appearance";
  const validAppearance = (value) => ["light", "dark"].includes(value) ? value : null;
  let appearance = null;

  function syncAppearance() {
    root.dataset.cardAppearance = appearance || (device.matches ? "dark" : "light");
  }

  if (device) {
    appearance = validAppearance(parameters.get("appearance"));
    if (!appearance) {
      try {
        appearance = validAppearance(localStorage.getItem(storageKey));
      } catch {
        // Use the device setting when storage is unavailable.
      }
    }
    syncAppearance();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const navigationLinks = document.querySelectorAll("a[data-card-link]");
    const home = document.querySelector("a[data-card-home]");
    const homeUrl = home ? new URL(review ? "./" : theme + "/", home.href).href : null;

    function syncNavigation() {
      for (const link of navigationLinks) {
        const url = new URL(link.href);
        if (!review) url.searchParams.set("style", theme);
        if (appearance) url.searchParams.set("appearance", appearance);
        link.href = url.href;
      }

      if (homeUrl) {
        const url = new URL(homeUrl);
        if (appearance) url.searchParams.set("appearance", appearance);
        home.href = url.href;
      }
    }

    syncNavigation();
    if (!device) return;

    const control = document.querySelector(".appearance-switch");
    if (!control) return;
    const label = control.querySelector(".appearance-label");

    function syncSwitch() {
      syncAppearance();
      const dark = root.dataset.cardAppearance === "dark";
      if (finishing) {
        const action = dark ? "Switch to light mode" : "Switch to dark mode";
        control.title = action;
        control.setAttribute("aria-label", action);
        return;
      }
      label.textContent = dark ? "Dark mode" : "Light mode";
      control.setAttribute("aria-label", dark ? "Dark mode. Switch to light mode" : "Light mode. Switch to dark mode");
    }

    syncSwitch();
    control.hidden = false;

    device.addEventListener("change", () => {
      if (!appearance) syncSwitch();
    });

    control.addEventListener("click", () => {
      appearance = root.dataset.cardAppearance === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, appearance);
      } catch {
        // The current URL still carries the selected appearance.
      }
      const url = new URL(location.href);
      url.searchParams.set("appearance", appearance);
      history.replaceState(history.state, "", url);
      syncSwitch();
      syncNavigation();
    });
  });
})();
