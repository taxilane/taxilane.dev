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
- `npm run check` type-checks the site.

## Landing page

The home page (`/` and `/es/`) is built from `src/components/landing/`, rendered by `src/pages/index.astro` and `src/pages/es/index.astro`.

- Copy, in English and Spanish with the same keys: `src/i18n/landing.ts`. In the problem's list and the feature descriptions, wrap a term in backticks to show it as code.
- Install commands and the releases link: `src/data/install.ts`; the product repository comes from `DOCS_REPOSITORY` (`src/data/repository.ts`).
- Demo videos and their posters: `public/videos/<name>.<language>.mp4` and `.webp`.
- Colors for the landing and the docs, in light and dark mode: `src/styles/theme.css`.
- Favicon, docs logo (one per theme) and social image: `public/favicon.svg`, `src/assets/taxilane-mark-light.svg` and `-dark.svg`, and `public/og-image.png`.

`npm run check` type-checks the site, so a key missing in one language fails it.

## Documentation source

The import shallow-clones `docs/`, `mkdocs.yml` and `.github/release-notes/` from the product repository over HTTPS (Git is required, no token), and generates the pages, the sidebar and the changelog. Nothing it generates is committed: `.docs-source/`, `src/content/docs/docs/`, `src/content/docs/es/docs/`, `src/assets/docs/` and `src/generated/` are ignored by Git. It also writes `src/generated/docs-source.json` with the repository, ref and commit it imported.

Three environment variables choose the source:

- `DOCS_REPOSITORY`: the GitHub repository, `CiroFeliu/Taxilane` by default.
- `DOCS_REF`: the branch or tag, `main` by default (the published version).
- `DOCS_LOCAL_PATH`: a local checkout of the product repository to read instead of cloning, to preview unpushed docs. Edit links and links outside `docs/` still use `DOCS_REPOSITORY` and `DOCS_REF`.

For example, `DOCS_REF=develop npm run build` builds the next version's docs, and `DOCS_LOCAL_PATH=~/projects/product npm run dev` previews a local checkout.

Documentation fixes go to `docs/` in the product repository, never here.

Every build writes `public/build-info.json` (git-ignored) with the site commit and the documentation repository, ref and commit it was built from. The live copy at `https://taxilane.dev/build-info.json` shows which build and which documentation are published.

## Deployment

The site is self-hosted. Two GitHub Actions workflows take care of it:

- `ci.yml` runs on every pull request to `develop`: `npm ci`, `npm test` and `npm run build`, failing if the build prints any warning (`scripts/check-build-warnings.mjs` checks the build log).
- `deploy.yml` reuses that build and then publishes `dist/` to the server with `rsync` over SSH, purges Cloudflare's cache and checks that the live site reports the commit just built and answers on `/`, `/es/`, `/docs/` and `/es/docs/`. Nothing is uploaded if the tests or the build fail.

`deploy.yml` runs on:

- every push to `develop`;
- a manual run (`workflow_dispatch`), with an optional `docs-ref` input to build the documentation from another ref of the product repository;
- a `repository_dispatch` event of type `product-docs-updated`, which the product repository sends when its documentation changes on `main` (`POST /repos/taxilane/taxilane.dev/dispatches` with `{"event_type": "product-docs-updated"}`, using a fine-grained token limited to this repository);
- a daily schedule, so the documentation is never more than a day behind even if that event never arrives.

Publications never overlap: they share one concurrency group and a new run waits for the one in progress instead of cancelling it. GitHub keeps only one waiting run per group, so if a third trigger arrives meanwhile, it replaces the waiting one; that is harmless for runs that build `develop`, but a manual run with a pinned `docs-ref` may need to be started again.

The publishing job runs in the `production` environment and reads everything about the server from its secrets:

- `DEPLOY_SSH_KEY`: private half of a deploy-only key that the server restricts to writing into the site's folder.
- `DEPLOY_KNOWN_HOSTS`: the server's host keys, as printed by `ssh-keyscan -p <port> <host>` (entries take the `[host]:port` form when the port isn't 22).
- `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`: where to connect.
- `CLOUDFLARE_PURGE_TOKEN`: an API token limited to purging the cache of the `taxilane.dev` zone.
- `CLOUDFLARE_ZONE_ID`: that zone's identifier.

To roll back, revert the offending merge on `develop`: the push publishes the reverted site. A manual run on a branch or tag that points at an earlier commit (one that already has `deploy.yml`) publishes it right away, but only until the next scheduled or triggered run publishes `develop` again.

## License

[Apache License 2.0](LICENSE).
