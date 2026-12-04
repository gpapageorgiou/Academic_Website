# Website maintenance

The public site is generated with Hugo and hosted on Netlify. Hugo 0.171.0 is pinned in `netlify.toml` and `.Rprofile`. Publications and talks use Hugo page bundles, so replacing content does not require editing a template.

## File locations

| Content | Location |
| --- | --- |
| Professional information, homepage introduction, About biography, education, interests, and professional links | `content/author/home/_index.md` |
| Portrait | `content/author/home/avatar.jpg` |
| Publications | `content/publication/<slug>/index.md` |
| Presentations | `content/talk/<slug>/index.md` |
| Software | `data/software/<project>.toml` |
| CV PDF | `static/files/Academic_CV.pdf` |
| Shared page shell, navigation, bibliographies, and resource links | `layouts/partials/card/` |
| Base tokens, review styling, and theme behavior | `static/card/styles.css`, `static/card/review.css`, `static/card/theme.js` |

The homepage and metadata expand the affiliation placeholders in the profile record. The About biography uses the same affiliation through the profile-affiliation shortcode. To update the unit, edit `unit` and `unit_abbreviation` in the profile. The organisation name and URL live in `organizations`. Replace the existing portrait or change the profile’s `portrait` field to another image in the same bundle. Hugo produces the sized version for the homepage and Open Graph image.

## Homepage artwork

The original 356-point SVG lives at `assets/card/preview/identity/home/original-folded-surface.svg`. From the repository root, `Rscript --vanilla scripts/generate-editorial-artwork.R` reproduces it. Pass an output path to generate a separate reference file. The homepage uses the approved expanded composition with restrained artwork below 700 px. The [professional identity notes](professional-identity.md) cover the release artwork and archived studies.

## Add a publication

Create `content/publication/your-paper/index.md`. A minimal record uses TOML front matter.

```toml
+++
title = "Title as published"
authors = ["First Author", "Grigorios Papageorgiou", "Last Author"]
date = 2026-03-19
publication_year = 2026
publication_date = "2026-03-19"
publication = "Journal name"
doi = "10.xxxx/example"
summary = "A short, complete description grounded in the paper."
url_pdf = "paper.pdf"
+++
```

Omit unavailable fields, including DOI, PDF, and summary. `date` is the sorting key. When only the publication year or month is known, use the first day of that period for sorting and omit `publication_date`. The archive displays the publication year. Optional fields include `volume`, `issue`, `pages`, `publication_kind`, `url_fulltext`, `url_code`, `url_dataset`, `url_supplement`, and `links` for named resources. Put local PDFs and related files in the same bundle. A local file name can be used as its link. Keep established bundle names to preserve URLs.

The archive filter pages live under `content/papers-*.md`. The filters read `research_category` and the full, ordered `authors` array. Use `methodology` for statistical methods, primers and methods reviews, and `clinical` for clinical and applied studies. Leave a category unset until reviewed. Use `shared_first_authors` for additional lead authors only when the publication explicitly credits equal first contribution. Match their names exactly to the authors array and record the source in the review notes.

Hugo generates `/authors/`, `/categories/`, `/tags/`, and `/publication_types/` from content metadata. These archives and their paginated pages use the shared site layout. Keep published author URLs working when changing author metadata. The Netlify redirects in `static/_redirects` cover three author terms and their RSS feeds whose URLs changed with the Hugo upgrade.

## Add a presentation

Create `content/talk/your-talk/index.md`.

```toml
+++
title = "Conference presentation title"
date = 2026-09-10
presentation_year = 2026
presentation_date = "2026-09-10"
event = "Conference name"
location = "City, Country"
presentation_type = "Invited talk"
url_slides = "slides.pdf"
event_url = "https://example.org/conference"
+++
```

Use the calendar date or a sorting key based on the known year. Omit `presentation_date`, `presentation_type`, and resource links when unavailable. The list supports `summary`, `url_video` for recordings, and named `links`. Add local materials only when they are cleared for public sharing. To keep an older talk at its original URL outside the list, use `archive_only = true`.

## Update software

Edit or add a TOML file in `data/software/`. The `weight` field controls display order.

```toml
name = "Package name"
weight = 40
description = "What the package does."
contribution = "My contribution to the project."

[[links]]
  label = "Documentation"
  url = "https://example.org/package"
```

Add separate link blocks for GitHub, CRAN, or other resources. Omit unavailable links.

## Replace the CV

Replace `static/files/Academic_CV.pdf` at the same path. The shared navigation opens the CV page at /cv/, which provides a link to view the PDF. If its path changes, edit `cv_path` in the profile and preserve the old URL with a redirect.

## Preview and build

- Run `hugo server` from the checkout for the release layout. Run `hugo server --buildDrafts` and open /prototypes/ for the previous design studies and optional production-review comparisons.
- Run `hugo --environment production` to generate the site in `public/` with the public canonical URLs. The draft comparison pages and development controls are excluded from the generated production pages.
- Run `hugo version` to confirm the installed version matches the Netlify pin. The site uses Goldmark with inline HTML enabled to preserve formatting in older abstracts. Check redirect responses on a Netlify deploy preview because the local Hugo server does not apply Netlify redirect rules.
- The theme initializes from the device setting, remembers an explicit choice in browser storage, and changes only color tokens. Geist is served locally for the release layout. Its license and font live in `static/card/fonts/`.

After approval, merge the review branch into `master` and push `master` to GitHub. Netlify builds it using the pinned Hugo version and publishes `public/`. Check the deploy log and the live homepage, archive, CV link, and an older publication URL after the deploy.
