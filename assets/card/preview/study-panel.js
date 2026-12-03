(() => {
  const panel = document.querySelector(".study-controls");
  const frame = document.querySelector(".study-stage iframe");

  function update() {
    const settings = new FormData(panel);
    const url = new URL(frame.dataset.preview, location.href);
    const viewport = settings.get("viewport");
    frame.style.width = "";
    frame.style.height = "";
    if (viewport !== "fit") {
      const [width, height] = viewport.split("x");
      frame.style.width = width + "px";
      frame.style.height = height + "px";
    }

    url.searchParams.set("appearance", settings.get("appearance"));
    if (settings.get("version") === "study") {
      url.searchParams.set("study", "on");
      for (const key of ["font", "size", "weight", "body", "bodyColor", "designation", "designationSize", "designationFont", "intro", "icons", "buttons", "colors"]) {
        url.searchParams.set(key, settings.get(key));
      }
    }

    if (frame.src !== url.href) frame.src = url.href;
  }

  panel.addEventListener("change", update);
  update();
})();
