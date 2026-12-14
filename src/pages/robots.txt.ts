/**
 * /robots.txt. Production: everything is crawlable, crawlers are grouped by purpose (see `crawlers` in
 * src/data/seo.ts) and the sitemap is named. Preview/development deployments: no sitemap; pages carry
 * noindex instead of a Disallow, so crawlers can see it.
 */
import type { APIRoute } from 'astro';
import { SITE_ORIGIN, IS_INDEXABLE_BUILD, ALLOW_AI_TRAINING, crawlers } from '@data/seo';

const group = (comment: string, agents: string[], rule: string) =>
  [`# ${comment}`, ...agents.map((a) => `User-agent: ${a}`), rule, ''].join('\n');

export const GET: APIRoute = () => {
  const body = IS_INDEXABLE_BUILD
    ? [
        group('Search engines', crawlers.search, 'Allow: /'),
        group('AI search and answer engines: fetch pages to show and cite them in answers', crawlers.aiSearch, 'Allow: /'),
        group(
          `AI model-training crawlers: ${ALLOW_AI_TRAINING ? 'allowed' : 'not allowed'} (does not affect search or AI answers)`,
          crawlers.aiTraining,
          ALLOW_AI_TRAINING ? 'Allow: /' : 'Disallow: /',
        ),
        group('Everyone else', ['*'], 'Allow: /'),
        `Sitemap: ${SITE_ORIGIN}/sitemap-index.xml`,
        '',
      ].join('\n')
    : ['# Preview deployment: every page is noindex. The production site is', `# ${SITE_ORIGIN}/`, 'User-agent: *', 'Allow: /', ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
