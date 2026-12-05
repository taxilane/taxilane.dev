# Tasks

## 1. Project scaffold

- [ ] 1.1 Create the Astro + Starlight project (`package.json` with `engines.node >= 22`, `astro.config.mjs`, `src/content.config.ts`, `tsconfig.json`), with English as root locale and Spanish under `es`, site title "Taxilane" and a link to the product repository; verify `npm run build` succeeds on an empty docs collection
- [ ] 1.2 Add `.docs-source/`, `src/content/docs/docs/`, `src/content/docs/es/docs/`, `src/assets/docs/` and `src/generated/` to `.gitignore`; verify with `git status` after a build that nothing generated shows up

## 2. Documentation import

- [ ] 2.1 Write the source fetcher (`DOCS_REPOSITORY`, `DOCS_REF`, `DOCS_LOCAL_PATH`, sparse shallow clone with `execFile` argument arrays, clear error naming repository and ref); verify by building against the default source, against `DOCS_REF=develop`, and against a non-existent ref (fails with the expected message)
- [ ] 2.2 Write the file mapper (`page.md` → `docs/page.md`, `page.es.md` → `es/docs/page.md`, `index.md` handling, asset copy) with `node --test` unit tests; verify the generated tree mirrors `docs/` for both languages
- [ ] 2.3 Write the title, admonition and link transforms as pure functions with `node --test` fixtures taken from real pages (admonition with custom title, Spanish link with fragment, link outside `docs/`, image path); verify the tests pass
- [ ] 2.4 Write the sidebar generator from `mkdocs.yml` (unknown YAML tags tolerated, `nav_translations` for Spanish, missing pages dropped) with unit tests; verify the generated sidebar matches the MkDocs navigation minus the changelog
- [ ] 2.5 Wire `npm run dev` and `npm run build` to run the import first, and add `editUrl` front matter per page; verify the edit link of `/es/docs/agents/` targets `docs/agents.es.md`

## 3. Rendering fidelity

- [ ] 3.1 Add the MkDocs-compatible heading-id rehype plugin (slugify, de-duplication, `{#id}`) with unit tests; verify `/es/docs/guide/providers/#dispositivos-fisicos` lands on its heading
- [ ] 3.2 Add client-side Mermaid rendering that follows the Starlight theme; verify the `gitGraph` diagram on `/docs/process/branching/` renders in light and dark mode
- [ ] 3.3 Add `starlight-links-validator`; verify the build passes with the real docs and fails when a fixture page links to a missing page

## 4. Documentation and validation

- [ ] 4.1 Document in `README.md` how to install, run (`npm run dev`), build, run the tests, and point the build at another repository, ref or local checkout; verify each documented command works as written
- [ ] 4.2 Validate end to end: `npm run build` with no warnings, then check in a browser (light and dark, English and Spanish) the docs home, a guide page with callouts, a page with a Mermaid diagram, an English-only page under `/es/`, search in both languages and the language switcher

## Workflow follow-up

- Run `code-review high` on the change and fix what holds up.
- Archive the change with `openspec archive import-product-docs` before opening the pull request.
