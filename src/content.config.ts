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

/** A Markdown-free text block; may contain line breaks. */
const text = z.string().trim().min(1);

/**
 * Case-study content model. Fields added for SEO are optional: a section renders only when its field is set,
 * so nothing appears until real content is supplied. Never fill these with guesses (see KEYWORD-MAP.md and
 * COPY-RECOMMENDATIONS.md for what is still needed per project).
 */
const caseStudyFields = {
  /** Overrides the generated <title> / meta description. */
  seoTitle: z.string().max(60).optional(),
  seoDescription: z.string().min(70).max(160).optional(),
  /** One-sentence, answer-first summary: who, what, when, outcome. */
  summary: text.optional(),
  /** The client as named publicly; `url` is their own site. */
  client: z.object({ name: text, url: z.url().optional() }).optional(),
  challenge: text.optional(),
  /** James's role on the project, e.g. "Lead designer and Framer developer". */
  role: text.optional(),
  scope: z.array(text).optional(),
  approach: text.optional(),
  technology: z.array(text).optional(),
  /** Results with their source (client report, analytics, public page). Unsourced results are not allowed. */
  outcomes: z.array(z.object({ text, source: text })).optional(),
  /** A testimonial the client gave for this project, with where it can be verified. */
  testimonial: z.object({ quote: text, name: text, role: text.optional(), source: z.url().optional() }).optional(),
  /** Related case studies by id (file name). */
  related: z.array(z.string()).optional(),
  /** Alt text for the hero/cover image; the gallery takes `alt` per item. */
  heroAlt: text.optional(),
};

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
    gallery: z.array(media.extend({ span: z.enum(['half', 'full']), ratio: z.number().positive(), alt: z.string().optional() })),
    next: z.string().nullable(),
    ...caseStudyFields,
  }),
});

/**
 * Journal articles. Nothing is built for an article until `draft: false`; drafts appear only on preview
 * deployments and `astro dev`, always noindex. The id (URL slug) is the file name, or `slug` in frontmatter.
 */
const journal = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string().min(10).max(90),
    description: z.string().min(70).max(160),
    author: z.string().default('James Moses'),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cover: media.extend({ alt: z.string() }).optional(),
    categories: z.array(z.string()).default([]),
    /** Service page slugs this article supports. */
    services: z.array(z.string()).default([]),
    /** Related article slugs. */
    related: z.array(z.string()).default([]),
    /** Set only for an article first published elsewhere (e.g. LinkedIn) that should credit that URL. */
    canonical: z.url().optional(),
    draft: z.boolean().default(true),
  }),
});

/**
 * Service landing pages (/services/<id>). `status: published` is allowed only when every required section
 * has real content; drafts are built only for previews, always noindex.
 */
const serviceStep = z.object({ title: text, body: text });
const services = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/services', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z
    .object({
      status: z.enum(['draft', 'published']).default('draft'),
      order: z.number().int().default(100),
      /** Visible H1. */
      title: text,
      seoTitle: z.string().max(60),
      seoDescription: z.string().min(70).max(160),
      keywords: z.object({ primary: text, secondary: z.array(text).default([]) }),
      intro: text,
      audience: z.array(text).default([]),
      problems: z.array(serviceStep).default([]),
      deliverables: z.array(text).default([]),
      process: z.array(serviceStep).default([]),
      /** Case-study ids shown on the page. */
      caseStudies: z.array(z.string()).default([]),
      /** Names of testimonials from src/data/site.ts. */
      testimonials: z.array(z.string()).default([]),
      faqs: z.array(z.object({ question: text, answer: text })).default([]),
      /** Related service ids. */
      related: z.array(z.string()).default([]),
      /** Open questions for James, shown on draft previews only. */
      todo: z.array(z.string()).default([]),
    })
    .superRefine((d, ctx) => {
      if (d.status !== 'published') return;
      const need: [boolean, string][] = [
        [d.audience.length >= 1, 'audience'],
        [d.problems.length >= 2, 'at least 2 problems'],
        [d.deliverables.length >= 3, 'at least 3 deliverables'],
        [d.process.length >= 3, 'at least 3 process steps'],
        [d.caseStudies.length >= 1, 'at least 1 case study'],
        [d.todo.length === 0, 'no open todo items'],
      ];
      for (const [ok, what] of need) if (!ok) ctx.addIssue({ code: 'custom', message: `A published service page needs ${what}.` });
    }),
});

export const collections = { works, journal, services };
