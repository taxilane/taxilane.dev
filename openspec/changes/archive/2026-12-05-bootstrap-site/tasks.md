# Tasks

## 1. Project

- [x] 1.1 Create the Astro + Starlight project (`package.json` with `engines.node >= 22.23.4`, Astro's minimum, `.nvmrc`, `astro.config.mjs`, `tsconfig.json`, `src/content.config.ts`) with English as root locale, Spanish under `es`, title "Taxilane", not-found pages in both languages (`src/content/docs/404.md` and `es/404.md`, rendered through Starlight's content route with `disable404Route`, excluded from search and marked `noindex`), a favicon and a GitHub social link to the product repository; verify `npm install` and `npm run build` succeed with no warning other than the sitemap's "No pages found", expected until the first content page exists (`import-product-docs` and `add-landing-page` remove it). Likewise, the not-found pages' links to `/`, `/docs/`, `/es/` and `/es/docs/` resolve once those changes are merged
- [x] 1.2 Add the `dev`, `build`, `preview` and `test` scripts (`test` runs `node --test`, passing with no test files yet); verify each script runs
- [x] 1.3 Check the built site with `npm run preview`: a not-found path shows the site's not-found page, `/es/404/` is in Spanish, the theme picker remembers its choice, `/es/` paths declare `lang="es"`; verify in a browser in light and dark mode
- [x] 1.4 Add a "Run locally" section to `README.md` (Node version, install, dev, build, preview, test); verify each command works as written

## Workflow follow-up

- Run `code-review high` on the change and fix what holds up.
- Archive the change with `openspec archive bootstrap-site` before opening the pull request.
