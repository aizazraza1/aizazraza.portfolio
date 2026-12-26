import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// On Vercel the production domain is filled in automatically.
const host = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

export default defineConfig({
  site: host || 'http://localhost:4321',
  integrations: [sitemap()],
});
