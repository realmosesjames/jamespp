# SEO implementation

How search, social and entity metadata are produced on realmosesjames.com, and how to change them. This builds on the approved [SEO-AUDIT.md](SEO-AUDIT.md). The related documents are:
- [KEYWORD-MAP.md](KEYWORD-MAP.md): which page owns which keyword.
- [COPY-RECOMMENDATIONS.md](COPY-RECOMMENDATIONS.md): visible copy changes waiting for approval.
- [SEO-QA.md](SEO-QA.md): measured results and launch checks.

**Principles:**
- Static HTML: every indexable page's content, links and metadata are in the server-rendered HTML, so no JavaScript is needed to read them.
- One source of truth for every value.
- Structured data only states what is visible on the site or independently verifiable.
- No hidden text, keyword stuffing, invented credentials or unsourced results.

---

## 1. Where things live

| Concern | File |
|---|---|
| Canonical origin, page titles and descriptions, entity facts, crawler policy, verification tokens, draft/preview rules | `src/data/seo.ts` |
| Visible site content (unchanged by SEO work) | `src/data/site.ts` |
| `<head>` tags: title, description, canonical, robots, Open Graph, Twitter/X, article dates, verification, RSS link | `src/components/seo/SEO.astro` |
| JSON-LD output (one `@graph` per page, `<` escaped) | `src/components/seo/JsonLd.astro` |
| Canonical URLs, entity `@id`s, Schema.org node builders, snippet trimming | `src/utils/seo.ts` |
| Case-study title, description, image and CreativeWork | `src/utils/case-study-seo.ts` |
| Page layout that assembles the graph from a page's `seo` object | `src/layouts/Base.astro` |
| Case-study, journal and service content models | `src/content.config.ts` |
| `robots.txt`, `llms.txt`, `rss.xml`, IndexNow key file | `src/pages/robots.txt.ts`, `llms.txt.ts`, `rss.xml.ts`, `[indexnow].txt.ts` |
| Sitemap (official `@astrojs/sitemap`), `lastmod`, published-only filter | `astro.config.mjs` |
| Redirects, security headers, noindex for `*.vercel.app` and `/api/*` | `vercel.json` |
| Share images (1200×630) | `src/assets/images/og/*.jpg`, made by `npm run make-og` |
| Build validator | `scripts/validate-seo.mjs` (`npm run validate:seo`) |

### A page's SEO in one object

Every page passes one `seo` object to `Base.astro`. For example, `src/pages/contact.astro`:

```astro
<Base seo={{
  title: pageMeta.contact.title,
  description: pageMeta.contact.description.replace('{availability}', availability),
  image: contactOg,                       // page-specific share image
  pageType: 'ContactPage',                // Schema.org type of this page's WebPage node
  mainEntity: ids.person,                 // what the page is about
  breadcrumbs: [{ name: 'Contact', path: '/contact' }],   // → BreadcrumbList (Home is added)
}}>
```

The other options are:
- `type: 'article'`
- `noindex`
- `schema` (extra nodes)
- `about`
- `published` and `modified`
- `relatedLinks`
- `canonical` (an override, for journal articles first published elsewhere)

---

## 2. URLs, canonicals and indexing

- **Canonical origin.** It is `https://www.realmosesjames.com` (`SITE_ORIGIN`), which feeds `astro.config.mjs` `site` and every canonical, `og:url`, sitemap `<loc>` and `@id`.
  - **Domain setting:** the matching Vercel domain setting (`www` primary, apex → 308 → `www`) is described in SEO-QA.md.
- **Canonical format.** Canonicals are absolute, with no trailing slash (except `/`), no query string and no `index.html`. Astro uses `trailingSlash: 'never'`, and Vercel 308-redirects `/works/` to `/works`.
- **Robots meta:**
  - Indexable pages get `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`.
  - The 404 page, drafts and every page of a Vercel **preview or development** build (`VERCEL_ENV`) get `noindex, follow`.
  - Local builds behave like production so they can be validated.
- **Staging hosts.** `vercel.json` sends `X-Robots-Tag: noindex` for any `*.vercel.app` host. That covers preview URLs and the `jamespp.vercel.app` alias of production, so only the real domain can be indexed.
  - **Framer staging:** `effective-decisions-986567.framer.app` is outside this codebase. Its canonicals point here. Approved for unpublishing on 15 Dec 2026; James unpublishes it in Framer (audit M6).
- **Human sitemap.** `/sitemap` lists every public page in the site's layout for people. It is `noindex, follow` and not in the XML sitemap. XSLT-styled XML sitemaps were not used because Chrome has removed XSLT.
- **Internal pages.** `/design-system` and `/resources` exist in `astro dev` only, and `/api/contact` sends `X-Robots-Tag: noindex`.
- **Status codes:**
  - Pages return 200 and unknown URLs return 404, with the 404 page.
  - Legacy redirects are permanent (308): `/sitemap.xml` → `/sitemap-index.xml`, `/index.html` → `/`, the apex → `www`, and trailing-slash variants.
  - Every legacy Framer URL still exists at the same path, so no other redirects are needed. Add any future renames to `vercel.json` `redirects` with `"permanent": true`.
