# site-shell Specification

## Purpose

Defines the frame every page of taxilane.dev shares: the languages and their URLs, the theme choice, search and the not-found page.

## Requirements

### Requirement: English root and Spanish locale
The site SHALL serve English pages without a language prefix and Spanish pages under `/es/`, and each page SHALL declare its language in its HTML.

#### Scenario: Spanish page language
- **WHEN** any page under `/es/` is served
- **THEN** its `<html>` element has `lang="es"`

### Requirement: Light, dark and system themes
Every page SHALL be readable in light and dark mode, defaulting to the system preference and remembering the reader's choice across pages and visits.

#### Scenario: Remembered choice
- **WHEN** a reader picks dark mode and opens another page
- **THEN** the other page is shown in dark mode

### Requirement: Built-in search
The site SHALL ship a static full-text search index built at build time, with no external search service.

#### Scenario: Search without a network service
- **WHEN** the built site is served as static files with no other service
- **THEN** search returns results for text on the site's pages

### Requirement: Not-found page
Requests for paths that don't exist SHALL get a not-found page in the site's style with a way back to the documentation and the home page.

#### Scenario: Mistyped URL
- **WHEN** a visitor opens a path that is not part of the site
- **THEN** the server answers with the site's not-found page

### Requirement: Crawler rules and sitemap location
The site SHALL publish a `robots.txt` at its root that allows every crawler to index every page and gives the absolute URL of the sitemap index.

#### Scenario: Sitemap announced to crawlers
- **WHEN** a crawler requests `/robots.txt`
- **THEN** the file has a `User-agent: *` group with `Allow: /` and a `Sitemap: https://taxilane.dev/sitemap-index.xml` line
