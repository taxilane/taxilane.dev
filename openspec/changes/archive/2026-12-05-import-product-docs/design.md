# Design

## Context

The repository only holds agent guidelines and OpenSpec. The product documentation lives in `docs/` of the product repository (`CiroFeliu/ShogunAi`, being renamed to Taxilane) and is built there with MkDocs Material and the `mkdocs-static-i18n` plugin (`docs_structure: suffix`): `page.md` is English, `page.es.md` is Spanish, and links always point to the English file name (`../agents.md#elegir-el-runner`), which the plugin resolves to the same language. The pages use a few MkDocs extensions: admonitions (`!!! note "Title"`), `attr_list` heading ids (`{#id}`), Mermaid fences, tables and raw HTML-like placeholders in prose (`<repo-url>`). The navigation and its Spanish labels are declared in `mkdocs.yml` (`nav` and the i18n plugin's `nav_translations`). A changelog page is generated there by a MkDocs hook (`scripts/mkdocs/changelog_hook.py`) from `.github/release-notes/<version>[.es].md`: a title, an intro linking to all GitHub releases, then per version, newest first, a `## <version>` heading, a link to its release and its notes with headings shifted to start at level three; Spanish falls back to English per version. It has no file in `docs/`.

The Astro + Starlight scaffold (locales, Pagefind search, theme picker, untranslated-content fallback) comes from `bootstrap-site`.

The product's `main` branch holds published versions (only release branches merge into it); `develop` holds the next version.

## Goals / Non-Goals

**Goals:**

- A single build command that pulls the docs and builds the whole site, identical locally and in CI.
- Pages that read like the MkDocs build: same anchors, same navigation, same callouts.

**Non-Goals:**

- Versioned documentation (one ref per build).
- Changing anything in the product repository.

## Decisions

### Astro + Starlight, docs under `/docs/`

Starlight's content collection lives in `src/content/docs/`. The importer writes English pages to `src/content/docs/docs/` and Spanish ones to `src/content/docs/es/docs/`, so URLs are `/docs/...` and `/es/docs/...` and the root `/` and `/es/` stay free for the landing (`add-landing-page`). The locales, search, theme picker and fallback notice set up by `bootstrap-site` cover the language, search and fallback requirements of `docs-site` without custom code.

Alternative considered: keeping MkDocs Material and only building a custom landing. Rejected because the stack is a decision already taken and one toolchain is simpler to build and deploy.

### Import script run before `astro build`

A Node script (`scripts/import-docs.mjs`, invoked by `npm run build` and `npm run dev` before Astro) does:

1. Reads `DOCS_REPOSITORY` (default `CiroFeliu/ShogunAi`) and `DOCS_REF` (default `main`) from the environment, with a `DOCS_LOCAL_PATH` override that reads a local checkout instead, for previewing unpushed docs.
2. Shallow, sparse, blobless clone into `.docs-source/` (`git clone --depth 1 --filter=blob:none --sparse --branch <ref> https://github.com/<repo>.git`, then `git sparse-checkout set --no-cone /docs/ /mkdocs.yml /.github/release-notes/`), run with `execFile` and argument arrays. No token: the repository is public.
3. Clears and regenerates `src/content/docs/docs/`, `src/content/docs/es/docs/`, `src/assets/docs/`, `src/generated/sidebar.json` and `src/generated/docs-source.json` (`{ repository, ref, commit }`, the commit from `git rev-parse HEAD` in the clone, or in the local checkout); all of them and `.docs-source/` are git-ignored. `docs-source.json` is the contract `deploy-to-server` reads for its build information.
4. Exits non-zero with `Could not import docs from <repo>@<ref>: <reason>` on any failure.

`main` as the default ref: the site documents what users can install. A preview of `develop` is one variable away.

Alternative considered: a GitHub tarball download over HTTPS. Rejected only because Git is already required everywhere and a sparse clone keeps the transfer to `docs/`.

### Markdown transformation as small pure functions

The importer converts each file through a pipeline of pure string functions, each unit-tested with fixtures taken from real pages (`node --test`):

- **Title**: first `# ` line outside code fences becomes front matter `title`; the line is removed.
- **Admonitions**: `!!! <type> ["title"]` + 4-space-indented block becomes Starlight's `:::<kind>[title]` directive with the block dedented. Mapping: `note`, `info`, `abstract`, `example`, `question` → `note`; `tip`, `success` → `tip`; `warning` → `caution`; `danger`, `failure`, `bug` → `danger`. Collapsible `???` becomes the same directive (no collapsing in v1).
- **Links**: relative `.md` targets are resolved against the source file's folder, `index.md` maps to the folder URL, and the locale prefix of the page being written is added; the fragment is kept. Targets that resolve outside `docs/` become `https://github.com/<repo>/blob/<ref>/<path>`. Absolute and external URLs are untouched.
- **Images**: every non-Markdown file of `docs/` is copied once to `src/assets/docs/`, keeping its path; image paths are rewritten to a relative path from the generated page to that copy (plain links to such files and images outside `docs/` point to GitHub), so Astro optimizes and fingerprints them for both locales.
- **Front matter extras**: `editUrl` pointing to `https://github.com/<repo>/edit/<ref>/docs/<source file>` (the Spanish source for Spanish pages).

Pages are written as `.md`, not `.mdx`, so prose like `<repo-url>` is not parsed as JSX.

### Heading anchors: a hast plugin with MkDocs' slugify

Astro's default ids (github-slugger) keep accents (`dispositivos-físicos`) where MkDocs' `toc` strips them (`dispositivos-fisicos`), and every cross-page fragment in the product docs is written for MkDocs. Astro 7 renders Markdown with Sätteri, whose plugins are mdast and hast visitors rather than remark and rehype plugins (those would need the `unified` processor installed separately), so the plugins of this change are Sätteri plugins registered with `satteri({ mdastPlugins, hastPlugins })` in `astro.config.mjs`, ahead of the ones Starlight and Expressive Code add. A small hast plugin (`src/markdown/heading-ids.mjs`) reimplements Python-Markdown's `slugify` (NFKD normalize, drop non-ASCII, drop characters other than word characters, spaces and hyphens, trim, lowercase, collapse spaces and hyphens into `-`), de-duplicates ids with `_1`, `_2` like MkDocs, and honours a trailing `{#id}` on the heading text (removing it). Astro's heading collector keeps existing ids, so Starlight's table of contents uses the same anchors.

### Changelog ported from the product's hook

The importer ports the hook's logic to the same small pure functions (collect releases by semantic version, newest first; per-version Spanish fallback; heading shift that skips fenced code and caps at level six; page rendering) and writes `changelog.md` for each locale before the general transformation, so it gets a title, MkDocs-compatible anchors and link handling like any other page. The intro, link and empty-state texts are the product's own, in both languages. The functions are tested with the same cases as the hook's unit tests in the product repository.

Alternative considered: running the product's Python hook (or MkDocs itself) in the build. Rejected because it adds a Python toolchain to a Node build for 80 lines of logic; the trade-off is that a change to the hook in the product needs the same change here, noted in the risks.

### Sidebar generated from `mkdocs.yml`

`mkdocs.yml` contains a Python-specific tag (`!!python/name:...`), so it is parsed with a YAML schema that accepts unknown tags as plain values. The importer walks `nav` and emits Starlight sidebar items: groups become `{ label, translations: { es }, items }`, pages become `{ label, translations: { es }, link: '/docs/<slug>/' }`, and entries whose file is neither in `docs/` nor generated (the changelog) are dropped. `astro.config.mjs` reads `src/generated/sidebar.json`. Starlight adds the `/es` prefix to links in the Spanish sidebar itself.

### Mermaid rendered client-side

Six pages have Mermaid diagrams (including `gitGraph`). Rendering at build time (`rehype-mermaid`) needs a headless browser in CI; client-side rendering needs only a script. The importer leaves the fences as they are, an mdast plugin (`src/markdown/mermaid.mjs`) turns `mermaid` code blocks into `<pre class="mermaid">` before Expressive Code sees them, and a script in an override of Starlight's `MarkdownContent` component loads Mermaid only on pages that have a diagram and re-renders with its `dark` or `default` theme when Starlight's theme changes (`data-theme` on `<html>`). Mermaid splits itself into lazily loaded chunks, some over Vite's 500 kB warning threshold; since they only load on diagram pages, the threshold is raised to 1600 kB to keep the build free of warnings.

### Link validation with `starlight-links-validator`

The plugin checks internal links and fragments at build time and fails the build, which satisfies "no link is broken" from the validation rules automatically. It only knows Starlight's pages, so `/` and `/es/` (the landing's own pages, linked from the not-found pages) are excluded from the check.

## Risks / Trade-offs

- [The product docs gain a construct the importer doesn't know] → the importer leaves unknown syntax as plain Markdown, and the link validator plus the build-without-warnings rule catch most breakage at the PR that bumps the content; a scheduled build (deployment change) surfaces it within a day.
- [A broken link in the product docs blocks every site build] → intended: the live site stays on the last good build, and the error names the page to fix in the product repository.
- [Client-side Mermaid shifts layout and needs JavaScript] → only six pages, the source text is shown as a code block until it renders.
- [MkDocs slug edge cases (emoji, CJK)] → not present in the docs; the slugify function is tested against headings from the real pages.
- [The product changes its changelog hook (texts, layout, file naming)] → the ported functions mirror the hook's tests; a divergence shows up as a visible difference between the two builds, and the importer's tests name the hook they port.
- [The product repository is renamed] → GitHub redirects the old name, and `DOCS_REPOSITORY` is changed in one place (the workflow and `README.md`).

## Migration Plan

New site; nothing to migrate. Rollback is reverting the merge.
