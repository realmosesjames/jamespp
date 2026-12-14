import { getCollection, type CollectionEntry } from 'astro:content';
import { SHOW_DRAFTS } from '@data/seo';

export type ServicePage = CollectionEntry<'services'>;

const byOrder = (a: ServicePage, b: ServicePage) => a.data.order - b.data.order;

export async function getPublishedServices(): Promise<ServicePage[]> {
  return (await getCollection('services')).filter((s) => s.data.status === 'published').sort(byOrder);
}

/** Service pages built in this build: published ones, plus drafts on preview deployments. */
export async function getBuiltServices(): Promise<ServicePage[]> {
  return SHOW_DRAFTS ? (await getCollection('services')).sort(byOrder) : getPublishedServices();
}
