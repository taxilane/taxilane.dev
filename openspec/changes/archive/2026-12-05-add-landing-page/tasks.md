# Tasks

## 1. Theme

- [x] 1.1 Add `src/styles/theme.css` with the airport-signage accent and gray scales for light and dark mode on Starlight's tokens, registered in `customCss`; verify docs pages in both modes keep AA contrast for body text, links and code (browser devtools contrast check)

## 2. Landing structure

- [x] 2.1 Create `src/i18n/landing.ts` (English and Spanish copy with identical keys) and `src/data/install.ts` (commands and releases URL derived from `DOCS_REPOSITORY`); verify `astro check` fails if a key is removed from one language
- [x] 2.2 Build the landing header (logo, Docs, GitHub, language switcher, theme picker sharing `starlight-theme`) and footer; verify the theme picked on the landing is kept on a docs page and back
- [x] 2.3 Build the hero, problem and features sections; verify the first screen at 1280×720 shows the name, description and both calls to action
- [x] 2.4 Build the install section (OS tabs without JavaScript, copy buttons with confirmation, link to the localized installation page); verify copying works and the link resolves in both languages
- [x] 2.5 Add `src/pages/index.astro` and `src/pages/es/index.astro`, with title, description, `lang`, alternate links, favicon and Open Graph image; verify with the built HTML that each page declares its language and alternates

## 3. Demo

- [x] 3.1 Copy the four demo videos to `public/videos/`, extract one WebP poster per video with `ffmpeg`, and build the demo section (`preload="none"`, `controls`, `playsinline`, localized captions); verify in the network panel that no video file loads before pressing play, and that `/es/` plays the Spanish version

## 4. Copy approval and validation

- [x] 4.1 Draft the final English and Spanish copy, build the site and open `/` and `/es/` for Ciro to read; record his explicit OK on that exact text before committing anything with it (OK given on 2026-12-05 for the text in `src/i18n/landing.ts` as built that day)
- [x] 4.2 Validate end to end: `npm run build` with no warnings, the landing checked in a browser in both languages, light and dark mode, at desktop and mobile widths, and every link on it resolving
- [x] 4.3 Update `README.md` with where the landing copy, install commands and videos live; verify the paths it names exist

## Workflow follow-up

- Run `code-review high` on the change and fix what holds up.
- Archive the change with `openspec archive add-landing-page` before opening the pull request.

## Follow-up

- Replace the provisional mark (`public/favicon.svg`, `src/assets/taxilane-mark-*.svg`, `TaxilaneMark.astro`, `public/og-image.png`) once the product exports its logo (`docs/assets/logo.svg`).
