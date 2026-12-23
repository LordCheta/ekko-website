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

| Path                       | What it holds                                                   |
| -------------------------- | --------------------------------------------------------------- |
| `src/routes/+page.svelte`  | The page and most of its copy                                   |
| `src/lib/Hero.svelte`      | Navigation, headline and the clipboard artwork                  |
| `src/lib/EchoField.svelte` | Animated dot background: echoes and cursor glow                 |
| `src/lib/Icon.svelte`      | Icons, which are characters in the Allo font                    |
| `src/lib/fonts/`           | Allo, trimmed to what the site uses by `scripts/subset-allo.sh` |
| `src/lib/Demo.svelte`      | The interactive history demo                                    |
| `src/lib/Roadmap.svelte`   | Release list and statuses                                       |
| `src/lib/CodeBlock.svelte` | Commands with a copy button                                     |
| `src/app.css`              | Color palette, type and shared styles                           |

## Deploy

The site runs on Cloudflare as static assets (`wrangler.jsonc`), with response headers set in `static/_headers`.

Connect the GitHub repo once under **Workers & Pages > Create > Import a repository** in the Cloudflare dashboard:

| Setting           | Value                                                  |
| ----------------- | ------------------------------------------------------ |
| Project name      | `ekko-website` (must match `name` in `wrangler.jsonc`) |
| Production branch | `main`                                                 |
| Build command     | `npm run build`                                        |
| Deploy command    | `npx wrangler deploy`                                  |

After that, every push to `main` deploys. If merges stop deploying, check that the **Cloudflare Workers and Pages** app on GitHub (Settings > Applications) still has access to this repo. To deploy from your own machine instead, run `npx wrangler login` once, then `npm run deploy`.

When Ekko ships a release, update the statuses in `Roadmap.svelte`, plus the "Know this before you run it" section and install steps in `+page.svelte`.
