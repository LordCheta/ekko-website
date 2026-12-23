import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
export default {
	preprocess: vitePreprocess(),
	kit: {
		prerender: {
			handleHttpError: ({ path, message }) => {
				// Local builds can lack the downloads; scripts/fetch-downloads.mjs stops Cloudflare's.
				if (path.startsWith('/downloads/')) console.warn(message);
				else throw new Error(message);
			}
		},
		adapter: adapter(),
		// Styles ship inside the page, so it can never load without them.
		inlineStyleThreshold: 20_000,
		// Renamed from _app: some browsers cached 404s under the old path for a year.
		appDir: 'app',
		// Set BASE_PATH=/ekko-website when hosting under a sub-path, as GitHub Pages does.
		paths: { base: process.env.BASE_PATH ?? '' }
	}
};
