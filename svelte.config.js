import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
export default {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter(),
		// Set BASE_PATH=/ekko-website when hosting under a sub-path, as GitHub Pages does.
		paths: { base: process.env.BASE_PATH ?? '' }
	}
};
