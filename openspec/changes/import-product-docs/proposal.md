# Proposal

## Why

Taxilane (formerly ShogunAi) has no home on the web: its documentation is only readable in the product repository or in a local MkDocs build. `taxilane.dev` needs to publish that documentation, in English and Spanish, with search and dark mode, while the product repository stays its single source of truth.

## What Changes

- Bootstrap the site with Astro and Starlight: English as the root locale, Spanish under `/es/`, built-in search and light/dark/system themes.
- Add a build step that pulls `docs/` and `mkdocs.yml` from the product repository at a configurable repository and ref, and turns them into Starlight pages under `/docs/` (and `/es/docs/`), without ever committing the pulled copy.
- Translate the MkDocs dialect the product docs use (front matter from the first heading, admonitions, heading anchors compatible with MkDocs, relative links, images, Mermaid diagrams) so pages render and their links resolve.
- Build the documentation sidebar from the product's `mkdocs.yml` navigation and its Spanish `nav_translations`, so the product controls the order and labels.
- Point every page's edit link to its source file in the product repository, and fail the build on broken internal links.
- Document in `README.md` how to build the site locally against any repository and ref.

## Capabilities

### New Capabilities

- `docs-import`: pulling the product documentation from a configurable repository and ref at build time and converting it into site pages.
- `docs-site`: how the imported documentation is presented: locales and fallback, sidebar, search, themes, edit links and link integrity.

### Modified Capabilities

None.

## Impact

- New Astro + Starlight project (`package.json`, `astro.config.mjs`, `src/`), Node 22 or later.
- New build-time dependency on the product repository being reachable over HTTPS (public, no token).
- Generated content folders are added to `.gitignore`.
- The landing page and the deployment are separate changes (`add-landing-page`, `deploy-to-server`) that build on this one.
