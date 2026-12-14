// @ts-check
import { defineConfig, sharpImageService } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://realmosesjames.com',
  trailingSlash: 'never',
  build: { format: 'directory' },
  // Pages are prerendered (static). Only /api/contact runs as a Vercel function.
  adapter: vercel(),
  integrations: [
    // Design-system preview at /design-system, injected by `astro dev` only (never built or deployed).
    {
      name: 'dev-design-system',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command === 'dev') injectRoute({ pattern: '/design-system', entrypoint: './src/dev/design-system.astro' });
        },
      },
    },
    sitemap({
      filter: (page) => !page.includes('/resources'),
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: {
    // Build-time optimisation with sharp; outputs WebP/AVIF with responsive srcsets.
    responsiveStyles: false,
    // The source images are the full-resolution originals (see ASSETS.md); one is 25387×21868 px,
    // above sharp's default 268-megapixel input limit, so the limit is lifted for these trusted files.
    service: sharpImageService({ limitInputPixels: false }),
  },
});
