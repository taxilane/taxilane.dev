# Proposal

## Why

Even with the documentation imported (`import-product-docs`), `taxilane.dev` still has nothing at its root to tell a visitor what Taxilane is, show it working and get it installed. The first version of the site needs that landing page, in English and Spanish, before the domain is announced.

## What Changes

- Add a custom landing page at `/` (English) and `/es/` (Spanish) with: what Taxilane is and the problem it solves, a demo, how to install it, and links to the documentation and the GitHub repository.
- Use the two product demo videos already published with the author's blog posts (three agents on one backend; three agents on one mobile app), each in the language of the page.
- Give the site a sober airport-signage look (taxiway centerlines, signage yellow on asphalt, monospace for commands) shared by the landing and the documentation through theme tokens, in light and dark mode.
- Add the site's shared header elements on the landing (documentation link, GitHub link, language switcher, theme picker), favicon and social preview metadata.

## Capabilities

### New Capabilities

- `landing-page`: the site's home page in both languages: its sections, demo, install instructions, navigation into the docs and GitHub, theming and metadata.

### Modified Capabilities

None. (`docs-site` keeps its behavior; it only picks up the shared colors through theme tokens.)

## Impact

- New pages and components under `src/pages/` and `src/components/landing/`, a custom CSS theme layered on Starlight's tokens, favicon and social image under `public/`.
- Four demo videos (about 19 MB in total) and their poster images are added to the repository under `public/videos/`.
- Landing copy is new public text: it needs Ciro's explicit OK on the built pages, in both languages, before it is committed.
- Builds on `bootstrap-site` and can be developed in parallel with `import-product-docs`; its links into `/docs/` resolve once that change is merged, so the final link check runs after rebasing on it.
