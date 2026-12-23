# Academic and Professional Portfolio

A static Astro portfolio for a Chemical Engineering student interested in mathematics, artificial intelligence and computational science. The site includes Home, About, Projects, Achievements and CV pages.

The website displays content generated at build time. It has no blog, vlog, visitor forms, accounts, browser data storage or database. Navigation and project category links lead to static pages. The example projects and achievement are labelled as placeholders.

## Run locally

Use Node.js 24, as specified in `.nvmrc`.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro. To verify the production site, run the following commands.

```sh
npm run check
npm run build
npm run check:build
npm run preview
```

The build is written to `dist/`. The link check verifies local HTML links, anchors and image sources against the built files.

## Personalise the display

Edit `src/data/profile.ts` to replace the name, email and full GitHub and LinkedIn URLs. Contact placeholders remain plain text until replaced. Edit the introduction, study dates, academic notes, interests and skill descriptions in the same file. Remove skill entries that do not apply.

Place your actual CV at `public/documents/cv.pdf`. The build detects the file and enables the download automatically. Until then, the CV page displays a placeholder.

Replace or remove the example entries in `src/content/projects/` and `src/content/achievements/` as appropriate.

## Manage projects and achievements

Copy `templates/project.md` into `src/content/projects/` using a descriptive filename. Replace the frontmatter and body with your own information. Set `example: false` for a real project and `featured: true` to consider it for the homepage. Lower `order` values appear first. Add a `github` URL when a repository is available.

Project detail pages render the Markdown or MDX body. Use only the sections that suit the work, such as overview, motivation, methodology, technologies, results, figures and references. Mathematical notation and code blocks are supported.

Copy `templates/achievement.md` into `src/content/achievements/`. Add the date and set `example: false` when the entry is real. For a year-only entry, use a quoted year for `date` and set `datePrecision: year`. The optional `link` can point to supporting information. Set `featured: true` to select the entry for the homepage.

Categories are defined in `src/data/categories.ts`. If you change a category name, update existing entries that use it. Collection validation checks the frontmatter during the build.

## Add images

For an optimised cover, place the image beside the project Markdown file and set `cover: "./my-cover.jpg"` and `imageAlt` to a description of the image. Astro generates responsive WebP covers. For an image in `public/images/`, use `image: "images/my-cover.jpg"` with `imageAlt` instead.

For a figure in a project body, store it beside the Markdown file and reference it with a relative path, such as `![Description](./figure.png)`.

## GitHub and optional Pages deployment

Commit the source files and `package-lock.json` to your GitHub repository. The workflow in `.github/workflows/deploy.yml` checks builds on pushes to `main` and on pull requests. Publishing requires a separate manual workflow run.

To publish when ready, select **GitHub Actions** as the source under **Settings → Pages**. Then open **Actions → Build and deploy portfolio → Run workflow** on the `main` branch. The deployment job will show the site address after a successful run.

The workflow calculates the site address and base path for project repositories and user-site repositories. For a custom domain, configure it in Pages and set the repository Actions variable `SITE_URL` to the origin, such as `https://example.com`. Set `BASE_PATH` as well if a subpath is needed.

To test a subpath build locally on macOS or Linux, run the following commands.

```sh
SITE_URL=https://example.github.io BASE_PATH=/portfolio npm run build
BASE_PATH=/portfolio npm run check:build
```

Local builds otherwise use the root path and a placeholder site origin for canonical URLs and the sitemap.

## Project structure

- `src/data/` contains the profile and category definitions.
- `src/content/` contains project and achievement entries.
- `src/content.config.ts` validates content metadata.
- `src/components/` and `src/layouts/` contain shared presentation.
- `src/pages/` contains static routes.
- `src/styles/global.css` contains responsive styles.
- `public/` contains files served as-is.
- `templates/` contains project and achievement templates.
- `scripts/check-build.mjs` checks links and assets in the built site.
