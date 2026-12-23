# Yebum Choi — Academic Portfolio

A static Astro portfolio for academic work, interests and experience. The main pages are Home, Portfolio and CV, with individual project pages generated from Markdown. The site has no blog, visitor forms, accounts, browser data storage or database.

## Run locally

Use Node.js 24 and install the locked dependencies.

```sh
npm ci
npm run dev
```

Check types, build the production site and verify local links and assets.

```sh
npm run check
npm run build
npm run check:build
npm run preview
```

The generated site is in `dist/`. To test the GitHub project path locally on macOS or Linux, use the same environment variables for the build and link check.

```sh
SITE_URL=https://ybc160711.github.io BASE_PATH=/Personal-Website npm run build
BASE_PATH=/Personal-Website npm run check:build
```

## Edit content

- Edit `src/data/profile.ts` for the profile, contact links, research interests, skills and languages.
- Edit `src/data/experience.ts` for leadership and experience.
- Copy `templates/project.md` into `src/content/projects/` with a descriptive filename. Each entry generates a project page and appears in the portfolio. Set `featured: true` to include it on the homepage. Lower `order` values appear first. Add `status: Ongoing` or `status: Completed` when known.
- Choose a category and format from `src/data/categories.ts`. Use the Markdown body for sections appropriate to the work. Mathematical notation is supported. Add verified findings only when available.
- Copy `templates/achievement.md` into `src/content/achievements/` to add an achievement. Set `featured: true` for homepage consideration.
- Add a cover beside a project entry using `cover` and `imageAlt`, or reference a file in `public/images/` using `image` and `imageAlt`.

The content schema validates entries during the build. The previous About, Projects and Achievements URLs lead to the relevant new sections.

## CV files

The original supplied PDF is `public/documents/Yebum_Choi_Overleaf_CV.pdf`. It is offered unchanged as a download. **The original contains a phone number and previous schooling, and anyone can access it on the public site.** Replace it with a suitable public version if that exposure is no longer desired.

The embedded `public/documents/cv-preview.pdf` is a separate preview with private contact details and previous schooling removed. The accompanying `cv-preview.jpg` provides a visible preview in browsers without an embedded PDF viewer. When updating the original, also replace the preview with a public-safe version and verify it visually. Regenerate its first-page image with `pdftoppm -scale-to 1600 -jpeg -jpegopt quality=90 -singlefile public/documents/cv-preview.pdf public/documents/cv-preview`. The online CV content is maintained in the structured source files above.

## GitHub Pages

The existing `.github/workflows/deploy.yml` checks pushes and pull requests. To publish, select **GitHub Actions** in **Settings → Pages**, then open **Actions → Build and deploy portfolio → Run workflow** and select `main`. A successful deploy job shows the published URL.

The workflow calculates the default GitHub Pages origin and repository base path. For a configured custom domain, set the Actions variable `SITE_URL` to its origin, such as `https://yebumchoi.com`. Set `BASE_PATH` only if a subpath is required. The Pages custom domain and DNS must also be configured in GitHub and with the domain provider.
