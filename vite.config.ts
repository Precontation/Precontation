import adapter from '@sveltejs/adapter-static';
import { mdsvex } from 'mdsvex';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const markdownLayout = fileURLToPath(new URL('./src/lib/components/ui/MarkdownLayout.svelte', import.meta.url));

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			preprocess: [
				mdsvex({ extensions: ['.svx', '.md'], layout: { _: markdownLayout } })
			],
			extensions: ['.svelte', '.svx', '.md'],
			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter()
		})
	]
});
