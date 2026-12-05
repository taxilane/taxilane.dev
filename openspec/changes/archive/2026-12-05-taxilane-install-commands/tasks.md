# Tasks

## 1. Install commands and repository

- [x] 1.1 Change `src/data/install.ts` to the `taxilane` cask and Scoop manifest and remove the winget method; verify with `npm test` that every method still has a command and a unique id, and that no command names `shogunai`; the Homebrew block trusts the tap (`brew trust --tap CiroFeliu/taxilane`) before installing the cask
- [x] 1.2 Change the default product repository to `CiroFeliu/Taxilane`, defined once in `scripts/docs-import/source.mjs` and read by `src/data/repository.ts` (an empty `DOCS_REPOSITORY` counts as unset in both), with their tests, `README.md` and `AGENTS.md`; verify with `npm test`

## 2. Copy

- [x] 2.1 Replace the install note in `src/i18n/landing.ts` in both languages with a winget note shown only in the Windows tab, next to the latest release link; build the site and open `/` and `/es/` for Ciro to read, and record his explicit OK on that exact text before committing it (OK given on 2026-12-05 for the note inside the Windows tab, as built that day)

## 3. Validation

- [x] 3.1 `npm run build` with no warnings and the install section checked in a browser in both languages

## Follow-up

- Add the winget command back to the Windows tab and drop its note once `CiroFeliu.Taxilane` is published in winget.
