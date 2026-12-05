# taxilane.dev

Website and documentation for [Taxilane](https://taxilane.dev), a tool to run several coding agents in parallel, each in its own Git worktree.

The documentation itself lives in the product repository and is pulled in at build time.

## Run locally

The site is built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) and needs Node.js 22.23.4 or later (`.nvmrc` selects Node 22).

- `npm install` installs the dependencies.
- `npm run dev` starts a development server at `http://localhost:4321`.
- `npm run build` builds the static site into `dist/`.
- `npm run preview` serves `dist/` locally.
- `npm test` runs the unit tests.
- `npm run check` type-checks the site.

## Landing page

The home page (`/` and `/es/`) is built from `src/components/landing/`, rendered by `src/pages/index.astro` and `src/pages/es/index.astro`.

- Copy, in English and Spanish with the same keys: `src/i18n/landing.ts`. In the problem's list and the feature descriptions, wrap a term in backticks to show it as code.
- Install commands and the releases link: `src/data/install.ts`; the product repository comes from `DOCS_REPOSITORY` (`src/data/repository.ts`).
- Demo videos and their posters: `public/videos/<name>.<language>.mp4` and `.webp`.
- Colors for the landing and the docs, in light and dark mode: `src/styles/theme.css`.
- Favicon, docs logo (one per theme) and social image: `public/favicon.svg`, `src/assets/taxilane-mark-light.svg` and `-dark.svg`, and `public/og-image.png`.

`npm run check` type-checks the site, so a key missing in one language fails it.

## License

[Apache License 2.0](LICENSE).
