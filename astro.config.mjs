// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // three.js (the hero batarang) is ~140 KB gzipped; it loads after the page content, so this is expected.
  vite: { build: { chunkSizeWarningLimit: 600 } },
});
