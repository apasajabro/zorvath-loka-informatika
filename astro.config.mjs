import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL;
const base = process.env.SITE_BASE || '/';
const preview = process.env.SITE_PREVIEW === 'true';
export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: site && !preview ? [sitemap()] : [],
});
