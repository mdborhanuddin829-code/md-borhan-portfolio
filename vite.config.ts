import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Replaces __SITE_URL__ in index.html (used for social-preview URLs).
// Set SITE_URL at build time, e.g. SITE_URL=https://example.com npm run build
export function siteUrl(): Plugin {
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', (process.env.SITE_URL ?? '').replace(/\/$/, '')),
  };
}

export default defineConfig({
  plugins: [react(), siteUrl()],
  build: { target: 'es2020', sourcemap: false },
});
