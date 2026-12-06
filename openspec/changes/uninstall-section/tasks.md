# Tasks

## 1. Data and copy

- [x] 1.1 Add the macOS, Windows and Linux uninstall commands to `src/data/install.ts` with tests in `src/data/install.test.ts`; verify with `npm test`
- [x] 1.2 Add the `uninstall` copy (sign, title, intro, `.msi` note, docs link) to `src/i18n/landing.ts` in English and Spanish, and the docs' uninstall link to `src/i18n/paths.ts`

## 2. Section

- [x] 2.1 Extract the OS tabs from `Install.astro` into `OsTabs.astro`, with a group name and a named slot per panel, keeping the install section unchanged
- [x] 2.2 Add `src/components/landing/Uninstall.astro` and render it in `Landing.astro` after the install section
- [x] 2.3 Build the site and open `/` and `/es/` for Ciro to read the new text, and record his explicit OK on that exact text before committing it (OK given on 2026-12-06 for the text as built that day)

## 3. Validation

- [x] 3.1 `npm test`, `npm run check` and `npm run build` with no warnings
- [x] 3.2 Check `/` and `/es/` in a browser in light and dark mode, on a wide and a narrow viewport, that both tab groups switch independently, and that no link is broken
