# Portfolio update

## Completed

- Reworked the homepage into a concise academic introduction and links to selected projects, mathematical work and recent writing.
- Grouped portfolio projects by subject and added project status, optional objectives, tools, team contributions, supporting materials and dated progress updates.
- Added a Markdown blog with category filters, search, article navigation, reading times and mathematical rendering.
- Added interactive mathematical backgrounds to About, Blog and CV.
- Removed the Contact page and placed its invitation and contact links in the footer on every page.
- Marked each published project complete and removed the demonstrations section from Portfolio navigation and content.
- Added an optional research notebook collection and a separate educational KNN demonstration with synthetic data.
- Added five unpublished project planning entries. No blog articles or notebook entries are published.
- Preserved the existing CV PDF, achievements and project URLs.

## New pages

- `src/pages/blog/index.astro` and `src/pages/blog/[id].astro`
- `src/pages/notebook/index.astro` and `src/pages/notebook/[id].astro`
- `src/pages/demos/index.astro` and `src/pages/demos/knn.astro`

## New component and content

- `src/components/ArticleCard.astro`
- `src/content/blog/_template.md` and `src/content/notes/_template.md`
- Five draft entries under `src/content/projects/drafts/`
- `templates/blog.md` and `templates/note.md`

## Modified existing files

- `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/portfolio.astro`, `src/pages/projects/[id].astro`
- `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/ProjectCard.astro`, `src/components/PortfolioBackdrop.astro`
- `src/content.config.ts`, `src/data/categories.ts`, `src/lib/content.ts`, `src/styles/global.css`
- `src/content/projects/cern-beamline-for-schools.md`, `src/content/projects/elliptic-curve-torsion.md`, `src/content/projects/two-torsion-ideal-classes.md`
- `templates/project.md` and `README.md`

## Limits and information needed

The original mathematical reports were unavailable. Their pages contain the existing scope and introductory context. Supply the reports and verified methods, results and dates for a fuller presentation. All published projects are marked complete; the proposed project entries remain drafts until their factual content is supplied.

## Verification

The Astro type check and static build passed with the GitHub Pages subpath. The build link checker verified local assets and links. Browser review covered desktop, tablet and mobile widths, mobile navigation, the KNN controls and project pages. Temporary local fixtures verified article routes, category filtering, search, code highlighting and mathematical rendering. The fixtures were excluded from the site.
