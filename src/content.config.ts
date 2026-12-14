import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * The "Works" CMS collection from the original Framer site.
 * One Markdown file per project: metadata in frontmatter, description in the body.
 * Media `src` values: images are paths relative to src/assets/images (e.g. "works/claio.ai/hero.png"),
 * videos are file names in public/assets/videos. See ASSETS.md.
 */
const media = z.object({
  kind: z.enum(['image', 'video']),
  src: z.string(),
});

const works = defineCollection({
  // Keep the file name as the id so URLs match the live site exactly (e.g. /works/claio.ai).
  loader: glob({ pattern: '*.md', base: './src/content/works', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    order: z.number().int(),
    featured: z.boolean().default(false),
    tagline: z.string(),
    year: z.number().int(),
    industry: z.string(),
    category: z.string(),
    services: z.array(z.enum(['Web Design', 'Framer Development', 'Brand Identity', 'Creative Direction'])),
    live: z.object({ url: z.url(), label: z.string() }).nullable(),
    contraUrl: z.url(),
    cover: media,
    homeCover: media.optional(),
    hero: media,
    gallery: z.array(media.extend({ span: z.enum(['half', 'full']), ratio: z.number().positive() })),
    next: z.string().nullable(),
  }),
});

export const collections = { works };
