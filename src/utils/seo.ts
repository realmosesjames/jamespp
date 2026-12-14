/**
 * SEO helpers: canonical URLs, entity identifiers and Schema.org node builders.
 * Every JSON-LD @id on the site comes from `ids`, so the same entity has the same identifier on every page.
 */
import { SITE_ORIGIN, seoDefaults, entity } from '@data/seo';
import { site, services } from '@data/site';

/** Canonical absolute URL for a path: origin + path, no trailing slash (except the root), no query or hash. */
export function canonicalUrl(path: string): string {
  const clean = path.split(/[?#]/)[0].replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
  return new URL(clean, SITE_ORIGIN).href;
}

export const ids = {
  person: `${SITE_ORIGIN}/#person`,
  website: `${SITE_ORIGIN}/#website`,
  affiliation: `${SITE_ORIGIN}/#herox-studio`,
  personImage: `${SITE_ORIGIN}/#person-image`,
  service: (key: string) => `${SITE_ORIGIN}/#service-${key}`,
  webpage: (path: string) => `${canonicalUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${canonicalUrl(path)}#breadcrumb`,
  work: (slug: string) => `${canonicalUrl(`/works/${slug}`)}#work`,
  servicePage: (slug: string) => `${canonicalUrl(`/services/${slug}`)}#service`,
  article: (slug: string) => `${canonicalUrl(`/journal/${slug}`)}#article`,
};

export type JsonLdNode = Record<string, unknown>;
export interface Crumb { name: string; path: string }

/** Trim to a search-snippet length at a sentence, else a word boundary. */
export function snippet(text: string, max = seoDefaults.descriptionMax): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.lastIndexOf('. ');
  if (sentence > max * 0.55) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;:–—-]$/, '')}…`;
}

/** Plain text from a Markdown body (for descriptions and word counts). */
export function plainText(md: string): string {
  return md
    .replace(/^#{1,6}\s.*$/gm, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_>`#]/g, '')
    .replace(/^\s*[-+]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export const wordCount = (md: string) => (plainText(md).match(/\S+/g) ?? []).length;

// ---------------------------------------------------------------------------------------------
// Site-wide nodes (on every page)
// ---------------------------------------------------------------------------------------------

export function personNode(imageUrl?: string): JsonLdNode {
  return {
    '@type': 'Person',
    '@id': ids.person,
    name: site.name,
    url: `${SITE_ORIGIN}/`,
    jobTitle: entity.jobTitle,
    description: entity.description,
    ...(imageUrl ? { image: { '@type': 'ImageObject', '@id': ids.personImage, url: imageUrl, caption: site.name } } : {}),
    email: `mailto:${site.email}`,
    knowsAbout: entity.knowsAbout,
    affiliation: { '@id': ids.affiliation },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'New projects',
      email: site.email,
      url: canonicalUrl('/contact'),
      availableLanguage: 'English',
    },
    sameAs: site.sameAs,
    mainEntityOfPage: { '@id': ids.webpage('/') },
  };
}

export function affiliationNode(): JsonLdNode {
  const a = entity.affiliation;
  return { '@type': 'Organization', '@id': ids.affiliation, name: a.name, url: a.url, description: a.description, sameAs: a.sameAs };
}

export function websiteNode(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: `${SITE_ORIGIN}/`,
    name: site.name,
    description: entity.description,
    inLanguage: seoDefaults.lang,
    publisher: { '@id': ids.person },
  };
}

// ---------------------------------------------------------------------------------------------
// Page-level nodes
// ---------------------------------------------------------------------------------------------

export type WebPageType = 'WebPage' | 'ProfilePage' | 'CollectionPage' | 'ContactPage' | 'ItemPage';

export function webPageNode(o: {
  path: string; type: WebPageType; title: string; description: string; imageUrl?: string;
  mainEntity?: string; about?: string; hasBreadcrumb: boolean; dateModified?: string; relatedLinks?: string[];
}): JsonLdNode {
  return {
    '@type': o.type,
    '@id': ids.webpage(o.path),
    url: canonicalUrl(o.path),
    name: o.title,
    description: o.description,
    inLanguage: seoDefaults.lang,
    isPartOf: { '@id': ids.website },
    ...(o.about ? { about: { '@id': o.about } } : {}),
    ...(o.mainEntity ? { mainEntity: { '@id': o.mainEntity } } : {}),
    ...(o.imageUrl ? { primaryImageOfPage: { '@type': 'ImageObject', url: o.imageUrl } } : {}),
    ...(o.hasBreadcrumb ? { breadcrumb: { '@id': ids.breadcrumb(o.path) } } : {}),
    ...(o.dateModified ? { dateModified: o.dateModified } : {}),
    ...(o.relatedLinks?.length ? { relatedLink: o.relatedLinks } : {}),
  };
}

export function breadcrumbNode(path: string, crumbs: Crumb[]): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': ids.breadcrumb(path),
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: canonicalUrl(c.path) })),
  };
}

/** The services listed on the home page, as Service nodes provided by the Person. */
export function homeServiceNodes(): JsonLdNode[] {
  return services.map((s) => ({
    '@type': 'Service',
    '@id': ids.service(s.id),
    name: s.title.replace(/\s*\(.*\)$/, ''),
    description: s.body.replace(/\s+/g, ' '),
    serviceType: s.tags,
    provider: { '@id': ids.person },
    audience: { '@type': 'BusinessAudience', name: 'B2B SaaS companies and venture partners' },
    url: `${SITE_ORIGIN}/#approach`,
  }));
}
