// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  // Downloaded at build time and served from this site.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-body',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'Cormorant Garamond',
      cssVariable: '--font-name',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['serif'],
    },
  ],
  // three.js (the hero batarang) is ~140 KB gzipped; it loads after the page content, so this is expected.
  vite: { build: { chunkSizeWarningLimit: 600 } },
});
