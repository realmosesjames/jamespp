/**
 * /llms.txt (https://llmstxt.org): an optional plain-text summary for AI crawlers and answer engines.
 * Supplementary only; it does not guarantee rankings or citations. Built from the same data as the pages,
 * so it stays in step with them. Claims under review (SEO-IMPLEMENTATION.md) are left out.
 */
import type { APIRoute } from 'astro';
import { site, services, socials, hero, about } from '@data/site';
import { entity } from '@data/seo';
import { getWorks } from '@utils/works';
import { getPublishedServices } from '@utils/services';
import { getPublishedPosts } from '@utils/journal';
import { canonicalUrl } from '@utils/seo';

export const GET: APIRoute = async () => {
  const works = await getWorks();
  const servicePages = await getPublishedServices();
  const posts = await getPublishedPosts();
  const years = works.map((w) => w.data.year);
  const availability = site.availability.replace(/^Hire me \((.*)\)$/, '$1');

  const lines = [
    `# ${site.name}`,
    '',
    `> ${entity.description}`,
    '',
    '## Who',
    '',
    `- ${site.name}, ${entity.jobTitle.toLowerCase()}. Partner at ${entity.affiliation.name}, ${entity.affiliation.description.replace(/^A /, 'a ')} (${entity.affiliation.url}).`,
    `- Works with: ${hero.audience.replace(/^For /, '')}; marketing teams and VC-backed companies.`,
    `- Experience: ${about.stats.find((x) => /years/i.test(x.label))?.value ?? ''} years designing websites and brands.`,
    `- Industries: ${entity.industries.join(', ')}.`,
    `- Tools: Framer (including CMS), Figma and AI-assisted workflows.`,
    `- Track record on this site: ${works.length} published case studies, ${Math.min(...years)}–${Math.max(...years)}.`,
    '',
    '## Services',
    '',
    ...services.map((s) => `- ${s.title}: ${s.tags.join(', ')}`),
    ...servicePages.map((s) => `- [${s.data.title}](${canonicalUrl(`/services/${s.id}`)})`),
    '',
    '## Case studies',
    '',
    ...works.map((w) => {
      const live = w.data.live ? `; live site: ${w.data.live.url}` : '';
      return `- [${w.data.title}](${canonicalUrl(`/works/${w.id}`)}): ${w.data.industry}, ${w.data.year}; ${w.data.services.join(', ')}${live}`;
    }),
    ...(posts.length
      ? ['', '## Journal', '', ...posts.map((p) => `- [${p.data.title}](${canonicalUrl(`/journal/${p.id}`)}): ${p.data.description}`)]
      : []),
    '',
    '## Independent verification',
    '',
    `- Contra profile, projects and client reviews: ${site.contraUrl}`,
    `- Framer profile: ${site.framerProfileUrl}`,
    ...socials.map((s) => `- ${s.label}: ${s.href}`),
    '- Live client websites are linked from each case study above.',
    '',
    '## Contact',
    '',
    `- Contact page: ${canonicalUrl('/contact')}`,
    `- Email: ${site.email}`,
    `- Book a discovery call: ${site.calUrl}`,
    `- Availability: ${availability}`,
    '',
    '## Site',
    '',
    `- [Home](${canonicalUrl('/')})`,
    `- [Selected work](${canonicalUrl('/works')})`,
    `- Sitemap: ${canonicalUrl('/sitemap-index.xml')}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
