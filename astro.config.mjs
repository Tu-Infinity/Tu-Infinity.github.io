import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` if you move to a custom domain.
export default defineConfig({
  site: 'https://tu-infinity.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
