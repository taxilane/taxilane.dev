# Tasks

## 1. Repository files

- [ ] 1.1 Point `.github/workflows/ci.yml` (`pull_request` branches) and `.github/workflows/deploy.yml` (`push` branches) at `main`; verify with `actionlint` and that no `develop` remains in either workflow
- [ ] 1.2 Update `AGENTS.md` (Git section and the archive line) and `README.md` (`ci.yml`, the push trigger, concurrency and rollback) to name `main`, leaving `DOCS_REF=develop` untouched; verify with `grep -rn develop` that only references to the product repository remain outside archived changes
- [ ] 1.3 Add `.github/dependabot.yml` with the `npm` and `github-actions` ecosystems at `/`, weekly, one group per ecosystem matching every dependency, `target-branch: main`; verify that it parses as YAML and matches Dependabot's configuration schema
- [ ] 1.4 Validate per `AGENTS.md`: `npm test` passes and `npm run build` prints no warnings

## 2. After the merge (Ciro confirms the merge first)

- [ ] 2.1 Rename `develop` to `main` on GitHub with the branch rename endpoint; verify the default branch is `main`
- [ ] 2.2 Remove the `develop` deployment branch policy from the `production` environment; verify only `main` remains
- [ ] 2.3 Check that the first deploy from `main` passes (start it manually if no trigger arrives); verify the live `build-info.json` reports its commit
- [ ] 2.4 Rename the local `develop` branch to `main` in the main checkout and point it at `origin/main`; verify `git status` there tracks `origin/main`
