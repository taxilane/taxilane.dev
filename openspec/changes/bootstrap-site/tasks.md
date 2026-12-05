# Tasks

## 1. Project

- [ ] 1.1 Create the Astro + Starlight project (`package.json` with `engines.node >= 22`, `.nvmrc`, `astro.config.mjs`, `tsconfig.json`, `src/content.config.ts`) with English as root locale, Spanish under `es`, title "Taxilane" and a GitHub social link to the product repository; verify `npm install` and `npm run build` succeed without warnings
- [ ] 1.2 Add the `dev`, `build`, `preview` and `test` scripts (`test` runs `node --test`, passing with no test files yet); verify each script runs
- [ ] 1.3 Check the built site with `npm run preview`: a not-found path shows Starlight's 404 page, the theme picker remembers its choice, `/es/` paths declare `lang="es"`; verify in a browser in light and dark mode
- [ ] 1.4 Add a "Run locally" section to `README.md` (Node version, install, dev, build, preview, test); verify each command works as written

## Workflow follow-up

- Run `code-review high` on the change and fix what holds up.
- Archive the change with `openspec archive bootstrap-site` before opening the pull request.
