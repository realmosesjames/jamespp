// @ts-check
import { defineConfig, sharpImageService } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { SITE_ORIGIN } from './src/data/seo.ts';

/**
 * Paths of published entries in a collection folder, for the sitemap filter. `isPublished` reads the
 * frontmatter (services: `status: published`; journal: `draft: false`). Drafts are only ever built for
 * previews and must never reach the sitemap.
 */
/** @param {string} dir @param {string} base @param {(frontmatter: string) => boolean} isPublished */
function publishedPaths(dir, base, isPublished) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .filter((f) => isPublished(readFileSync(`${dir}/${f}`, 'utf8').split(/^---$/m)[1] ?? ''))
    .map((f) => {
      const fm = readFileSync(`${dir}/${f}`, 'utf8').split(/^---$/m)[1] ?? '';
      const slug = fm.match(/^slug:\s*["']?([^"'\n]+)/m)?.[1]?.trim() ?? f.replace(/\.md$/, '');
      return `${base}/${slug}`;
    });
}
const publishedServices = publishedPaths('./src/content/services', '/services', (/** @type {string} */ fm) => /^status:\s*["']?published/m.test(fm));
const publishedPosts = publishedPaths('./src/content/journal', '/journal', (/** @type {string} */ fm) => /^draft:\s*false/m.test(fm));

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
  const shared = ['src/data/site.ts', 'src/data/seo.ts', 'src/layouts', 'src/components'];
  if (pathname === '/') return [...shared, 'src/pages/index.astro', 'src/sections/home', 'src/content/works'];
  if (pathname === '/works') return [...shared, 'src/pages/works/index.astro', 'src/content/works'];
  if (pathname === '/contact') return [...shared, 'src/pages/contact.astro'];
  const slug = pathname.match(/^\/works\/(.+)$/)?.[1];
  if (slug) return [...shared, `src/content/works/${slug}.md`, 'src/pages/works/[slug].astro', 'src/sections/case-study'];
  const svc = pathname.match(/^\/services\/(.+)$/)?.[1];
  if (svc) return [...shared, `src/content/services/${svc}.md`, 'src/pages/services', 'src/sections/service'];
  const post = pathname.match(/^\/journal\/(.+)$/)?.[1];
  if (post) return [...shared, `src/content/journal/${post}.md`, 'src/pages/journal'];
  return shared;
}

export default defineConfig({
  site: SITE_ORIGIN,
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
      // Only canonical, indexable production URLs: drafts, the journal index without posts, and the 404 are left out.
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '');
        if (path === '/404' || path === '/sitemap') return false; // /sitemap is a noindex navigation page
        if (path === '/journal') return publishedPosts.length > 0;
        if (path.startsWith('/journal/')) return publishedPosts.includes(path);
        if (path === '/services') return publishedServices.length > 0;
        if (path.startsWith('/services/')) return publishedServices.includes(path);
        return true;
      },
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
