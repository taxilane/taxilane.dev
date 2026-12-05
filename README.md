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

## License

[Apache License 2.0](LICENSE).
