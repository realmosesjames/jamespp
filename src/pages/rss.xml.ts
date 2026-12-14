/**
 * /rss.xml: the journal feed. Lists published articles only (drafts and thin articles never appear).
 * With no published articles it is a valid, empty feed, and pages do not link to it.
 */
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE_ORIGIN } from '@data/seo';
import { pageMeta } from '@data/seo';
import { getPublishedPosts } from '@utils/journal';
import { canonicalUrl } from '@utils/seo';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  return rss({
    title: pageMeta.journal.title,
    description: pageMeta.journal.description,
    site: SITE_ORIGIN,
    trailingSlash: false,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      link: canonicalUrl(`/journal/${p.id}`),
      pubDate: p.data.pubDate,
      categories: p.data.categories,
      author: p.data.author,
    })),
    customData: '<language>en</language>',
  });
};
