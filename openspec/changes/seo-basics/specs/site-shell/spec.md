## ADDED Requirements

### Requirement: Crawler rules and sitemap location
The site SHALL publish a `robots.txt` at its root that allows every crawler to index every page and gives the absolute URL of the sitemap index.

#### Scenario: Sitemap announced to crawlers
- **WHEN** a crawler requests `/robots.txt`
- **THEN** the file has a `User-agent: *` group with `Allow: /` and a `Sitemap: https://taxilane.dev/sitemap-index.xml` line
