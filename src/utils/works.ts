import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'works'>;

export async function getWorks(): Promise<Work[]> {
  return (await getCollection('works')).sort((a, b) => a.data.order - b.data.order);
}

/** Filter tabs on /works. Slugs are the live site's query values (note: Framer Development is `development`). */
export const SERVICE_FILTERS = [
  { label: 'Web Design', slug: 'web-design' },
  { label: 'Framer Development', slug: 'development' },
  { label: 'Brand Identity', slug: 'brand-identity' },
  { label: 'Creative Direction', slug: 'creative-direction' },
] as const;

/** Older links used `framer-development`; treat it as the live value. */
export const SERVICE_ALIASES: Record<string, string> = { 'framer-development': 'development' };

export const serviceSlug = (label: string) =>
  SERVICE_FILTERS.find((f) => f.label === label)?.slug ?? label.toLowerCase().replace(/\s+/g, '-');
