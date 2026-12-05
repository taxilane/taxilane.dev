# Tasks

## 1. Build information

- [x] 1.1 Make the build write `public/build-info.json` (site commit, plus the docs repository, ref and commit read from `src/generated/docs-source.json` when present) and git-ignore it, with `node --test` tests for both cases; verify its contents after `npm run build` locally

## 2. Workflows

- [x] 2.1 Add `.github/workflows/ci.yml` (pull requests to `develop`: `npm ci`, `npm test`, build failing on warnings), with `contents: read` and no persisted credentials; verify with `actionlint`, that the warning check fails on a build log containing a warning and passes on a clean one, and that it runs and passes on this change's pull request
- [x] 2.2 Add `.github/workflows/deploy.yml` (push to `develop`, `workflow_dispatch` with an optional `docs-ref` input, `repository_dispatch` `product-docs-updated`, daily `schedule`; `production` environment; fixed concurrency group without cancellation) that builds and tests before any upload; verify with `actionlint` and by reading that no host, user, port, key or server path appears in the file
- [x] 2.3 Add the upload, Cloudflare purge and live verification steps (`build-info.json` commit match with retries, 200 on `/`, `/es/`, `/docs/`, `/es/docs/`); verify with `actionlint` and a dry review of the step order (no upload step reachable after a failed build)
- [x] 2.4 Document deployment in `README.md` at the level of this design (triggers, secret names, what the product trigger sends, how to roll back) without any server specifics; verify against the public repository rules in `AGENTS.md`

## 3. Manual setup (Ciro)

- [x] 3.1 Ciro creates a new ed25519 key pair for this site only and adds its public half to the server with a forced write-only `rrsync` command limited to the site folder and `restrict`; verified when an SSH login with the key is refused and a test `rsync` of a dummy file lands only in the site folder
- [x] 3.2 Ciro adds the Caddy site block for `taxilane.dev` (static files, `404.html`, cache headers for `/_astro/*`, `/videos/*`, HTML and `build-info.json`, `www` redirect) with a Cloudflare origin certificate; verified when the server answers for the domain with a placeholder page
- [x] 3.3 Ciro creates proxied DNS records for `taxilane.dev` and `www` in Cloudflare with SSL mode Full (strict), and an API token limited to cache purge on that zone; verified when `https://taxilane.dev` serves the placeholder through Cloudflare
- [x] 3.4 Ciro creates the `production` environment in `taxilane/taxilane.dev` with `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`, `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`, `CLOUDFLARE_PURGE_TOKEN` and `CLOUDFLARE_ZONE_ID`, then deletes every local copy of the private key; verified when `gh secret list --env production` lists the seven names
- [x] 3.5 Ciro documents the server-side setup and the tokens' expiry dates in his private server docs; verified by Ciro

## 4. First publication

- [ ] 4.1 Run the deploy workflow manually from this branch's merge commit on `develop` and verify the run passes, `https://taxilane.dev/build-info.json` reports that commit, and the landing and docs work in a browser in both languages and both themes

## Workflow follow-up

- Run `code-review high` on the change and fix what holds up.
- Archive the change with `openspec archive deploy-to-server` before opening the pull request.
- In the product repository, as its own change: a workflow that sends `repository_dispatch` (`product-docs-updated`) to `taxilane/taxilane.dev` when `docs/**` or `mkdocs.yml` change on `main`, using a fine-grained token Ciro creates and stores there as a secret.
