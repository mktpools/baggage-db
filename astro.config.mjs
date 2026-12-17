import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const siteUrl =
  process.env.CF_PAGES_URL ||
  process.env.SITE_URL ||
  'https://1e353399.baggage-db.pages.dev';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
