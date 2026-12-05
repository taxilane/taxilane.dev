# Proposal

## Why

The site's three slices (`import-product-docs`, `add-landing-page`, `deploy-to-server`) are meant to be built in parallel, and all of them need the same Astro + Starlight project underneath. Setting that project up once, before they branch off, keeps them from each creating their own and colliding in `package.json` and `astro.config.mjs`.

## What Changes

- Create the Astro + Starlight project: English as the root locale, Spanish under `/es/`, site title "Taxilane", a link to the product repository, built-in search and the light/dark/system theme picker.
- Add the npm scripts every slice builds on (`dev`, `build`, `preview`, `test`), with a `prebuild`/`predev` hook point the docs import will fill.
- Pin the Node version (`.nvmrc` and `engines`) and document in `README.md` how to install and run the site.

## Capabilities

### New Capabilities

- `site-shell`: the frame every page of the site shares: languages and their URLs, theme choice, search availability and the not-found page.

### Modified Capabilities

None.

## Impact

- New `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `src/content.config.ts`, `.nvmrc`; `README.md` gains a "Run locally" section.
- No pages of content yet: documentation and landing arrive with their own changes.