- **Sitemap.** `@astrojs/sitemap` only lists canonical, indexable, published URLs: no 404, no drafts, and no empty journal index. Each `<lastmod>` is the last git commit touching the files the page is built from.
- **HTML language.** Every page has `<html lang="en">`, with `og:locale` `en_US`.

---

## 3. Entity graph (Schema.org JSON-LD)

Every page outputs one `@graph`. The same entity always has the same `@id`, so search engines and AI systems merge what they learn about it across pages.

| `@id` | Type | On | Connected to |
|---|---|---|---|
| `…/#person` | **Person**: James Moses | every page | `affiliation` → Herox Studio; `sameAs` LinkedIn, X, Instagram, Contra, Framer; `contactPoint` → /contact; `knowsAbout`; `image` (portrait) |
| `…/#herox-studio` | **Organization**: Herox Studio | every page | the Person's affiliation; `sameAs` Contra studio page |
| `…/#website` | **WebSite** | every page | `publisher` → Person |
| `…/#webpage` | **ProfilePage** | `/` | `mainEntity` → Person |
| `…/#service-<id>` | **Service** × 5 (the visible services) | `/` | `provider` → Person |
| `…/works#webpage` | **CollectionPage** | `/works` | `mainEntity` → ItemList of every case study's CreativeWork `@id` |
| `…/contact#webpage` | **ContactPage** | `/contact` | `mainEntity` → Person |
| `…/works/<slug>#work` | **CreativeWork** | each case study | `creator` → Person; `sourceOrganization` (the client); `about` → the live WebSite; `isPartOf` → /works; `image`, `genre` (industry), `keywords` (services), `dateCreated` |
| `…/<path>#breadcrumb` | **BreadcrumbList** | every page except home and 404 | linked from the page's WebPage node |
| `…/services/<slug>#service` | **Service** (+ **FAQPage** when FAQs are visible) | service pages, once published | `provider` → Person; `subjectOf` → case studies; `isRelatedTo` → other services |
| `…/journal/<slug>#article` | **BlogPosting** | journal articles, once published | `author`/`publisher` → Person; `about` → service pages; `isPartOf` → journal Blog |

So the Person is connected to:
- **verified profiles:** through `sameAs`;
- **services:** through `provider`, from the service side;
- **case studies:** through `creator`;
- **articles:** through `author`.

**Deliberately left out:**
- `Review`/`AggregateRating` for testimonials. Self-serving review markup is not eligible for rich results and can be treated as spam, so testimonials stay as visible content only.
- Location: "Global/Lagos GMT+1" is a time zone, and the site doesn't state where James is based.
- Years of experience, awards and partner tier, all under review (below).

### Claims flagged for manual review

None of these appear in structured data or `llms.txt` until they are resolved. Proposed fixes are in COPY-RECOMMENDATIONS.md C1–C7 and C10–C16.

| Claim | Where | Problem |
|---|---|---|
| ~~"8+ years" vs "5+ Years of experience"~~ | About text vs stat | ✅ Resolved 15 Dec: 8+ confirmed, stat corrected |
| "98% conversion after UX audit & optimization." | Stat | Confirmed by James (15 Dec) and kept visible. Still out of schema/llms.txt: no client, metric or source |
| "35 Projects completed" | Stat | Fine, but unverifiable as written (11 published) |
| ~~"Over 4.8 Reviews on Contra"~~ | Testimonials | ✅ Resolved 15 Dec: "Rated 4.9 on Contra" |
| ~~"30+ global web awards · $1M+ … · $800K+ …"~~ | Footer | ✅ Removed 15 Dec |
| ~~"Verified Framer Partner" / "GMT Framer Partner/Expert" / "Premium Framer Partner"~~ | About, hero, title | ✅ Resolved 15 Dec: "Framer Partner" everywhere; profile in `sameAs` |
| ~~"Colbart Holdings"~~ | Case study | ✅ Resolved 15 Dec: CobaltVisions Holdings, URL renamed with a 308 |
| "PCP Growth" | Case study | The work is branded Premier Capital Partners (PCP); industry says AI SaaS for a venture firm |
| ~~"Navena"~~ | Case study | ✅ Resolved 15 Dec: Nevena, URL renamed with a 308 |
| ~~"Shopify store" vs "Framer e-commerce store"~~ | Capi-tal Wears | ✅ Resolved 15 Dec: Framer store |
| Profile links (LinkedIn, X, Instagram, Contra, Herox Studio) | `sameAs` | Taken from the site. They could not be opened from the build environment (network allow-list), so please click each once |

---

## 4. Crawlers and AI engines

`robots.txt` is generated from `crawlers` in `src/data/seo.ts`. It groups crawlers by purpose, so search access and training access can be controlled separately.

