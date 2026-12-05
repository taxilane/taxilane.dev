# Design

## Context

`bootstrap-site` sets up the Astro + Starlight project; `import-product-docs`, developed in parallel, puts the documentation under `/docs/` and `/es/docs/`, leaving `/` and `/es/` free. Starlight already provides the theme picker (persisted in `localStorage` under `starlight-theme` and applied as `data-theme` on `<html>`), the language picker and its color tokens (`--sl-color-*`).

Two demo videos exist, each in an English and a Spanish version (1280×720 H.264 with AAC audio, 2½ minutes, about 4.4 and 5.5 MB), published with the author's blog posts about the product. They still show the old name, ShogunAi.

## Goals / Non-Goals

**Goals:**

- A landing that feels like part of the same site as the docs, not a separate template.
- Fast first load: static HTML, no client framework, videos fetched only on play.

**Non-Goals:**

- Re-recording the demos with the Taxilane name (follow-up once the rename ships).
- Analytics, newsletter, blog or pricing sections.
- Generating the install commands from the imported docs.

## Decisions

### Custom Astro pages, not Starlight's splash template

`src/pages/index.astro` and `src/pages/es/index.astro` render one `Landing.astro` component with a locale prop; all copy lives in `src/i18n/landing.ts` as one object per language with the same keys (a type check fails if a key is missing in one language: `npm run check` runs `astro check`, added as a development dependency). Starlight's `splash` template was considered, but its hero and card grid can't hold the video section and the install tabs without overriding most of it.

The landing has its own small header (logo, Docs, GitHub, language switcher, theme picker). The theme picker is a tiny script that reads and writes the same `starlight-theme` key and sets `data-theme` before first paint, so the choice carries both ways between landing and docs.

### Airport-signage theme on Starlight's tokens

One CSS file (`src/styles/theme.css`, registered in Starlight's `customCss` and imported by the landing) sets Starlight's accent and gray scales for both `[data-theme='dark']` and `[data-theme='light']`: asphalt grays, signage yellow as accent in dark mode, and a darker amber in light mode that keeps text contrast at WCAG AA. Landing-only decoration (dashed taxiway centerline dividers, the yellow-on-black location-sign style for section labels, monospace for commands) uses those same custom properties, never hardcoded colors. Fonts: the system UI stack for text and the system monospace stack for commands, so no web font is downloaded.

The colors follow Taxilane's planned visual identity in the product repository: brand yellow `#F5C518` on asphalt `#1B1E24`, and the desktop app's own gray scale mapped onto Starlight's grays. Text accents in light mode use `#856100` (5.7:1 on white), darker than the brand amber `#A37800`, which is only used for the mark. Its exported logo doesn't exist yet, so `public/favicon.svg`, the docs logo (`src/assets/taxilane-mark-light.svg` and `-dark.svg`, one per theme), the inline header mark and the social image draw a provisional version of its described mark (a taxiway trunk with two branches ending in stands) by hand; they are replaced by the exported logo once the product publishes it. The favicon and the social image are self-contained tiles (yellow mark on asphalt) shown outside the page's theme, so they keep fixed colors.

### Videos served as static files, per language

The four files are copied to `public/videos/` as `backend-demo.en.mp4`, `backend-demo.es.mp4`, `mobile-demo.en.mp4`, `mobile-demo.es.mp4`, unchanged. A poster image per video is extracted once with `ffmpeg` and converted to WebP with `sharp` (the local `ffmpeg` has no WebP encoder): the backend demo's poster shows the control tower, and the mobile demo's, which never shows it, the six screenshots none of the agents overwrote. The `<video>` element uses `controls`, `preload="none"`, `playsinline` and the poster, with a caption under each video describing what it shows, in the page's language.

Alternatives considered: embedding from a video platform (adds third-party tracking and requests), linking to the blog posts (the visitor leaves the site before seeing the product), and Git LFS (unnecessary for 19 MB that rarely change).

### Install section from a data file

`src/data/install.ts` holds the commands (`brew tap ... && brew install --cask ...`, `winget install ...`, `scoop bucket add ...` + `scoop install ...`) and the releases URL, built from the same `DOCS_REPOSITORY` setting as the docs import, so the repository name lives in one place. Tabs per OS are plain radio inputs styled with CSS (no JavaScript); the copy button uses the Clipboard API and shows a confirmation, and hides itself when the API is unavailable. A link leads to the localized installation page for every other option.

The commands are the published ones (still `shogunai` until the product's rename is released). Keeping them in one data file makes that update a one-file change.

### Copy written from the product docs, approved on the built page

The landing text is drafted in English and Spanish from the product's `docs/index.md`, `docs/guide/installation.md` and the blog posts' summaries. Per the repository's rules, Ciro reads the final text on the built pages in both languages and gives an explicit OK before it is committed.

## Risks / Trade-offs

- [The demos show the old name] → captions say "Taxilane (formerly ShogunAi)" until the videos are re-recorded.
- [19 MB of binaries in a Git repository] → acceptable for four files that rarely change; replacing them later adds history, so re-recordings should be infrequent.
- [Install commands drift from the docs after the rename release] → single data file; the rename release's checklist in the product repository is the trigger to update it.
- [Starlight changes how it stores the theme] → the landing script only depends on the `starlight-theme` key and `data-theme`; a Starlight upgrade that changes them shows up when checking the theme carry-over during validation.
