# Proposal

## Why

Before the launch, a look at production showed three gaps that hurt how search engines index taxilane.dev:

- `/robots.txt` only has the content-signal comments Cloudflare adds: no rules and no `Sitemap` line, although Starlight already publishes `/sitemap-index.xml`.
- No documentation page has a `<meta name="description">` or an `og:description`, so search results and link previews fall back to whatever text the engine picks.
- The documentation home is titled "Taxilane | Taxilane", because its first heading is "Taxilane".

The landing (`/` and `/es/`) already has its title, description, canonical, Open Graph tags and hreflang links, and stays as it is.

## What Changes

- A `public/robots.txt` that allows every crawler everywhere and points to `https://taxilane.dev/sitemap-index.xml`. Cloudflare keeps prepending its content-signal comments to it.
- The documentation import gives every page a `description` front matter field generated from its opening prose: Markdown stripped, cut at about 155 characters. Starlight turns it into the page's meta description and `og:description`.
- The documentation home gets a descriptive title, "Documentation" in English and "Documentación" in Spanish, instead of its first heading. It is visible text, so Ciro approves it in the built page first.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `docs-import`: generated page descriptions, and a fixed title for the documentation home.
- `site-shell`: the site publishes crawler rules and its sitemap's location.

## Impact

- `public/robots.txt` (new).
- `scripts/docs-import/markdown.mjs`, a new `scripts/docs-import/description.mjs`, and their tests.
- No change to the product repository's documentation or to the landing.
