// @ts-check
import { defineConfig } from 'astro/config';

// Published to GitHub Pages as the user site https://hanvthao.github.io/ (see DEPLOY.md).
// SITE_URL / BASE_PATH override these only if the site ever moves (another host, or a
// project site such as https://hanvthao.github.io/portfolio/ with BASE_PATH=/portfolio).
export default defineConfig({
  site: process.env.SITE_URL || 'https://hanvthao.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
