# Ekko website

The landing page for [Ekko](https://github.com/LordCheta/ekko), a clipboard history tool written in Rust. Built with SvelteKit and prerendered to static files.

## Develop

```bash
npm install
npm run dev
```

| Command           | What it does                       |
| ----------------- | ---------------------------------- |
| `npm run check`   | Type-checks the components         |
| `npm run format`  | Formats everything with Prettier   |
| `npm run build`   | Writes the static site to `build/` |
| `npm run preview` | Serves the built site locally      |

## Where things are

| Path                       | What it holds                                  |
| -------------------------- | ---------------------------------------------- |
| `src/routes/+page.svelte`  | The page and most of its copy                  |
| `src/lib/Hero.svelte`      | Navigation, headline and the clipboard artwork |
| `src/lib/Demo.svelte`      | The interactive history demo                   |
| `src/lib/Roadmap.svelte`   | Release list and statuses                      |
| `src/lib/CodeBlock.svelte` | Commands with a copy button                    |
| `src/app.css`              | Pink and teal palette, type and shared styles  |

## Deploy

Any static host can serve `build/`. If the site lives under a sub-path, as project sites on GitHub Pages do, set it at build time:

```bash
BASE_PATH=/ekko-website npm run build
```

When Ekko ships a release, update the statuses in `Roadmap.svelte`, plus the "Know this before you run it" section and install steps in `+page.svelte`.
