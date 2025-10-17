import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ mode, command }) => {
	console.log(`CURRENT COMMAND: ${command}`);
	console.log(`CURRENT MODE: ${mode}`);

	return {
		plugins: [
			paraglideVitePlugin({
				project: './project.inlang',
				outdir: './src/paraglide',
				strategy: ['localStorage', 'url', 'cookie', 'preferredLanguage', 'baseLocale'],
			}),
			tailwindcss(),
			sveltekit(),
		],
	};
});
