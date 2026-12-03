// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Update to production domain once live (also update src/config.ts).
const SITE = 'https://keyboard-tester-78w.pages.dev';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Exclude locale index duplicates handled by hreflang; include all pages.
      filter: (page) => !page.includes('/__'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
