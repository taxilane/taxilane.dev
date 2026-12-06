# Tasks

## 1. Crawler rules

- [x] 1.1 Add `public/robots.txt` with `User-agent: *`, `Allow: /` and `Sitemap: https://taxilane.dev/sitemap-index.xml`; verify it is copied to `dist/robots.txt` by the build

## 2. Documentation import

- [x] 2.1 Add `scripts/docs-import/description.mjs` that builds a page description from its opening prose (skipping non-paragraph blocks, stripping Markdown, cut at about 155 characters at a sentence end or word boundary), with tests in `description.test.mjs`; verify with `npm test`
- [x] 2.2 Write the description into each imported page's front matter in `transformPage`, omitting it when the page has no prose, with tests; verify with `npm test`
- [x] 2.3 Title the documentation home "Documentation" and "Documentación" in `transformPage`, with tests; build the site and open `/docs/` and `/es/docs/` for Ciro to read, and record his explicit OK on that exact text before committing it (OK given on 2026-12-06 for "Documentation" and "Documentación", as built that day)

## 3. Validation

- [x] 3.1 `npm run build` with no warnings; check in `dist/` that every page under `/docs/` and `/es/docs/` has a `<meta name="description">` and an `og:description`, and that the documentation home is titled "Documentation | Taxilane" and "Documentación | Taxilane"
- [x] 3.2 Check `/docs/` and `/es/docs/` in a browser in light and dark mode, and that no link is broken

## Follow-up

- After the deploy, check that `https://taxilane.dev/robots.txt` serves Cloudflare's comments followed by these rules.
- If the product repository starts declaring `description` in a page's front matter, prefer it over the generated one.
