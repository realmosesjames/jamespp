/**
 * /llms.txt: a plain-text summary of the site for AI crawlers and answer engines (https://llmstxt.org).
 * Built from the same data as the pages, so it stays in step with them. Deliberately lists only
 * facts already on the site; claims under review in SEO-AUDIT.md (H2, H5) are left out.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, socials } from '@data/site';

export const GET: APIRoute = async () => {
  const works = (await getCollection('works')).sort((a, b) => a.data.order - b.data.order);
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} is an independent digital designer and Framer partner. Services: ${[
      ...new Set(works.flatMap((w) => w.data.services)),
    ].join(', ')}.`,
    '',
    '## Pages',
    '',
    `- [Home](${site.url}/): introduction, services, selected work and testimonials`,
    `- [Works](${site.url}/works): every case study, filterable by service`,
    `- [Contact](${site.url}/contact): project enquiry form and discovery-call booking`,
    '',
    '## Case studies',
    '',
    ...works.map((w) => `- [${w.data.title}](${site.url}/works/${w.id}) (${w.data.year}): ${w.data.services.join(', ')}`),
    '',
    '## Contact',
    '',
    `- Email: ${site.email}`,
    `- Book a call: ${site.calUrl}`,
    `- Availability: ${site.availability.replace(/^Hire me \((.*)\)$/, '$1')}`,
    ...socials.map((s) => `- ${s.label}: ${s.href}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
