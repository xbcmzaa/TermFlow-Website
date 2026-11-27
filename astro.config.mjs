import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site:
// https://xbcmzaa.github.io/TermFlow-Website/
export default defineConfig({
  site: 'https://xbcmzaa.github.io',
  base: '/TermFlow-Website',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
