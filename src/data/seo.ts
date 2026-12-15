/**
 * Central SEO configuration: the canonical origin, page metadata, the entity facts used in JSON-LD,
 * crawler policy and search-engine verification. See SEO-IMPLEMENTATION.md.
 *
 * Every value here must match something visible on the site or be independently verifiable.
 * Claims under review (see SEO-IMPLEMENTATION.md, "Claims flagged for review") are deliberately left out.
 */

/** Canonical production origin. Every canonical, og:url, sitemap <loc> and JSON-LD @id is built from it. */
export const SITE_ORIGIN = 'https://www.realmosesjames.com';

export const seoDefaults = {
  lang: 'en',
  locale: 'en_US',
  siteName: 'James Moses',
  xHandle: '@realmosesjames',
  /** Used when a page sets no image of its own. */
  imageAlt: 'James Moses, independent digital designer and Framer Partner',
  /** Search snippets are cut at about 155–160 characters. */
  descriptionMax: 160,
};

/**
 * Indexing is allowed only for production builds. Vercel preview and development builds
 * (VERCEL_ENV = preview | development) get noindex on every page and a robots.txt that names no sitemap.
 * Local builds (no VERCEL_ENV) behave like production so they can be validated.
 */
export const VERCEL_ENV = process.env.VERCEL_ENV ?? '';
export const IS_INDEXABLE_BUILD = VERCEL_ENV === '' || VERCEL_ENV === 'production';
/** Drafts (services, journal) are built only outside production, always noindex, so they can be previewed. */
export const SHOW_DRAFTS = !IS_INDEXABLE_BUILD || process.env.SHOW_DRAFTS === '1';

/**
 * Search-engine verification. Set these in Vercel → Settings → Environment Variables (Production) to the
 * token each tool gives you; nothing is printed when they are empty. DNS-TXT verification needs none of them.
 */
export const verification = {
  google: process.env.GOOGLE_SITE_VERIFICATION ?? '',
  bing: process.env.BING_SITE_VERIFICATION ?? '',
  /** IndexNow key (8–128 hex characters). When set, /<key>.txt is built and scripts/indexnow.mjs can submit URLs. */
  indexNowKey: process.env.INDEXNOW_KEY ?? '',
};

/**
 * Crawler policy for robots.txt.
 * - Search and AI-answer crawlers fetch pages to show and cite them in results: allowed.
 * - Model-training crawlers collect content to train AI models. Allowed by default, as before this change;
 *   set ALLOW_AI_TRAINING to false to disallow them (it does not affect search or AI answers).
 */
export const ALLOW_AI_TRAINING = true;
export const crawlers = {
  search: ['Googlebot', 'Bingbot', 'DuckDuckBot', 'Applebot', 'YandexBot'],
  aiSearch: [
    'OAI-SearchBot', // ChatGPT search results
    'ChatGPT-User', // fetches a page a ChatGPT user asked about
    'Claude-SearchBot', // Claude search results
    'Claude-User', // fetches a page a Claude user asked about
    'PerplexityBot', // Perplexity search index
    'Perplexity-User', // fetches a page a Perplexity user asked about
    'DuckAssistBot', // DuckDuckGo AI answers
  ],
  aiTraining: [
    'GPTBot', // OpenAI model training
    'ClaudeBot', // Anthropic model training
    'Google-Extended', // Gemini training/grounding (not Google Search)
    'Applebot-Extended', // Apple AI training (not Apple search)
    'CCBot', // Common Crawl, widely used for training
    'Meta-ExternalAgent', // Meta AI training
    'Bytespider', // ByteDance
  ],
};

/**
 * Page titles and descriptions, one place for every fixed page. Case studies, services and journal
 * articles build theirs from their own content (see src/utils/seo.ts). Keyword targets: KEYWORD-MAP.md.
 * Titles stay at or under 60 characters; descriptions 120–160.
 */
export const pageMeta = {
  home: {
    title: 'James Moses — Framer Website Designer for B2B SaaS & VC',
    description:
      'Independent digital designer and Framer Partner for B2B SaaS and venture teams: Framer websites, brand identity, and website revamps and migrations.',
  },
  works: {
    title: 'Selected Work: SaaS, VC & Healthtech Websites — James Moses',
    /** {industries} and {years} are filled from the works collection. */
    description:
      'Case studies by James Moses: Framer websites and brand identities for {industries} teams, {years}.',
  },
  contact: {
    title: 'Contact James Moses — Start a Framer Website Project',
    /** {availability} comes from site.availability. */
    description:
      'Tell James Moses about your Framer website, brand identity or revamp project, or book a 15-minute discovery call. {availability}.',
  },
  journal: {
    title: 'Journal — James Moses',
    description: 'Articles by James Moses on Framer, website design, brand identity and website revamps for B2B SaaS and venture teams.',
  },
  sitemap: {
    title: 'Sitemap — James Moses',
    description: 'Every page on realmosesjames.com: case studies, services, journal articles and contact, plus the XML sitemap for search engines.',
  },
  notFound: {
    title: 'Page not found — James Moses',
    description: 'This page does not exist. Return to the home page or browse selected work.',
  },
};

/**
 * Entity facts for the Person/Organization nodes. Sources: visible site copy (hero, services, about,
 * partner line) and the profile links already on the site. Unverified or conflicting claims are left out.
 */
export const entity = {
  jobTitle: 'Independent Digital Designer',
  /** Paraphrases the hero (audience line, partner label) and intro copy; no new claims. */
  description:
    'James Moses is an independent digital designer and Framer Partner. He designs and builds marketing websites and brand identities for B2B SaaS companies, VC-backed teams and venture partners, including website revamps, migrations and custom Framer CMS builds.',
  /** Topics named in the visible services, tags and intro. */
  knowsAbout: [
    'Framer', 'Framer CMS', 'Figma', 'Web design', 'Brand identity', 'Creative direction', 'Design systems',
    'Website revamps', 'Website migration', 'Landing pages', 'B2B SaaS websites', 'Venture capital websites',
  ],
  /** Industries named in the about copy and the case studies. */
  industries: ['B2B SaaS', 'AI SaaS', 'Venture capital', 'Healthtech', 'Insurance', 'Web3', 'Energy', 'Industrial systems'],
  /** Shown as "Partner - Herox Studio™ / A Framer Revamp Company"; herox.studio is linked from the menu. */
  affiliation: {
    name: 'Herox Studio',
    url: 'https://herox.studio',
    description: 'A Framer revamp company',
    sameAs: ['https://contra.com/heroxstudio'],
  },
};
