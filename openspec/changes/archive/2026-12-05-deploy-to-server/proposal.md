# Proposal

## Why

The site builds (`bootstrap-site`, then `import-product-docs` and `add-landing-page`) but is not served anywhere. It has to go live at `taxilane.dev` on Ciro's own server and stay in step with the product documentation without anyone remembering to redeploy it.

## What Changes

- Add a CI workflow that builds and tests the site on every pull request.
- Add a deploy workflow that builds the site and uploads it to the server over rsync with a new deploy-only SSH key, on every push to `develop`, on demand, when the product repository signals that its documentation changed, and on a daily schedule as a safety net.
- Purge Cloudflare's cache after each upload and check the live site afterwards, failing the run if it doesn't serve the build that was just uploaded.
- Write a small build-info file with the site commit and the documentation repository, ref and commit the build used.
- Describe, as manual tasks for Ciro, the server and Cloudflare setup (deploy key restricted to writing into the site folder, Caddy site block, DNS, origin certificate, secrets and the product-side trigger), without naming any server specifics in the repository.

## Capabilities

### New Capabilities

- `site-deployment`: how the site is checked on pull requests, published to production, kept in step with the product documentation, and verified after publishing.

### Modified Capabilities

None.

## Impact

- New workflows under `.github/workflows/` (`ci.yml`, `deploy.yml`) and a `production` environment with secrets in the repository settings.
- A new deploy-only SSH key and a Cloudflare API token scoped to purging the `taxilane.dev` zone, both created by Ciro and stored only as GitHub Actions secrets.
- A follow-up workflow in the product repository to notify the site when `docs/` changes on its published branch, which needs a token able to dispatch events to `taxilane/taxilane.dev`.
- Builds on `bootstrap-site` and can be developed in parallel with the other two; it reads the documentation source from `src/generated/docs-source.json`, written by `import-product-docs`, and its first publication happens once all three are merged.
