# AGENTS.md

Style and process guidelines for AI agents working in this repository. **This is not project documentation**: `README.md` explains how to run and build the site, and OpenSpec `design.md` files capture why a specific change was built the way it was. This file is the single source of guidelines; `CLAUDE.md` and any other tool-specific file redirect here instead of duplicating content.

Project-specific conventions belong in this file, not in an AI agent's personal or auto memory, so any agent or teammate picks up the same context regardless of machine.

## Project

`taxilane.dev` is the website of Taxilane, a tool to run several coding agents in parallel, each in its own Git worktree. It is a static site built with Astro and Starlight: a landing page plus the product documentation, in English (default) and Spanish, with search and dark mode.

- The documentation's source of truth is `docs/` in the product repository (`CiroFeliu/Taxilane`, formerly `CiroFeliu/ShogunAi`). The site pulls it at build time and never keeps an edited copy: fixes to the documentation go to the product repository, by pull request there.
- The product repository and the ref the site builds from are configuration, not hardcoded, so the site can build from another repository or ref without code changes.
- The site is self-hosted on Ciro's own server, not on GitHub Pages or Cloudflare Pages: a GitHub Actions workflow builds it and uploads it over rsync with a deploy-only SSH key that can only write into the site's folder. The server serves it behind a Cloudflare-proxied zone. The design rationale lives in the change that introduces the deployment; server-side operational details live in Ciro's private server docs, not in this repo.

## Public repository

`taxilane/taxilane.dev` is a **public** GitHub repo. Everything committed (code, OpenSpec artifacts, workflow files, commit messages, pull request bodies, issues) is published permanently: force-pushing or rewriting history afterwards does not unpublish it (forks, clones, caches, GitHub's retention of dangling commits). Treat every commit as a public post.

Never commit:

- Secrets of any kind: deploy keys, API tokens (Cloudflare included), analytics IDs tied to a private account, passwords, private SSH/TLS keys, `.env` files. They live in GitHub Actions secrets and are injected at build or deploy time.
- Operational details of Ciro's server: IPs, hostnames, SSH hosts and aliases, usernames, filesystem paths on the server, `authorized_keys` entries, firewall rules, Caddy or Docker config, certificate file names. The repo may describe the deployment architecture at the level of the Project section above; the deploy workflow reads every specific from secrets.
- Content copied from Ciro's private files or notes, including any machine-local agent instructions, and strategy, figures or plans about the product that aren't already public.
- Personal data beyond what the site intentionally publishes, and anyone else's data. Examples and screenshots use generic placeholders (`~/projects/main-repo`, `TASK-123`), never an employer's identifiers or a real home directory.
- Machine-specific state: absolute paths containing a home directory, `.claude/settings.local.json`, IDE workspace files, logs, build outputs.

Public copy doesn't go up without Ciro's explicit OK. Before committing, pushing or opening a pull request with new or changed landing text, open the built page for him to read the final text in both languages, and wait for an explicit "go ahead" in chat. Answers to review questions, a brief or an earlier approval don't count: the OK is for that exact text. The pulled documentation is exempt, since it was already reviewed in the product repository.

Before every commit, review `git diff --staged` for the above, stage explicit paths instead of `git add -A`/`git add .`, and add any new kind of local or generated file to `.gitignore` instead of leaving it to chance. Before every push, review what is about to go out against its base. If something sensitive was already committed or pushed, stop and tell Ciro immediately instead of silently amending or force-pushing: a leaked secret must be rotated first, history cleanup is secondary.

## Code style

- All code is written in English: identifiers and commit messages. Spanish is only for the Spanish pages of the site.
- No comments in code of any kind: clear names and small components instead.
- Shell commands in scripts are run as argument lists, never as strings for a shell to parse.
- Colors come from the theme's tokens and adapt to light and dark mode; never hardcode a color that doesn't.
- Every page exists in both languages: when you add or change an English page of the site's own content, update its Spanish counterpart in the same change.

## How to document

| What you're documenting | Where |
|---|---|
| Design decision for a specific change | The change's `design.md` in OpenSpec (`openspec/changes/<name>/`) |
| How to run, build and deploy the site | `README.md` |
| Product documentation | `docs/` in the product repository, never here |
| Style and behavior guidelines for AI | This file |

Rules:

- Non-trivial changes are planned with OpenSpec (`/opsx:propose` → `/opsx:apply` → `/opsx:archive`) before being implemented. OpenSpec artifacts are written in English.
- Keep each OpenSpec change scoped to one independently shippable slice (the landing, the documentation import, the deployment) so changes stay parallelizable and reviewable on their own.
- Use the `openspec` CLI (`openspec archive`, `openspec validate`, `openspec list`) for all OpenSpec operations: never hand-edit `openspec/specs/` or move folders under `openspec/changes/` by hand.
- Archive a change right after its implementation is validated, in the same branch and before opening the pull request. Sync with `main` before archiving, and don't archive a change you don't own.

## Validation

A change is validated when the site builds without warnings, its pages have been checked in a browser in both languages and in light and dark mode, and no link is broken.

## Git

- Commit messages are always in English.
- `main` is the default branch, and every push to it is published to production. Each change gets its own worktree and branch (`feature/<id>` or `fix/<id>`) and reaches `main` by pull request.
