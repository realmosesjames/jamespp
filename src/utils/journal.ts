import { getCollection, type CollectionEntry } from 'astro:content';
import { SHOW_DRAFTS } from '@data/seo';
import { wordCount } from '@utils/seo';

export type Post = CollectionEntry<'journal'>;

/** Articles shorter than this are never published, even with `draft: false` (thin content). */
export const MIN_ARTICLE_WORDS = 300;

/** Article files present (files starting with _ are notes, never articles). Avoids querying an empty collection. */
const articleFiles = Object.keys(import.meta.glob('/src/content/journal/**/[^_]*.md'));
const allPosts = async (): Promise<Post[]> => (articleFiles.length ? getCollection('journal') : []);

const isPublishable = (p: Post) => !p.data.draft && wordCount(p.body ?? '') >= MIN_ARTICLE_WORDS;

/** Published articles, newest first. Thin articles marked `draft: false` are skipped with a build warning. */
export async function getPublishedPosts(): Promise<Post[]> {
  const all = await allPosts();
  for (const p of all) {
    if (!p.data.draft && !isPublishable(p)) {
      console.warn(`[journal] "${p.id}" is not published: under ${MIN_ARTICLE_WORDS} words.`);
    }
  }
  return all.filter(isPublishable).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Articles that get a page in this build: published ones, plus drafts on preview deployments. */
export async function getBuiltPosts(): Promise<Post[]> {
  if (!SHOW_DRAFTS) return getPublishedPosts();
  return (await allPosts()).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const isDraftPost = (p: Post) => !isPublishable(p);

export async function hasPublishedPosts(): Promise<boolean> {
  return (await getPublishedPosts()).length > 0;
}
