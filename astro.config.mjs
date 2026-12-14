// @ts-check
import { defineConfig, sharpImageService } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';

/**
 * Sitemap <lastmod>: the date of the last commit touching the files a page is built from.
 * site.ts feeds every page (navigation, footer, availability), so it counts for all of them.
 * Falls back to no lastmod if git history is unavailable.
 */
/** @param {string[]} paths */
function lastCommitDate(paths) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...paths], { encoding: 'utf8' }).trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}
/** @param {string} pathname */
function sourcesFor(pathname) {
  const shared = ['src/data/site.ts', 'src/layouts', 'src/components'];
  if (pathname === '/') return [...shared, 'src/pages/index.astro', 'src/sections/home', 'src/content/works'];
  if (pathname === '/works') return [...shared, 'src/pages/works/index.astro', 'src/content/works'];
  if (pathname === '/contact') return [...shared, 'src/pages/contact.astro'];
  const slug = pathname.match(/^\/works\/(.+)$/)?.[1];
  if (slug) return [...shared, `src/content/works/${slug}.md`, 'src/pages/works/[slug].astro', 'src/sections/case-study'];
  return shared;
}

export default defineConfig({
  site: 'https://realmosesjames.com',
  trailingSlash: 'never',
  build: { format: 'directory' },
  // Pages are prerendered (static). Only /api/contact runs as a Vercel function.
  adapter: vercel(),
  integrations: [
    // Internal pages injected by `astro dev` only (never built or deployed):
    // the design-system preview (/design-system) and the asset catalogue (/resources).
    {
      name: 'dev-only-pages',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command !== 'dev') return;
          injectRoute({ pattern: '/design-system', entrypoint: './src/dev/design-system.astro' });
          injectRoute({ pattern: '/resources', entrypoint: './src/dev/resources.astro' });
        },
      },
    },
    sitemap({
      serialize(item) {
        const lastmod = lastCommitDate(sourcesFor(new URL(item.url).pathname));
        return lastmod ? { ...item, lastmod } : item;
      },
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
