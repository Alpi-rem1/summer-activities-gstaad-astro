import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// UPDATE this URL to the final production domain before the first build.
// Example: https://summer-activities-gstaad.ch
export default defineConfig({
  site: 'https://summer-activities-gstaad.ch',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
