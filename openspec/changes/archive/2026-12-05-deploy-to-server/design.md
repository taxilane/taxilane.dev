# Design

## Context

The site is served from Ciro's own server by Caddy, behind a Cloudflare-proxied zone with a Cloudflare origin certificate. The publishing pattern is a proven one: a GitHub Actions job builds the static files, writes a deploy key and the server's known host keys from secrets, uploads with `rsync` over SSH to a key that the server restricts to a write-only `rrsync` into the site's folder, purges Cloudflare's cache and checks the live site. This site gets its own key, its own secrets and its own Caddy site.

The site's documentation comes from the product repository's `main` branch by default (`import-product-docs`).

## Goals / Non-Goals

**Goals:**

- Zero manual steps after setup: merges and documentation releases go live by themselves.
- Nothing in this public repository that helps locate or access the server.

**Non-Goals:**

- Preview deployments for pull requests.
- Automating the server or Cloudflare setup.
- Implementing the product-side workflow in this repository (it belongs to the product repository).

## Decisions

### Two workflows: `ci.yml` and `deploy.yml`

`ci.yml` runs on `pull_request` to `develop`: `npm ci`, `npm test`, `npm run build`, failing on any `warn`/`warning` line from Astro (the build output is captured and checked) since the repository's validation rule is a build without warnings. `deploy.yml` runs the same steps and then publishes; it triggers on `push` to `develop`, `workflow_dispatch`, `repository_dispatch` of type `product-docs-updated`, and `schedule` once a day. Its `concurrency` group is fixed (`deploy-site`) with `cancel-in-progress: false`, which queues runs instead of overlapping or cancelling them. It runs in a `production` environment so its secrets are not available to pull request runs.

`deploy.yml` reuses `ci.yml` through `workflow_call` as its build job, which uploads `dist/` as an artifact; a second job, the only one in the `production` environment, downloads it and publishes. The build, which runs third-party packages and the imported documentation, never shares a runner with the deploy key, and the build steps are defined once. GitHub runs `run` steps with `pipefail` only when `shell: bash` is explicit, so both workflows set it as the default and a failing build piped through `tee` still fails the step.

Both workflows set `permissions: contents: read` and check out without persisting credentials.

### rsync to a write-only key

Secrets: `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`, `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`. The key and known hosts are written to `~/.ssh` with strict permissions; `rsync -rlz --delete --delete-after --delay-updates --checksum` uploads `dist/` to `"$DEPLOY_USER@$DEPLOY_HOST:"` with `StrictHostKeyChecking=yes` and `IdentitiesOnly=yes`. The destination is empty because the server-side `rrsync -wo <site folder>` forced command fixes the folder, so the workflow never contains a server path. `--delete-after` and `--delay-updates` keep the old build serving until every new file has arrived.

Alternatives considered: Cloudflare Pages or GitHub Pages (rejected: hosting on the own server is a decision already taken) and pushing a Docker image (rejected: a static site needs no runtime).

### Cloudflare purge and live check

Secrets `CLOUDFLARE_PURGE_TOKEN` (a token limited to cache purge on the `taxilane.dev` zone) and `CLOUDFLARE_ZONE_ID`. After the upload, the job purges everything and fails if Cloudflare doesn't answer `success: true`. It then fetches `/build-info.json` with retries until it reports the commit just built (up to about a minute), and checks that `/`, `/es/`, `/docs/` and `/es/docs/` answer 200.

### `build-info.json` generated at build time

The import step records the documentation repository, ref and resolved commit in `src/generated/docs-source.json` (contract defined in `import-product-docs`). A small script run after the import writes them, with the site commit (`GITHUB_SHA` or `git rev-parse HEAD` locally), to `public/build-info.json` (git-ignored); until the import exists it writes the site commit alone, so this change can be built and tested in parallel. It doubles as the verification target and as a quick way to see which documentation is live.

### Daily schedule as a safety net for the product trigger

The product repository's workflow (follow-up there) sends `repository_dispatch` with `event_type: product-docs-updated` when `docs/**` or `mkdocs.yml` change on `main`, using a fine-grained token with access only to `taxilane/taxilane.dev` (contents: read and write is what the dispatch API requires). Because that token and workflow live outside this repository and can expire or break, the daily scheduled run guarantees that documentation is never more than a day behind.

### Manual setup by Ciro, described without specifics

The tasks list what Ciro does on the server, in Cloudflare and in GitHub settings, at the level of detail of this design. The exact values (host, user, paths, Caddy config, certificate names) go only into the server's private documentation and the repository's secrets.

The Caddy site block needs: serve the site folder as static files, `index.html` for folder URLs, the site's `404.html` for missing paths (and `/es/404/index.html` for missing paths under `/es/`), `Cache-Control: public, max-age=31536000, immutable` for `/_astro/*`, a long cache for `/videos/*`, `no-cache` for HTML and `build-info.json`, and `www.taxilane.dev` redirecting to the apex.

## Risks / Trade-offs

- [Daily runs publish even when nothing changed] → a run costs about two minutes of Actions time; rsync with `--checksum` uploads only what changed.
- [A broken product doc link blocks deploys of site changes too] → intended (no broken links reach production); the failure names the product page to fix, and `DOCS_REF` can be pinned temporarily from the workflow dispatch input.
- [The dispatch token expires] → the daily run covers it; the token's expiry date goes into Ciro's private notes.
- [Secrets leak through logs] → no step echoes secrets, `set -x` is never used, and GitHub masks secret values.

## Migration Plan

1. Ciro does the manual setup (server, Cloudflare, secrets).
2. Merge this change; the push to `develop` triggers the first publication.
3. Rollback: revert the merge on `develop`, which publishes the reverted site. A `workflow_dispatch` run on a branch or tag pointing at an earlier commit works as a stopgap until the next run publishes `develop` again.
