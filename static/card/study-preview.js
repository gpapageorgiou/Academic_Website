(() => {
  const parameters = new URLSearchParams(location.search);
  if (parameters.get("study") !== "on") return;

  const root = document.documentElement;
  const settings = {
    font: ["geist", "manrope", "inter-tight", "newsreader"],
    size: ["46", "38", "40", "42", "44"],
    weight: ["500", "550", "600"],
    body: ["18", "16", "17"],
    designation: ["olive", "neutral"],
    intro: ["b", "a"],
    icons: ["22", "18", "20", "24"],
    buttons: ["soft", "existing", "borderless"],
    colors: ["refined", "existing"],
  };
  const names = { geist: "Geist", manrope: "Manrope", "inter-tight": "Inter Tight", newsreader: "Newsreader" };
  const copy = {
    a: "I am a biostatistician and statistical leader in Quantitative Sciences Innovation at GSK. My work focuses on statistical methodology, disease modelling and simulation to support clinical development and quantitative decision-making. I am particularly interested in connecting longitudinal data, clinical endpoints, disease progression and survival.",
    b: "I work in Quantitative Sciences Innovation at GSK, at the intersection of statistical methodology, disease modelling and clinical development. I am interested in how integrated models of disease and simulation can improve our understanding of clinical outcomes and support decision-making under uncertainty.",
  };

  root.setAttribute("data-card-study", "");
  for (const [name, values] of Object.entries(settings)) {
    const candidate = parameters.get(name);
    root.dataset[name] = values.includes(candidate) ? candidate : values[0];
  }

  const font = root.dataset.font;
  const family = '"' + names[font] + '"';
  const fallback = font === "newsreader" ? "Georgia, serif" : "system-ui, sans-serif";
  root.style.setProperty("--study-name-font", family + ", " + fallback);
  root.style.setProperty("--study-body-font", font === "newsreader" ? '"Inter", system-ui, sans-serif' : family + ", " + fallback);
  root.style.setProperty("--study-name-size", Number(root.dataset.size) / 16 + "rem");
  root.style.setProperty("--study-name-weight", root.dataset.weight);
  root.style.setProperty("--study-body-size", Number(root.dataset.body) / 16 + "rem");
  root.style.setProperty("--study-icon-size", root.dataset.icons + "px");

  const fontQuery = font === "newsreader"
    ? "family=Inter:wght@400..600&family=Newsreader:opsz,wght@6..72,400..600"
    : "family=" + names[font].replace(" ", "+") + ":wght@400..600";
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = "https://fonts.googleapis.com/css2?" + fontQuery + "&display=swap";
  document.head.append(stylesheet);

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".introduction p").textContent = copy[root.dataset.intro];
  });
})();
