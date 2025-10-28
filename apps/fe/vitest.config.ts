import { sveltekit } from '@sveltejs/kit/vite';
import { svelteTesting } from '@testing-library/svelte/vite';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [sveltekit(), svelteTesting({ resolveBrowser: false })],
	test: {
		globals: true,
		setupFiles: ['./vitest-setup.ts'],
		browser: {
			provider: playwright(),
			enabled: true,
			instances: [{ browser: 'chromium', headless: true }],
		},
	},
});
