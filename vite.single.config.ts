import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { siteUrl } from './vite.config';

// Builds one self-contained HTML file (used only for a private review preview).
export default defineConfig({
  plugins: [react(), siteUrl(), viteSingleFile()],
  publicDir: false,
  build: {
    target: 'es2020',
    outDir: 'dist-single',
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
  },
});
