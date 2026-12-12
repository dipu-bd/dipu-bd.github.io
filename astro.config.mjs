// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dipu.bitanon.dev',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});
