(() => {
  const parameters = new URLSearchParams(location.search);
  if (parameters.get("study") !== "on") return;

  const root = document.documentElement;
  const settings = {
    font: ["geist", "manrope", "inter-tight", "newsreader"],
    size: ["40", "38", "42", "44", "46"],
    weight: ["500", "550", "600"],
    body: ["18", "16", "17"],
    bodyColor: ["strong", "default", "ink"],
    designation: ["olive", "neutral"],
    designationSize: ["16", "13", "14", "15", "17", "18"],
    designationFont: ["body", "geist", "inter", "manrope", "inter-tight", "newsreader"],
    intro: ["b", "a"],
    icons: ["22", "18", "20", "24"],
    buttons: ["soft", "existing", "borderless"],
    colors: ["refined", "existing"],
  };
  const names = { geist: "Geist", inter: "Inter", manrope: "Manrope", "inter-tight": "Inter Tight", newsreader: "Newsreader" };
  const copy = {
    a: "I am a biostatistician and statistical leader in Quantitative Sciences Innovation at GSK. My work focuses on statistical methodology, disease modelling and simulation to support clinical development and quantitative decision-making. I am particularly interested in connecting longitudinal data, clinical endpoints, disease progression and survival.",
    b: "I work in Quantitative Sciences Innovation at GSK, at the intersection of statistical methodology, disease modelling and clinical development. I am interested in how integrated models of disease and simulation can improve our understanding of clinical outcomes and support decision-making under uncertainty.",
  };

  root.setAttribute("data-card-study", "");
  for (const [name, values] of Object.entries(settings)) {
    const candidate = parameters.get(name);
    root.dataset[name] = values.includes(candidate) ? candidate : values[0];
  }

  function fontStack(key) {
    const fallback = key === "newsreader" ? "Georgia, serif" : "system-ui, sans-serif";
    return '"' + names[key] + '", ' + fallback;
  }

  const headingFont = root.dataset.font;
  const bodyFont = headingFont === "newsreader" ? "inter" : headingFont;
  const designationFont = root.dataset.designationFont === "body" ? bodyFont : root.dataset.designationFont;
  root.style.setProperty("--study-name-font", fontStack(headingFont));
  root.style.setProperty("--study-body-font", fontStack(bodyFont));
  root.style.setProperty("--study-designation-font", fontStack(designationFont));
  root.style.setProperty("--study-designation-size", Number(root.dataset.designationSize) / 16 + "rem");
  root.style.setProperty("--study-name-size", Number(root.dataset.size) / 16 + "rem");
  root.style.setProperty("--study-name-weight", root.dataset.weight);
  root.style.setProperty("--study-body-size", Number(root.dataset.body) / 16 + "rem");
  root.style.setProperty("--study-icon-size", root.dataset.icons + "px");

  const fontQuery = [...new Set([headingFont, bodyFont, designationFont])]
    .map((key) => key === "newsreader"
      ? "family=Newsreader:opsz,wght@6..72,400..600"
      : "family=" + names[key].replace(" ", "+") + ":wght@400..600")
    .sort()
    .join("&");
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = "https://fonts.googleapis.com/css2?" + fontQuery + "&display=swap";
  document.head.append(stylesheet);

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".introduction p").textContent = copy[root.dataset.intro];
  });
})();
