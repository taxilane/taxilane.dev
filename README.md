# taxilane.dev

Website and documentation for [Taxilane](https://taxilane.dev), a tool to run several coding agents in parallel, each in its own Git worktree.

The documentation itself lives in the product repository and is pulled in at build time.

## Run locally

The site is built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) and needs Node.js 22.23.4 or later (`.nvmrc` selects Node 22).

- `npm install` installs the dependencies.
- `npm run dev` imports the documentation and starts a development server at `http://localhost:4321`.
- `npm run build` imports the documentation and builds the static site into `dist/`. It fails on a broken internal link or heading anchor.
- `npm run preview` serves `dist/` locally.
- `npm run import-docs` only imports the documentation.
- `npm test` runs the unit tests.

## Documentation source

The import shallow-clones `docs/`, `mkdocs.yml` and `.github/release-notes/` from the product repository over HTTPS (Git is required, no token), and generates the pages, the sidebar and the changelog. Nothing it generates is committed: `.docs-source/`, `src/content/docs/docs/`, `src/content/docs/es/docs/`, `src/assets/docs/` and `src/generated/` are ignored by Git. It also writes `src/generated/docs-source.json` with the repository, ref and commit it imported.

Three environment variables choose the source:

- `DOCS_REPOSITORY`: the GitHub repository, `CiroFeliu/ShogunAi` by default.
- `DOCS_REF`: the branch or tag, `main` by default (the published version).
- `DOCS_LOCAL_PATH`: a local checkout of the product repository to read instead of cloning, to preview unpushed docs. Edit links and links outside `docs/` still use `DOCS_REPOSITORY` and `DOCS_REF`.

For example, `DOCS_REF=develop npm run build` builds the next version's docs, and `DOCS_LOCAL_PATH=~/projects/product npm run dev` previews a local checkout.

Documentation fixes go to `docs/` in the product repository, never here.

## License

[Apache License 2.0](LICENSE).
