import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	// Use /Portfolio/ base path only in GitHub Actions (CI environment)
	base: process.env.CI === 'true' ? '/Portfolio/' : '/',
	plugins: [react(), tailwindcss()],
});
