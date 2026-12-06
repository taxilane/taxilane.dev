# Tasks

## 1. Data and copy

- [x] 1.1 Add the macOS, Windows and Linux uninstall commands to `src/data/install.ts` with tests in `src/data/install.test.ts`, and reduce `src/data/uninstall.ts` to the `--project` commands; verify with `npm test`
- [x] 1.2 Replace the machine and package-manager parts of `requirements` in `src/i18n/landing.ts` with the `taxilane uninstall` copy, the `.msi` note and the docs link, in English and Spanish, and add the docs' uninstall link to `src/i18n/paths.ts`

## 2. Section

- [x] 2.1 Extract the OS tabs from `Install.astro` into `OsTabs.astro`, with a group name and a named slot per panel, keeping the install section unchanged
- [x] 2.2 Render the uninstall tabs in `Requirements.astro`'s "How to remove it", after "In your repository"
- [x] 2.3 Build the site and open `/` and `/es/` for Ciro to read the new text, and record his explicit OK on that exact text before committing it (OK given on 2026-12-06 for the text as built that day)

## 3. Validation

- [x] 3.1 `npm test`, `npm run check` and `npm run build` with no warnings
- [x] 3.2 Check `/` and `/es/` in a browser in light and dark mode, on a wide and a narrow viewport, that both tab groups switch independently, and that no link is broken
