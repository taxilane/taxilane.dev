# Tasks

## 1. Install commands and repository

- [ ] 1.1 Change `src/data/install.ts` to the `taxilane` cask and Scoop manifest and remove the winget method; verify with `npm test` that every method still has a command and a unique id, and that no command names `shogunai`
- [ ] 1.2 Change the default product repository to `CiroFeliu/Taxilane` in `src/data/repository.ts` and `scripts/docs-import/source.mjs`, with their tests, `README.md` and `AGENTS.md`; verify with `npm test`

## 2. Copy

- [ ] 2.1 Replace the install note in `src/i18n/landing.ts` in both languages with the winget note; build the site and open `/` and `/es/` for Ciro to read, and record his explicit OK on that exact text before committing it

## 3. Validation

- [ ] 3.1 `npm run build` with no warnings and the install section checked in a browser in both languages
