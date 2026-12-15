// Validates the SEO output of a production build (no dependencies). Run after `npm run build`:
//   npm run validate:seo            (reads .vercel/output/static)
//   node scripts/validate-seo.mjs <dir>
// Checks every HTML page (title, description, canonical, robots, Open Graph, Twitter, lang, h1, image alt,
// JSON-LD syntax and @id references), the sitemap, robots.txt, llms.txt and rss.xml. Exits 1 on any error.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const ORIGIN = 'https://www.realmosesjames.com';
const root = process.argv[2] ?? '.vercel/output/static';
const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk(root);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const pathOf = (file) => {
  const r = '/' + relative(root, file).replace(/\\/g, '/');
  return r === '/index.html' ? '/' : r.replace(/\/index\.html$/, '').replace(/\.html$/, '');
};
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const metas = (html) => [...html.matchAll(/<meta\s[^>]*>/g)].map((m) => m[0]);
const meta = (html, key) => {
  const t = metas(html).find((m) => attr(m, 'name') === key || attr(m, 'property') === key);
  return t ? attr(t, 'content')?.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"') : undefined;
};
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const SITE_IDS = ['/#person', '/#website', '/#herox-studio', '/#person-image'].map((x) => ORIGIN + x);
const titles = new Map();
const descriptions = new Map();
const pages = new Map(); // path -> { canonical, indexable }
const allIds = new Set(SITE_IDS);
const refsByPage = [];

for (const file of htmlFiles) {
  const path = pathOf(file);
  const html = readFileSync(file, 'utf8');
  if (html.includes('http-equiv="refresh"')) continue; // redirect stubs
  const is404 = path === '/404';

  const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
  if (lang !== 'en') err(path, `html lang is "${lang}"`);

  const titleTags = [...html.matchAll(/<title>([^<]*)<\/title>/g)];
  if (titleTags.length !== 1) err(path, `${titleTags.length} <title> elements`);
  const title = decode(titleTags[0]?.[1] ?? '');
  if (!title) err(path, 'empty title');
  if (title.length > 60) warn(path, `title is ${title.length} characters (over 60): ${title}`);

  const desc = meta(html, 'description') ?? '';
  if (!desc) err(path, 'no meta description');
  else if (desc.length < 70 || desc.length > 160) warn(path, `description is ${desc.length} characters (aim for 70–160)`);

  const robots = meta(html, 'robots') ?? '';
  const indexable = !/noindex/.test(robots);
  // Pages meant to be noindex: the 404 and the human sitemap (/sitemap); any other noindex page is flagged.
  const intentionallyNoindex = is404 || path === '/sitemap';
  if (!intentionallyNoindex && !indexable) warn(path, `noindex (${robots})`);
  if (path === '/sitemap' && indexable) err(path, 'human sitemap should be noindex, follow');
  if (is404 && indexable) err(path, '404 page is indexable');

  const canonTag = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonTag) err(path, 'no canonical');
  else {
    if (!canonTag.startsWith(ORIGIN)) err(path, `canonical not on ${ORIGIN}: ${canonTag}`);
    const expected = ORIGIN + (path === '/' ? '/' : path);
    if (!is404 && canonTag !== expected) warn(path, `canonical ${canonTag} differs from page URL ${expected}`);
    if (canonTag !== '/' && canonTag.endsWith('/') && canonTag !== ORIGIN + '/') err(path, 'canonical has a trailing slash');
  }
  if (indexable) {
    if (titles.has(title)) err(path, `duplicate title (also ${titles.get(title)})`);
    titles.set(title, path);
    if (descriptions.has(desc)) err(path, `duplicate description (also ${descriptions.get(desc)})`);
    descriptions.set(desc, path);
  }
  pages.set(path, { canonical: canonTag, indexable });

  for (const key of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt', 'og:type', 'og:site_name', 'og:locale',
    'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:site']) {
    if (!meta(html, key)) err(path, `missing ${key}`);
  }
  if (meta(html, 'og:url') !== canonTag) err(path, 'og:url differs from canonical');
  const ogImage = meta(html, 'og:image') ?? '';
  if (!ogImage.startsWith(ORIGIN)) err(path, `og:image not absolute on ${ORIGIN}`);
  else if (!existsSync(join(root, decodeURIComponent(ogImage.slice(ORIGIN.length).split('?')[0])))) err(path, `og:image file not in build: ${ogImage}`);

  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) err(path, `${h1s} <h1> elements`);

  for (const img of html.matchAll(/<img\s[^>]*>/g)) {
    if (!/\salt(=|\s|\/?>)/.test(img[0])) err(path, `<img> without alt: ${img[0].slice(0, 100)}`);
  }

  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!scripts.length) err(path, 'no JSON-LD');
  for (const s of scripts) {
    let data;
    try { data = JSON.parse(s[1]); } catch (e) { err(path, `invalid JSON-LD: ${e.message}`); continue; }
    if (data['@context'] !== 'https://schema.org') err(path, 'JSON-LD @context is not https://schema.org');
    const graph = data['@graph'] ?? [data];
    const types = new Set();
    const ids = new Set();
    const refs = [];
    const visit = (node, top) => {
      if (Array.isArray(node)) return node.forEach((n) => visit(n, false));
      if (!node || typeof node !== 'object') return;
      if (top && !node['@type']) err(path, `JSON-LD node without @type: ${JSON.stringify(node).slice(0, 80)}`);
      if (node['@type']) types.add(node['@type']);
      if (node['@id'] && Object.keys(node).length > 1) {
        if (ids.has(node['@id'])) err(path, `duplicate JSON-LD @id ${node['@id']}`);
        ids.add(node['@id']);
        allIds.add(node['@id']);
        if (!node['@id'].startsWith(ORIGIN)) err(path, `@id not on ${ORIGIN}: ${node['@id']}`);
      } else if (node['@id']) refs.push(node['@id']);
      for (const [k, v] of Object.entries(node)) if (!k.startsWith('@')) visit(v, false);
      for (const [k, v] of Object.entries(node)) {
        if (['url', 'item'].includes(k) && typeof v === 'string' && v.startsWith('http') && !v.startsWith(ORIGIN) && k === 'item') err(path, `breadcrumb item off-site: ${v}`);
      }
    };
    graph.forEach((n) => visit(n, true));
    for (const t of ['Person', 'WebSite', 'Organization']) if (!types.has(t)) err(path, `JSON-LD missing ${t}`);
    if (!is404 && ![...types].some((t) => /Page$/.test(t))) err(path, 'JSON-LD has no WebPage node');
    refsByPage.push({ path, refs, local: ids });
  }
}

