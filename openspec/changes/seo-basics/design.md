# Design

## Context

The documentation is imported from the product repository's `docs/` by `scripts/import-docs.mjs`, which writes each page with front matter built by `transformPage` in `scripts/docs-import/markdown.mjs`. Starlight renders a page's `description` front matter as `<meta name="description">` and `og:description`, and without it it emits neither, because the site sets no global description. The documentation isn't edited here, so anything search engines need from it has to be derived at import time.

## Decisions

### Description from the opening prose

The description is built from the prose paragraphs at the start of the page's body (after the title heading is removed): leading headings, code fences, lists, tables, block quotes, admonitions, HTML and images are skipped until the first paragraph, and paragraphs are joined until the text reaches the target length or another kind of block starts. Links keep their text, inline code keeps its content, and emphasis, images, footnote references and raw HTML are dropped.

The product docs are written with a summary sentence first, so this matches what an author would write by hand without asking the product repository to add front matter. Joining paragraphs covers short openers such as the home page's "ShogunAi is now Taxilane.", which alone would be a poor description.

Alternatives considered:

- A `description` front matter field in each product page: the best control, but it needs a change to every page of the product repository and the launch is days away. If a source page ever declares `description` in front matter, it should win; the product pages have no front matter today, so that is left as a follow-up rather than built now.
- The whole first section: too long and often a list.

### Cut at about 155 characters

Search engines show roughly 150–160 characters. A text up to 155 characters is used whole. A longer one is cut at the last sentence end within the limit if that keeps at least 80 characters, so most descriptions are whole sentences; otherwise at the last word boundary, followed by an ellipsis, with the total still within 155 characters.

### Pages without prose get no description

A page that has no paragraph before its content ends (only tables or code) gets no `description`, as today, instead of an invented one.

### Fixed title for the documentation home

The home of the documentation (`index.md` and `index.es.md` at the root of `docs/`) has "Taxilane" as its first heading, which with Starlight's title template gives "Taxilane | Taxilane". The import titles that page "Documentation" and "Documentación" instead. The page's visible heading changes too, since Starlight shows the title as the page heading. The sidebar entry keeps the label from `mkdocs.yml` ("Home"), which doesn't depend on the page title. Every other page keeps the title from its first heading.

### `robots.txt` as a static file

`public/robots.txt` is copied as is to the site's root. It allows every crawler everywhere (`User-agent: *`, `Allow: /`) and names `https://taxilane.dev/sitemap-index.xml`. The site's address is already hardcoded in `astro.config.mjs` (`site`), so a static file is simpler than generating it. Cloudflare's managed robots.txt prepends its content-signal comments to the origin's file, so the served file is those comments followed by these rules; comments don't affect parsing.

## Risks / Trade-offs

- [A page opens with a sentence that reads badly out of context] → The description follows the source, so the fix goes to the product repository, like any other wording.
- [Cloudflare's managed robots.txt adds its own `User-agent: *` group with content signals] → Crawlers merge groups for the same user agent, so `Allow: /` and the sitemap still apply; the served file is checked after the deploy.