| Group | User-agents | Policy |
|---|---|---|
| Search engines | Googlebot, Bingbot, DuckDuckBot, Applebot, YandexBot | Allow |
| **AI search and answer engines** (fetch pages to show and cite them in answers) | OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, DuckAssistBot | Allow |
| **AI model-training crawlers** (collect content to train models) | GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Meta-ExternalAgent, Bytespider | Allow: confirmed by James (15 Dec 2026). Set `ALLOW_AI_TRAINING = false` to disallow them. This does **not** affect Google Search, Bing, ChatGPT search, Perplexity or Claude answers |
| Everyone else | `*` | Allow |

**`/llms.txt`** is optional and supplementary; it is not a ranking mechanism. It is built from site data on every build:
- the entity line, who James works with, industries and tools;
- the services;
- every case study with its live site;
- published articles and service pages;
- verification links and contact.

It leaves out every claim under review.

---

## 5. Content collections

### Case studies (`src/content/works/*.md`)
The original fields are unchanged. These optional fields were added:
- `seoTitle` and `seoDescription`
- `summary`, `client`, `challenge`, `role`, `scope`, `approach`, `technology`
- `outcomes` (each **requires a `source`**)
- `testimonial`, `related`
- `heroAlt` and gallery `alt`

Each renders only when filled (`src/sections/case-study/CaseDetails.astro`, on the existing grid). Nothing renders today, so the pages look exactly as before.

### Services (`src/content/services/*.md`)
The service template is `src/pages/services/[slug].astro`. Its sections are:
- intro
- who it's for
- problems solved
- deliverables
- process
- relevant case studies
- verified testimonials (from `site.ts`)
- FAQ (with FAQPage schema)
- related services
- CTA

**Rules:**
- `status: draft` pages are built **only on preview deployments**, with `noindex` and a banner listing what's missing.
- `status: published` is rejected by the schema unless the page has an audience, at least 2 problems, at least 3 deliverables, at least 3 process steps, at least 1 case study, and no open `todo` items.
- **Current state:** six drafts exist, written only from existing site copy:
  - `framer-development`
  - `b2b-saas-website-design`
  - `venture-capital-website-design`
  - `website-revamp`
  - `website-migration`
  - `brand-identity`

  None are published.

### Journal (`src/content/journal/*.md`, format in `_README.md`)
The template is `src/pages/journal/[slug].astro` (BlogPosting), with an index at `/journal` (Blog).

Each article has these fields:
- `title`, `description`, `author`
- `pubDate`, `updatedDate`
- `cover` (with alt)
- `categories`, `services`, `related`
- `canonical`
- `draft`

An article is published only when `draft: false` **and** it has at least 300 words. Published articles automatically appear in:
- the sitemap
- `/rss.xml`
- `/llms.txt`
- `/journal`
- the JSON-LD graph

With no published articles, `/journal` isn't built, and `/rss.xml` is a valid, empty feed that no page links to.

---

## 6. Images and alt text

- **Case-study images:** all 72 have descriptive alt text written from what each image shows (`heroAlt`, gallery `alt`). Alt text that names a client uses the name shown in the image itself.
- **Portrait and logos:** the first hero portrait frame is "Portrait of James Moses", and the client logos carry the company names. The other flip-book frames and the duplicate logo strip have empty alt text (decorative).
- **Share images:** each page has a 1200×630 share image.
  - Home, works and contact have their own (`make-og` variants).
  - Case studies use their hero.
  - Articles use their cover.
  - The `og:image:alt` and `twitter:image:alt` tags are set.

---

## 7. Validation

`npm run build && npm run validate:seo` checks the production output and fails on any error. It checks:
- **Every page:** one `<title>`, a description, an absolute `www` canonical matching the URL, `og:url` = canonical, a complete Open Graph and Twitter set, the `og:image` file existing in the build, `lang="en"`, exactly one H1, and every `<img>` having an `alt` attribute.
- **JSON-LD:** it parses, uses `@context` schema.org, has Person/WebSite/Organization and a WebPage node, has no duplicate `@id`, and every `@id` reference resolves.
- **Uniqueness:** no duplicate titles or descriptions among indexable pages.
- **Sitemap:** every URL is built, indexable and its own canonical; every indexable page is listed.
- **Other files:** `robots.txt` names the sitemap, and `llms.txt` and `rss.xml` are well formed.

Results are in SEO-QA.md.

## 8. Adding or changing things

| Task | Do |
|---|---|
| Change a fixed page's title or description | `pageMeta` in `src/data/seo.ts` |
| Override a case study's title or description | `seoTitle` / `seoDescription` in its Markdown |
| Publish a service page | Fill the draft, remove `todo`, set `status: published`, check the preview deployment, merge |
| Publish an article | Add `src/content/journal/<slug>.md`, check it on the preview, set `draft: false`, merge |
| Rename a URL | Move the file, then add `{ "source": "/old", "destination": "/new", "permanent": true }` to `vercel.json` |
| Block AI training crawlers | `ALLOW_AI_TRAINING = false` in `src/data/seo.ts` |
| Add search-engine verification | Vercel env vars `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` (Production), then redeploy. DNS TXT verification needs neither |
| Regenerate share images | `npm run make-og` (needs Playwright) |
