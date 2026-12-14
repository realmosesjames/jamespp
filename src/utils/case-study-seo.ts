/**
 * Title, description, social image and JSON-LD for a case study, built from its content entry.
 * Optional content-model fields (summary, client, outcomes…) are used when present; nothing is invented.
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { SITE_ORIGIN } from '@data/seo';
import type { PageSeo } from '@layouts/Base.astro';
import type { Work } from '@utils/works';
import { ids, canonicalUrl, snippet, plainText, type JsonLdNode } from '@utils/seo';

/** Client names that differ between the title, description and live link; left out of schema until confirmed. */
export const CLIENT_UNDER_REVIEW = new Set(['colbart-holdings']);

/** "TA Scan - Powered by Anju" → "TA Scan"; "Claio Pets (AI Scribe)" → "Claio Pets". */
export const shortName = (title: string) => title.replace(/\s+-\s+.*$/, '').replace(/\s*\(.*\)\s*$/, '').trim();

/** "Framer Development" → "Framer development"; "Web Design" → "web design" (Framer stays a proper noun). */
const serviceWords = (s: string) => s.toLowerCase().replace(/\bframer\b/g, 'Framer');
/** "Insurance" → "insurance"; acronyms such as "AI SaaS" keep their case. */
const industryWords = (s: string) => (/[A-Z]{2}/.test(s) ? s : s.toLowerCase());
const article = (w: string) => (/^[aeiou]/i.test(w) && !/^(u[bcfhjkqrst][aeiou])/i.test(w) ? 'an' : 'a');
const letters = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const listJoin = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);

export function caseStudyTitle(work: Work): string {
  const d = work.data;
  if (d.seoTitle) return d.seoTitle;
  const name = shortName(d.title);
  const candidates = [
    `${name}: ${d.industry} Website Case Study — James Moses`,
    `${name} Website Case Study — James Moses`,
    `${name} Case Study — James Moses`,
  ];
  return candidates.find((t) => t.length <= 60) ?? candidates.at(-1)!;
}

export function caseStudyDescription(work: Work): string {
  const d = work.data;
  if (d.seoDescription) return d.seoDescription;
  if (d.summary) return snippet(d.summary);
  const body = plainText(work.body ?? '');
  if (body.length >= 90) return snippet(body);
  // Too little body copy: compose from the visible facts (tagline, body, services, industry, year).
  const services = listJoin(d.services.map(serviceWords));
  const sameAsTagline = letters(body).startsWith(letters(d.tagline).slice(0, 15));
  const lead = body && !sameAsTagline ? ` ${body.replace(/\.?$/, '.')}` : '';
  const industry = industryWords(d.industry);
  return snippet(
    `${shortName(d.title)}: ${d.tagline.replace(/\.$/, '')}.${lead} ${services.charAt(0).toUpperCase()}${services.slice(1)} by James Moses for ${article(industry)} ${industry} client, ${d.year}.`,
  );
}

export function clientOf(work: Work): { name: string; url?: string } | undefined {
  const d = work.data;
  if (d.client) return d.client;
  if (CLIENT_UNDER_REVIEW.has(work.id)) return undefined;
  // A *.framer.website link is a Framer-hosted build, not the client's own domain.
  const url = d.live && !/\.framer\.website/.test(d.live.url) ? d.live.url : undefined;
  return { name: shortName(d.title), url };
}

export function relatedWorks(work: Work, works: Work[], max = 3): Work[] {
  const d = work.data;
  if (d.related?.length) return d.related.map((id) => works.find((w) => w.id === id)).filter((w): w is Work => !!w);
  return works.filter((w) => w.id !== work.id && w.data.industry === d.industry).slice(0, max);
}

export async function caseStudySeo(work: Work, works: Work[], ogImage?: ImageMetadata): Promise<PageSeo> {
  const d = work.data;
  const path = `/works/${work.id}`;
  const title = caseStudyTitle(work);
  const description = caseStudyDescription(work);
  const imageUrl = ogImage
    ? new URL((await getImage({ src: ogImage, width: 1200, height: 630, fit: 'cover', format: 'jpg', quality: 80 })).src, SITE_ORIGIN).href
    : undefined;
  const client = clientOf(work);
  const related = relatedWorks(work, works);

  const creativeWork: JsonLdNode = {
    '@type': 'CreativeWork',
    '@id': ids.work(work.id),
    name: d.title,
    headline: d.title,
    alternativeHeadline: d.tagline,
    description,
    ...(d.summary ? { abstract: d.summary } : {}),
    url: canonicalUrl(path),
    ...(imageUrl ? { image: imageUrl } : {}),
    dateCreated: String(d.year),
    genre: d.industry,
    keywords: d.services,
    inLanguage: 'en',
    creator: { '@id': ids.person },
    ...(client ? { sourceOrganization: { '@type': 'Organization', name: client.name, ...(client.url ? { url: client.url } : {}) } } : {}),
    ...(d.live ? { about: { '@type': 'WebSite', url: d.live.url, name: `${shortName(d.title)} website` } } : {}),
    ...(d.technology?.length ? { tool: d.technology } : {}),
    // Testimonials stay visible-only: self-serving Review markup is not eligible for rich results (SEO-AUDIT.md H6).
    isPartOf: { '@id': ids.webpage('/works') },
    mainEntityOfPage: { '@id': ids.webpage(path) },
  };

  return {
    title,
    description,
    image: ogImage,
    imageAlt: d.heroAlt ?? `${d.title} website, ${d.industry.toLowerCase()} case study by James Moses`,
    type: 'article',
    pageType: 'WebPage',
    mainEntity: ids.work(work.id),
    breadcrumbs: [{ name: 'Works', path: '/works' }, { name: d.title, path }],
    schema: [creativeWork],
    relatedLinks: related.map((w) => canonicalUrl(`/works/${w.id}`)),
  };
}
