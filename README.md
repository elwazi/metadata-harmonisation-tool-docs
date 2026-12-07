# Metadata Harmonisation Tool: user guide

The documentation website for the [Metadata Harmonisation Tool](https://github.com/atwine/metadata-harmonisation-tool-app),
built for the eLwazi Open Data Science Platform. It takes a new user from nothing installed to a
harmonised dataset, one stop at a time.

## Look at it on your own computer

You need Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Then open http://localhost:4321. The page reloads when you save a file.

## Where things are

| What | Where |
|---|---|
| The pages (plain text with a little markup) | `src/content/docs/` |
| The list of stops on the red line | `src/roadmap.mjs` |
| The app's GitHub address, used in every download command | `src/site.mjs` |
| Colours, type and the red line | `src/styles/roadmap.css` |
| Header, strip across the top, home page | `src/components/` |

## Writing a page

Copy the shape of `src/content/docs/install.mdx`: numbered steps, and under each step a
"You should see" block and, where something can fail, an "If this goes wrong" block. Explain each
technical word the first time it appears. Detail is welcome: the reader has never seen the tool.

## Publishing

The site is built with [Astro Starlight](https://starlight.astro.build) and published with GitHub
Pages at https://elwazi.github.io/metadata-harmonisation-tool-docs/. Every push to `main` rebuilds
and republishes it (`.github/workflows/publish.yml`). The scans in `security-scans.yml` run on the
same push.

## Licence

MIT. See [LICENSE](LICENSE).
