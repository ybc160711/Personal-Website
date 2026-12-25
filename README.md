# Yebum Choi — Academic Portfolio

A static Astro portfolio for academic work, writing and experience. Markdown collections generate project, blog and optional notebook pages. The site has no visitor accounts, forms, browser storage or database. The interactive demonstration runs entirely in the browser.

## Local development

Use Node.js 24 and the locked dependencies.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run check:build
```

To verify the GitHub Pages project subpath locally

```sh
SITE_URL=https://ybc160711.github.io BASE_PATH=/Personal-Website npm run build
BASE_PATH=/Personal-Website npm run check:build
```

## Publish a blog article

1. Copy `templates/blog.md` to `src/content/blog/your-article.md`.
2. Replace the sample title, description, category and publication date. Categories live in `src/data/categories.ts`.
3. Write the article in Markdown. Use `$...$` for inline mathematics and double dollar signs for display equations. Fenced code blocks, tables and images are supported. Add image descriptions and captions where appropriate.
4. Set `draft: false` when the article is ready. Optionally add an `updated` date.
5. Run the checks and commit the file. The blog index, search, filters and article navigation are generated automatically.

The files named `_template.md` are unpublished examples. Draft articles never receive public routes. Reading times use an estimate of 220 words per minute.

## Add a project

1. Copy `templates/project.md` into `src/content/projects/your-project.md`.
2. Record the actual objective, category, format, subjects and status. Supported statuses are Exploring, Learning, Developing, Completed and Paused. Existing Ongoing entries remain supported.
3. Add the methods and verified results in the Markdown body. For team work, use the optional `team` fields to separate the team objective, shared work and personal contributions.
4. Add genuine repository metadata or supporting materials only when available. Local material paths can use `/documents/file.pdf` relative to the site's base path. Use `cover` with `imageAlt` for an image alongside the Markdown file.
5. Set `draft: false` when ready. Set `featured: true` for homepage consideration. Lower `order` values appear first.

Five planning entries in `src/content/projects/drafts/` are unpublished. Replace their placeholder text with confirmed information and move them into the main project folder before publishing. Their topics and statuses are planning suggestions, not claims of completed work.

### Record progress

Add dated entries to the project's `updates` frontmatter using this format.

```yaml
updates:
  - date: YYYY-MM-DD
    title: "What changed"
    summary: "What was actually studied, tried or implemented."
``` Updates appear newest first. Use `nextSteps` for planned work and `updated` for the latest project revision date. Omit unknown information.

## Notebook and demonstrations

The optional notebook uses `templates/note.md` and `src/content/notes/`. Draft notes do not receive website routes until `draft: false` is set. Files in a public repository remain publicly visible. Published notes appear at `/notebook/`, separately from project and blog content. Link the notebook from navigation when there is material to share.

The separate `/demos/` area contains an educational K-nearest-neighbours example using synthetic data. Add future demonstrations as static Astro pages in `src/pages/demos/` and link them from the demonstration index.

## Profile and CV

Edit `src/data/profile.ts` for the profile and contact links, and `src/data/experience.ts` for experience. The CV page embeds the existing `public/documents/Yebum_Choi_Overleaf_CV.pdf`. This update leaves the PDF unchanged.

## GitHub Pages

The `.github/workflows/deploy.yml` workflow checks pushes and pull requests. To publish, select **GitHub Actions** in **Settings → Pages**, then run **Actions → Build and deploy portfolio → Run workflow** on `main`. A successful deploy job shows the live URL. The workflow derives the repository base path automatically. For a configured custom domain, set the Actions variable `SITE_URL` to its origin, such as `https://yebumchoi.com`, and set `BASE_PATH` only if a subpath is needed.

## Implementation and review notes

New pages include About, Blog and article routes, the optional notebook, and the demonstration index and KNN page. The Contact page has been removed; the contact invitation and links are in the footer on every page. The new ArticleCard component is used for blog listings. See `docs/implementation.md` for the file list and review notes. Existing navigation, homepage, portfolio, project detail, content schemas, styles and templates were extended. Previous project and achievement URLs remain available.

The original mathematical report PDFs were unavailable. The project pages retain their existing descriptions and add introductory mathematical context. Supply the reports, methods, results and dates if you want fuller presentations. All published projects are marked complete; unpublished planning entries remain drafts.