// Every @id reference must resolve to a node on the same page or a node defined somewhere on the site.
for (const { path, refs, local } of refsByPage) {
  for (const r of refs) if (!local.has(r) && !allIds.has(r)) err(path, `JSON-LD reference to unknown @id ${r}`);
}

// Sitemap: only canonical, indexable, built URLs.
const sitemapIndex = join(root, 'sitemap-index.xml');
if (!existsSync(sitemapIndex)) err('sitemap', 'sitemap-index.xml missing');
else {
  const subs = [...readFileSync(sitemapIndex, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const locs = subs.flatMap((s) => {
    if (!s.startsWith(ORIGIN)) err('sitemap', `sitemap not on ${ORIGIN}: ${s}`);
    const f = join(root, s.slice(ORIGIN.length));
    return existsSync(f) ? [...readFileSync(f, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]) : (err('sitemap', `missing ${s}`), []);
  });
  for (const loc of locs) {
    if (!loc.startsWith(ORIGIN)) { err('sitemap', `URL not on ${ORIGIN}: ${loc}`); continue; }
    const p = loc.slice(ORIGIN.length) || '/';
    const page = pages.get(p === '' ? '/' : p);
    if (!page) err('sitemap', `URL has no built page: ${loc}`);
    else {
      if (!page.indexable) err('sitemap', `noindex page in sitemap: ${loc}`);
      if (page.canonical !== loc) err('sitemap', `URL is not its page's canonical: ${loc} vs ${page.canonical}`);
    }
  }
  for (const [p, page] of pages) {
    if (page.indexable && !locs.includes(page.canonical)) warn('sitemap', `indexable page not in sitemap: ${p}`);
  }
  console.log(`sitemap: ${locs.length} URLs`);
}

// robots.txt, llms.txt, rss.xml
const robotsFile = join(root, 'robots.txt');
if (!existsSync(robotsFile)) err('robots.txt', 'missing');
else {
  const r = readFileSync(robotsFile, 'utf8');
  if (!r.includes(`Sitemap: ${ORIGIN}/sitemap-index.xml`)) err('robots.txt', 'no Sitemap line for the canonical origin');
  if (/^Disallow:\s*\/\s*$/m.test(r.split('# AI model-training')[0])) err('robots.txt', 'search crawlers disallowed');
}
const llms = join(root, 'llms.txt');
if (!existsSync(llms)) err('llms.txt', 'missing');
else if (/realmosesjames\.com/.test(readFileSync(llms, 'utf8').replaceAll(ORIGIN, ''))) err('llms.txt', 'links to a non-canonical host');
const rssFile = join(root, 'rss.xml');
if (!existsSync(rssFile)) err('rss.xml', 'missing');
else if (!/^<\?xml[\s\S]*<rss[\s\S]*<channel>[\s\S]*<\/channel>\s*<\/rss>\s*$/.test(readFileSync(rssFile, 'utf8'))) err('rss.xml', 'not a well-formed RSS document');

console.log(`pages: ${pages.size} HTML (${[...pages.values()].filter((p) => p.indexable).length} indexable)`);
for (const w of warnings) console.log(`warn  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
console.log(errors.length ? `\n${errors.length} error(s), ${warnings.length} warning(s)` : `\nOK: 0 errors, ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
