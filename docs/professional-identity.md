# Professional identity assets

The production GP favicon uses the two masters in `static/card/`, the root `favicon.ico` fallback, and the 180 px `apple-touch-icon.png`. The legacy Academic manifest and Open Graph URLs continue to resolve to matching GP PNGs. The site wordmark is defined in the navigation template.

`assets/card/home-artwork/` contains the approved B artwork and its restrained mobile equivalents in both themes. `assets/card/preview/identity/` contains the approved LinkedIn masters and PNGs, comparison artwork, and archived studies. Its `professional-identity-reference.zip` preserves the full set of banner, favicon, and icon exports. The production build publishes the selected homepage artwork and site icons.

Run `python scripts/generate-identity-artwork.py` with Python 3.10 or later to regenerate the two approved banner SVGs and the six homepage comparison SVGs from the retained masters. `scripts/generate-editorial-artwork.R` reproduces the original seeded mathematical point cloud. The Python script checks that the original geometric point order matches the expanded masters, then reprojects their centres and preserves the circular radii for the homepage comparison.

For a local comparison, set `HUGO_ARTWORK_PREVIEW` to `a`, `b`, or `c` and build into a fresh output directory. Set the base URL to the local path where that build will be served. A uses the restrained geometry. B uses 42.5% and C 53% of the desktop content width. Below 700 CSS px all three use the restrained geometry. The light preview applies the 1.10× increase to the existing clamped 1.32× treatment. The dark preview applies a 1.40× increase and mixes a small amount of the corresponding approved banner colour into each point. Both variants clamp individual opacity to 1.

Leave `HUGO_ARTWORK_PREVIEW` unset for a normal production build. The default is the approved Option B. The approved LinkedIn banners can be used independently.
