(() => {
  const root = document.documentElement;
  const query = new URLSearchParams(location.search);
  if (query.get("palette") === "ivory") root.dataset.reviewPalette = "ivory";
  if (query.get("portrait") === "large") root.dataset.reviewPortrait = "large";
  const graphic = query.get("graphic");
  if (["off", "mild", "stronger"].includes(graphic)) root.dataset.reviewGraphic = graphic;
})();
