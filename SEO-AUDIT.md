# SEO, AEO and GEO audit: realmosesjames.com

**Audit date:** 14 December 2026
**Scope:**
- The live site at https://www.realmosesjames.com/ (Astro on Vercel, project `aleo-framer-s-projects/jamespp`).
- This repository at commit `47439b4`.
- The original Framer site (https://effective-decisions-986567.framer.app/), for legacy comparison.

**Status:** approved on 14 December 2026. The primary host is the apex, `realmosesjames.com`. Availability is "January 2027". Phases 0 and 1 are done; see [Progress](#progress) below. The original audit text below is unchanged. Nothing here proposes a redesign: every recommendation keeps the current layout and visual identity.

**Positioning this audit measures against:**
- Independent website designer
- Verified Framer Partner
- B2B SaaS website designer
- Venture capital website designer
- Website revamp and migration specialist
- Creative direction and brand identity

### How the audit was done

- **Crawl:** every URL in the live sitemap (14 pages) plus probe URLs, fetched with `curl` as a generic browser and as Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and CCBot.
- **HTML parsing:** titles, descriptions, canonicals, robots, Open Graph and Twitter tags, `hreflang`/`lang`, headings, images and `alt` text, links, and JSON-LD.
- **Lighthouse 12:** mobile and desktop presets, run against the live site on 4 representative pages.
- **Repository review:** `src/data/site.ts`, `src/content/works/*.md`, `src/layouts/Base.astro`, `astro.config.mjs` and `public/robots.txt`.
- **Vercel configuration:** read with the Vercel CLI (read-only).

### Limits of this audit

These things could not be checked from the audit environment:

- **Search Console, Bing Webmaster Tools and DNS TXT records.** I have no access to these accounts.
- **External links** to LinkedIn, Contra, X, Instagram, cal.com and client sites. The network allowlist blocks these hosts, so they are listed for manual checking, not marked as broken.
- **TLS.** The environment reaches the internet through an intercepting proxy. Its certificate result (C2) must be confirmed in a normal browser.
- **Core Web Vitals field data.** This needs real-user traffic, from CrUX or Vercel Speed Insights. The scores here are lab measurements.

---

## Progress

| ID | Status | What was done | How it was checked |
|---|---|---|---|
| C1 | ✅ Done | Vercel → project `jamespp` → Domains: `realmosesjames.com` is now primary, and `www.realmosesjames.com` 308-redirects to it. No code change was needed, because canonicals, the sitemap and schema already used the apex. | `curl -sI`: apex → 200; `www` → 308 → `https://realmosesjames.com` with the same path. |
| C2 | ✅ Resolved | The apex now has its own Let's Encrypt certificate (`CN=realmosesjames.com`, expires 14 Mar 2027). | `curl -v` handshake on both hosts. Still worth opening it once in a browser. |
| C3 | ⏳ Yours | DNS records are untouched. Compare them with the old DNS zone in Vercel → Domains → DNS Records. | n/a |
| C4 | ✅ Done | Availability now reads "Hire me (Available January 2027)" in the status bar and footer (`src/data/site.ts`). | Built HTML. |
| H1 | ✅ Done | `vercel.json` adds a permanent redirect from `/sitemap.xml` to `/sitemap-index.xml`. The sitemap now has a `<lastmod>` per URL: the date of the last commit to the files the page is built from (`astro.config.mjs`). | Built sitemap; live redirect checked after deploy. |
| H7 | ⏳ Yours | Search Console and Bing setup. Submit `https://realmosesjames.com/sitemap-index.xml`. | n/a |
| M2 | ✅ Done | `/resources` is no longer built or deployed: it is injected in `astro dev` only, like `/design-system`. The `Disallow: /resources` line was removed from `robots.txt`. | Built output has no `/resources`. |
| M7 | ✅ Done | `twitter:site`, `twitter:creator` (`@realmosesjames`, taken from the X URL in `site.sameAs`) and `og:locale` (`en_US`, matching the site's US spelling) were added. Case studies use `og:type=article`. | Built HTML. |
| L1 | ✅ Done | `/llms.txt` is generated at build time from `site.ts` and the works collection (`src/pages/llms.txt.ts`). It lists only facts already on the site and leaves out the claims under review (H2, H5). | Built file. |
| L2 | ✅ Done | `vercel.json` adds `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN` and `Permissions-Policy`. HSTS is left as Vercel sets it. | Live headers checked after deploy. |
| L3 | ✅ Done | `public/favicon.ico` (16, 32 and 48 px) is made from the existing monogram. | Built file. |
| L4 | ✅ Done | `/index.html` 308-redirects to `/` (`vercel.json`). | Live, after deploy. |
| L5 | ✅ Done | Footer heading now reads "Ready to build something exceptional?" in the text layer. The visible layout is unchanged. | Built HTML. |
| L6 | ⚠️ Partly done | The hint is now `aria-hidden`, but Lighthouse still checks its contrast: `#595757` on `#0a0a0a` is 2.75:1. Reaching 4.5:1 needs `#7a7878` for the hint. That is a visible colour change, so it **needs your approval**. | Lighthouse desktop accessibility is still 96. |
| L7 | ✅ Done | Live links for TA Scan, Bloomrecep and PCP Growth now use `https://`. They could not be opened from the audit environment, so please click each once. | n/a |
| L8 | ✅ Done | The Instagram link has had its tracking parameters removed. | Built HTML. |

Phases 2–4 (H2–H6, M1, M3–M5, M8, M9) wait for the facts and copy listed in the roadmap.

---

## Summary

| Priority | Count | Headline |
|---|---|---|
| **Critical** | 4 | Canonical/sitemap host ≠ served host; apex HTTPS certificate; DNS records after the nameserver move; out-of-date availability shown on every page |
| **High** | 7 | `/sitemap.xml` (legacy) is 404; conflicting professional claims; titles and descriptions don't target your positioning; thin case studies; data errors in case studies; incomplete entity schema; Search Console not confirmed |
| **Medium** | 9 | Image alt text; robots/noindex conflict on `/resources`; no service landing pages; no FAQ/answer content; H1 wording; Framer staging copy still public; social tags; internal linking; claim sources |
| **Low** | 10 | `llms.txt`; security headers; `/favicon.ico`; `/index.html` duplicate; heading text glitch; contrast; `http://` outbound links; tracking parameters; field-data monitoring; mailbox on own domain |

**What is already in good shape (keep it):**
- Every page is static HTML rendered at build time.
- All content is in the initial HTML; no JavaScript is needed to read it.
- One H1 per page.
- `lang="en"` on every page.
- All 14 legacy Framer URLs resolve with 200 at the same paths.
- Trailing-slash variants 308-redirect to the slash-less URL.
- Images are served as AVIF/WebP with `srcset`, explicit dimensions, lazy loading below the fold and `fetchpriority` on the main above-the-fold image.
- Every search and AI crawler tested gets a 200.
- There is a JSON-LD graph with Person, WebSite, ProfessionalService, CollectionPage/ItemList and CreativeWork + BreadcrumbList entries.
- Vercel Web Analytics is installed.

**Lighthouse, live site (lab, 14 Dec 2026):**

| Page | Device | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 100 | 100 | 100 | 100 | 1.3 s | 60 ms | 0 |
| `/` | desktop | 100 | 96 | 100 | 100 | 0.3 s | 0 ms | 0 |
| `/works` | mobile | 96 | 100 | 100 | 100 | 2.8 s | 0 ms | 0 |
| `/works` | desktop | 100 | 96 | 100 | 100 | 0.6 s | 0 ms | 0.002 |
| `/works/precision-labs` | mobile | 100 | 100 | 100 | 100 | 1.2 s | 0 ms | 0 |
| `/works/precision-labs` | desktop | 100 | 96 | 100 | 100 | 0.4 s | 0 ms | 0 |
| `/contact` | mobile | 100 | 100 | 100 | 100 | 1.1 s | 0 ms | 0.025 |
| `/contact` | desktop | 100 | 96 | 100 | 100 | 0.3 s | 0 ms | 0.002 |

---

## 1. Current implementation

### 1.1 Hosting, domains and URLs

| Item | Finding |
|---|---|
| Host | Vercel project `jamespp`, production branch `main`. Domains on the project: `realmosesjames.com` → **redirects to** `www.realmosesjames.com`, `www.realmosesjames.com` (primary) and `jamespp.vercel.app`. |
| DNS | The nameservers for `realmosesjames.com` are now **Vercel's**. The domain was added to the team about 36 minutes before the audit. |
| HTTPS | `www` serves a valid Let's Encrypt certificate. HSTS is `max-age=63072000` (no `includeSubDomains`, no `preload`). |
| Apex | `https://realmosesjames.com/` → **308** → `https://www.realmosesjames.com/`. The certificate seen on the apex was issued for `CN=www.realmosesjames.com` only; see C2. |
| URL style | No trailing slash. `/works/` and `/contact/` → 308 to the slash-less URL. Path matching is case-sensitive (`/Works` → 404). |
| Rendering | Static prerendered HTML. The only server route is `POST /api/contact` (Vercel function). |
| Legacy Framer URLs | All 14 URLs in the old Framer sitemap exist at the same paths. `/works/dream-os` (PCP Growth) keeps its legacy slug. |
| Framer staging | `effective-decisions-986567.framer.app` is still published, with canonicals pointing to `realmosesjames.com`. |

### 1.2 Metadata by page (live)

| URL | Title (chars) | Description | Canonical |
|---|---|---|---|
| `/` | James Moses - Independent Digital Designer \| Premium Framer Partner (67) | Site-wide description, 182 chars | `https://realmosesjames.com/` |
| `/works` | Works - Framer revamp expert (28) | **Same text as `/`** | `https://realmosesjames.com/works` |
| `/contact` | Contact - Framer revamp expert (30) | Own text, 130 chars | `https://realmosesjames.com/contact` |
| `/works/archway-capital` | Archway Capital - Framer revamp expert | "Real estate is entering a new era." (**34**) | apex |
| `/works/bloomrecep---clinical-ops` | Bloomrecep - Clinical ops - Framer revamp expert | 156 | apex |
| `/works/capi-tal-wears` | Capi-tal Wears - Shopify store - Framer revamp expert | "Framer e-commerce store." (**24**) | apex |
| `/works/claio-pets` | Claio Pets (AI Scribe) - Framer revamp expert | 116 | apex |
| `/works/claio.ai` | Claio.ai - Framer revamp expert | 157 | apex |
| `/works/colbart-holdings` | Colbart Holdings - Framer revamp expert | 154 (describes "CobaltVisions Holdings") | apex |
| `/works/crestline-insure` | Crestline Insure - Framer revamp expert | 78 | apex |
| `/works/dream-os` | PCP Growth - Framer revamp expert | 152 | apex |
| `/works/navena-framer-portfolio` | Navena Framer Portfolio - Framer revamp expert | 147 | apex |
| `/works/precision-labs` | Precision Labs - Framer revamp expert | 150 (ends in "…") | apex |
| `/works/ta-scan-powered-by-anju` | TA Scan - Powered by Anju - Framer revamp expert | 154 | apex |
| `/resources` | Assets - Framer revamp expert | `noindex` | apex |
| 404 | Page not found | `noindex`, HTTP 404 | n/a |

- **Every page:** robots is `max-image-preview:large`; `og:type website`; `og:title`/`og:description`/`og:url`/`og:image` (1200×630) and `twitter:card summary_large_image` are present.
- **`og:image`:** pages without their own image use a default share image. Case studies use their cover image.
- **Missing:** `twitter:site`, `twitter:creator` and `og:locale`.

### 1.3 Sitemap and robots

- **`/robots.txt`:**
  ```
  User-agent: *
  Allow: /
  Disallow: /resources

  Sitemap: https://realmosesjames.com/sitemap-index.xml
  ```
- **`/sitemap-index.xml`:** points to `/sitemap-0.xml`, which lists 14 URLs, all on the **apex** host. There is no `lastmod`.
- **`/sitemap.xml`** (the URL Framer used): **404**.

### 1.4 Structured data (JSON-LD `@graph`)

| Page | Types | Notes |
|---|---|---|
| All | `Person` (`@id …/#person`) | Includes name, url, `jobTitle: "Independent Digital Designer"`, email and `sameAs` (LinkedIn, X, Instagram, Contra). It has no `image`, `description`, `knowsAbout`, `worksFor`, `memberOf`, `address`/`homeLocation` or Framer profile. |
| `/` | `WebSite`, `ProfessionalService` | The service has no `@id`, `description`, `image`, `sameAs`, `priceRange` or `hasOfferCatalog`. `serviceType` holds marketing headings rather than service names. |
| `/works` | `CollectionPage` + `ItemList` (11 items) | OK. |
| `/works/*` | `CreativeWork` + `BreadcrumbList` | The CreativeWork has no `image`, client (`sourceOrganization`/`about`) or `abstract`. Its `genre` comes from `industry`, which is wrong for PCP Growth ("AI SaaS" for a VC firm). |
| `/contact` | `ContactPage` | OK. |

### 1.5 Headings

- Every page has one H1. Case-study H1s start with a decorative "(→)" glyph.
- **Home H1:** "James Moses, nocode / digital designer". H2s: "Creative brands I've helped", "What can JM/MO do for you", and others.
- The footer H2 reads "Ready to build**something** exceptional?" in the text layer: a `<br>` stands in for the space.

### 1.6 Images

- **Delivery:** formats are AVIF/WebP with `srcset`, and every image has width and height.
- **Loading:** below-the-fold images are lazy-loaded and the hero image has `fetchpriority`.
- **Empty `alt`:** 23 of 32 images on `/`, and 2–3 per case study. Some are correctly decorative, such as duplicate flip-book frames and the logo inside a labelled link. Others are content images: the portrait of James, client logos and case-study gallery images.

### 1.7 Internal linking

- **Navigation and footer:** Home, Works and Contact are linked from every page (70/16/14 links across the crawl).
- **Case studies:**
  - Each links to exactly one "Next project".
  - 7 are linked from the home page; Claio Pets, Colbart, Navena and Capi-tal Wears are linked only from `/works` and from one "Next project" card.
- **Service filters:** these are query strings (`/works?service=…`), so they aren't separate indexable pages.

### 1.8 Crawlers and AI engines

- **Crawler access:** every crawler tested gets HTTP 200: Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and CCBot.
- **robots.txt:** there are no bot-specific rules.
- **Server-rendered content:** all text, links and JSON-LD are in the HTML the server sends, so crawlers need no JavaScript.
- **Missing files:** there is no `/llms.txt`.

### 1.9 Verification and analytics

- **Analytics:** Vercel Web Analytics (`/_vercel/insights/script.js`).
- **Search verification:** there is no `google-site-verification` or `msvalidate.01` meta tag. Any DNS TXT verification records cannot be seen from here.
- **Speed Insights:** not installed, so no field Core Web Vitals are collected.

---

## 2. Identified issues and 3. Recommended solutions

Each issue lists its **priority**, **impact**, **evidence**, **fix** and **files**.

### Critical

#### C1: Canonical, sitemap, Open Graph and schema URLs point to a host that redirects
- **Evidence:**
  - Every page is served on `https://www.realmosesjames.com`.
  - `rel=canonical`, `og:url`, `og:image`, all JSON-LD `@id`/`url` values, every `<loc>` in the sitemap and the robots `Sitemap:` line use `https://realmosesjames.com`.
  - That apex host 308-redirects to `www` (Vercel domain setting).
- **Impact:**
  - Search engines get conflicting signals: a canonical that redirects and a sitemap full of redirecting URLs. Search Console will report "Page with redirect" for all 14 sitemap URLs and may index a different version than the one you chose.
  - Entity references in schema point at URLs that redirect.
  - This undermines everything else in the audit.
- **Fix:** choose **one** canonical host and use it everywhere.
  - **Recommended: keep the apex (`realmosesjames.com`) as primary.** It matches the canonicals the Framer site used, any existing backlinks and the code as it is now.
  - In Vercel → Project `jamespp` → Settings → Domains: set `realmosesjames.com` as primary, and set `www.realmosesjames.com` to redirect (308) to it.
  - This needs **no code change**, but it must wait until C2 is resolved.
  - **Alternative:** keep `www` as primary and change `site` in `astro.config.mjs` and `site.url` in `src/data/site.ts` to `https://www.realmosesjames.com`.
- **Files:** none for the recommended route (Vercel domain settings). For the alternative: `astro.config.mjs`, `src/data/site.ts`, `public/robots.txt`.

#### C2: HTTPS certificate on the apex domain (confirm in a browser)
- **Evidence:** `https://realmosesjames.com/` presented a certificate for `CN=www.realmosesjames.com`, which doesn't name the apex, so `curl` rejected it. This was seen through the audit environment's proxy; the domain had been added to Vercel about 36 minutes earlier, so the apex certificate may still have been issuing.
- **Impact:** if a real browser sees the same thing, anyone typing `realmosesjames.com` and every old link to the apex gets a security warning before the redirect. That loses visits and link equity, and it blocks C1's recommended route.
- **Fix:**
  - Open `https://realmosesjames.com` in a private browser window, and check Vercel → Domains shows "Valid Configuration" and a certificate for both hosts.
  - If the apex certificate is missing, use "Refresh"/re-verify in Vercel Domains.
- **Files:** none (Vercel).

#### C3: DNS records may have been lost when the nameservers moved to Vercel
- **Evidence:** the nameservers for `realmosesjames.com` now point to Vercel; the domain was added about 36 minutes before the audit. Records at the old DNS host are no longer served unless they were recreated in Vercel DNS.
- **Impact:** if they were lost:
  - **Search Console:** if the property was verified by a DNS TXT record, verification will lapse.
  - **Email:** MX/SPF/DKIM/DMARC records for any `@realmosesjames.com` mail, and any Resend sending domain, will stop working.
  - **Other services:** Bing, Pinterest and similar domain verifications will also lapse.
- **Fix:**
  - Compare the old DNS zone export with Vercel → Domains → `realmosesjames.com` → DNS Records.
  - Recreate any missing TXT, MX and CNAME records.
  - **This is a DNS change, so it is yours to make.** I have not touched DNS.
- **Files:** none (Vercel DNS).

#### C4: Out-of-date availability shown on every page
- **Evidence:** the status bar and footer on every page say "Digital Nomad / Hire me (**Available October 2026**)". October 2026 has passed.
- **Impact:**
  - Visitors and AI answer engines quote it verbatim, and it signals that the site is unmaintained.
  - It sits next to your call to action, so it costs enquiries.
- **Fix:** replace it with current availability you choose: a month you can start, or "Booking projects for Q1 2027". Optionally make it data-driven so it can't go stale silently; for example, hide the date once it has passed.
- **Files:** `src/data/site.ts` line 19 (`availability`).

### High

#### H1: The legacy `/sitemap.xml` returns 404
- **Evidence:** Framer served `/sitemap.xml`, and it is probably the sitemap submitted in Search Console. The Astro build serves `/sitemap-index.xml` and `/sitemap-0.xml`.
- **Impact:** Search Console will show "Couldn't fetch" for the submitted sitemap, which slows recrawling of the migrated pages.
- **Fix:**
  - Add a permanent redirect `/sitemap.xml` → `/sitemap-index.xml`. Use the Astro `redirects` config, or a `vercel.json` `redirects` entry with `permanent: true`.
  - Submit `/sitemap-index.xml` in Search Console.
  - Add `lastmod` to the sitemap with the `@astrojs/sitemap` `serialize` option.
- **Files:** `astro.config.mjs` (or a new `vercel.json`).

#### H2: Professional claims, experience and statistics contradict each other
These appear on the same home page, and several repeat site-wide in the footer:

| Claim | Where | Conflict / risk |
|---|---|---|
| "I've spent the past **8+ years** designing…" | About text (`site.ts` line 119) | Contradicts "**5+** Years of experience" in the stats directly below (`site.ts` line 125). |
| "**35** Projects completed" | Stats | Only 11 case studies are published. That's fine, but say what the 35 counts (for example "35+ projects since 2018"). |
| "**98%** conversion after UX audit & optimization." | Stats | Reads as a 98% conversion *rate*, which is not credible as written. Say what it measures (an uplift? for which client?), or remove it. |
| "Over **4.8** Reviews on Contra" | Testimonials link | Mixes up a rating with a count. Write it as "4.8★ on Contra (N reviews)". |
| "**30+ global web awards** · **$1M+** in pre-seed funding · **$800K+** in new project work and leads" | Footer, every page | No awards are named and no sources are given. AI engines and buyers discount claims they can't verify. |
| Partner status: "**Verified Framer Partner** & Website Revamp Expert", "**Premium Framer Partner**" (home title), "**GMT Framer Partner/Expert**", "Partner - **Herox Studio™** A Framer Revamp Company" | About heading, title, hero, navbar | Four different wordings of one credential. Only "Framer Partner" in Framer's own terms can be verified against Framer's partner directory. |
| Job title: "Independent Digital Designer" (title, schema), "nocode / digital designer" (H1), "independent brand & web platform" (about), "Framer revamp expert" (every title suffix) | Several | Inconsistent wording weakens entity recognition in Knowledge Graph and LLM answers. |
| Testimonial counters "1x Hired", "3x Hired", "Hired 4x for Titan Network" | Testimonials | Fine, but the format isn't consistent. |

- **Fix:**
  - **Supply the true values. The audit can't and won't invent them.** Then use one canonical wording everywhere: site, schema, LinkedIn, Contra, X and the Framer partner profile.
  - **Suggested entity line** (adjust the facts): "James Moses is an independent website designer and Framer Partner who designs and builds Framer websites for B2B SaaS companies and venture capital firms, specialising in website revamps and migrations, creative direction and brand identity."
- **Files:** `src/data/site.ts` (about, stats, footer note, partner labels, title), `src/sections/home/Testimonials.astro` line 16, `src/sections/home/Hero.astro` (H1 text), `src/layouts/Base.astro` (schema `jobTitle`).

#### H3: Titles and descriptions don't target your positioning, and one description is duplicated
- **Evidence:**
  - Every page ends in " - Framer revamp expert".
  - None of "B2B SaaS", "venture capital", "website designer", "migration" or "brand identity" appears in any title.
  - `/works` reuses the home description word for word.
  - Two case-study descriptions are 24 and 34 characters long; one is cut off with "…".
  - The site-wide description reads "solid Marketing Directors and Venture Partners making serious moves", which is unclear.
- **Impact:** lower relevance and click-through for the searches you want to win; titles Google rewrites itself; a duplicate-description warning.
- **Fix:** write unique titles (≤60 characters) and descriptions (140–160 characters), using your positioning words naturally. These are examples to approve or edit, not final copy:

| Page | Proposed title | Proposed description (outline) |
|---|---|---|
| `/` | James Moses — Framer Website Designer for B2B SaaS & VC | Independent website designer and Framer Partner. Brand identity, creative direction, website revamps and Framer migrations for B2B SaaS and venture firms. |
| `/works` | Work: B2B SaaS, VC & Brand Websites — James Moses | Selected Framer websites and brand identities for SaaS, AI, healthcare and venture capital teams, with services, industry and year for each project. |
| `/contact` | Hire a Framer Website Designer — James Moses | Book a 15-minute discovery call or send a brief: Framer website design, revamps and migrations, and brand identity. Current availability shown. |
| `/works/<slug>` | `<Client>`: `<what was built>` — James Moses | One sentence on the client, what James did (services) and the result, from the case-study content. |

  - Drop the " - Framer revamp expert" suffix in favour of "— James Moses", so the brand entity builds up across pages.
- **Files:** `src/data/site.ts` (`title`, `description`, `titleSuffix`), `src/pages/works/index.astro`, `src/pages/contact.astro`, `src/content/works/*.md` (add `seoTitle`/`seoDescription` fields, with schema in `src/content.config.ts`), `src/pages/works/[slug].astro`.

#### H4: Case studies are thin and don't answer the questions buyers and AI engines ask
- **Evidence:**
  - Case-study pages hold 250–420 words, of which about 150 are the shared footer and status bar.
  - There is no stated problem, role, scope, timeline, outcome, metric, tech stack or client quote.
  - "Infos" is the client description, and "Approach" is generic process copy.
- **Impact:**
  - These are the pages that prove "B2B SaaS / VC website designer". Thin pages rank poorly and give answer engines nothing to cite (for example, "Who designed TA Scan's website?" or "Framer designer for VC firms").
  - Similar boilerplate across 11 pages raises near-duplicate signals.
- **Fix:** keep the current layout and add text blocks inside the existing "Infos"/"Approach" components, not new visual sections:
  1. A one-sentence **answer-first summary**: "James Moses designed and built X's Framer website and brand identity in 2024 to …".
  2. **Challenge**.
  3. **Role and scope**: services, timeline, team.
  4. **Solution**: key decisions.
  5. **Outcome**, with *real* metrics or qualitative results only.
  6. A **client testimonial**, if one exists.

  Aim for at least 400 unique words per case study. Content must come from you; nothing should be invented.
- **Files:** `src/content/works/*.md` (body and new frontmatter fields), `src/content.config.ts`, `src/sections/case-study/CaseIntro.astro` and `Approach.astro` (render the new fields with existing styles).

#### H5: Errors and inconsistencies in case-study data
| Item | Evidence | Fix |
|---|---|---|
| Colbart Holdings | Title "Colbart Holdings", but the description says "CobaltVisions Holdings" and the live link goes to cobaltvisions.com | Confirm the client's real name. Use it in the title, H1 and description; keep the slug. |
| Duplicate tagline | "VC built on Integrity." appears on both PCP Growth and Colbart Holdings | Write a tagline for Colbart. |
| PCP Growth industry | `industry: "AI SaaS"` for a venture firm, which feeds schema `genre` and the "Industry" field | Change to "Venture Capital". |
| PCP Growth slug | URL `/works/dream-os` (legacy Framer slug) | Keep it (it holds whatever equity it has). Optionally add `/works/pcp-growth` → 301 → `/works/dream-os`, or the reverse with a 301 from `dream-os`. **Never** drop the old URL without a 301. |
| Capi-tal Wears | Title "… - Shopify store", but tagline and description say "Framer e-commerce store" | Confirm the platform and make all three agree. |
| "Verify on Contra" | Every case study links to the same generic Contra work list | Link to each project's Contra page, or relabel the link "View on Contra". |
| Next-project cards | Each card is hard-coded with the tags "Creative Direction / Web design / Framer" | Use the project's own `services`. |
| Brand casing | "Bloomrecep" vs "BloomRecep" | Use the client's own casing. |
| Outbound links | `http://bloomrecep.framer.website/`, `http://pcpgrowth.com/`, `http://ta-scan.io/` | Use `https://` and check each still resolves. |

- **Files:** `src/content/works/*.md`, `src/sections/case-study/NextProject.astro` line 12, `src/sections/case-study/CaseIntro.astro`.

#### H6: The entity and structured-data graph is incomplete for GEO
- **Fix:** expand the graph you already have. Only state facts you confirm.
  - **`Person`:**
    - Add `image` (a portrait URL), `description` (the entity line from H2), and `knowsAbout` (Framer, Website design, B2B SaaS websites, Venture capital websites, Website migration, Brand identity, Creative direction).
    - Add `worksFor`/`founder` → `Organization` Herox Studio, and `homeLocation`/`address` with country only.
    - Add to `sameAs`: your **Framer partner/expert profile URL** and the Herox Studio site.
  - **`ProfilePage`** for `/`, with `mainEntity` → the Person and `dateModified`.
  - **`ProfessionalService`:**
    - Add `@id`, `description`, `image`, `sameAs` and `provider`.
    - Use plain service names: "Website design", "Framer development", "Website revamp and migration", "Brand identity", "Creative direction".
    - Add a `hasOfferCatalog` of `Service` items, each with a `description`.
  - **`CreativeWork`** (case studies): add `image` (cover), `abstract`, `about`/`sourceOrganization` (the client `Organization` with `url`), `datePublished` and `isPartOf` (the works CollectionPage).
  - **Testimonials:** do **not** add `Review`/`AggregateRating` markup to your own site. Google ignores self-serving reviews for rich results, and it can be treated as spam. Keep them as visible content.
- **Files:** `src/layouts/Base.astro` (Person/WebSite), `src/pages/index.astro` (ProfessionalService, ProfilePage), `src/pages/works/[slug].astro` (CreativeWork), `src/data/site.ts` (new fields).

#### H7: Search Console and Bing Webmaster Tools status is unknown
- **Evidence:** there is no verification meta tag, and the DNS has just moved (C3).
- **Fix:**
  1. Confirm a **Domain property** for `realmosesjames.com` in Google Search Console, verified by DNS TXT in Vercel DNS.
  2. Submit `https://<primary host>/sitemap-index.xml`.
  3. Run URL Inspection on `/`, `/works` and one case study.
  4. Import the property into Bing Webmaster Tools (which also feeds ChatGPT search and Copilot) and submit the same sitemap.
  5. Optionally set up IndexNow.
- **Files:** none if you verify through DNS.

### Medium

#### M1: Image `alt` text
- **Evidence:** 23 of 32 home images have empty `alt`, including the portrait of James and the client logos; 2–3 per case study. Some are decorative.
- **Fix:**
  - Give the portrait a descriptive alt: "James Moses, independent website designer". Keep the other flip-book frames `alt=""`.
  - Give each client logo the company name.
  - Describe what each case-study cover and gallery image shows: "TA Scan homepage hero on desktop".
  - Leave purely decorative images empty.
- **Files:** `src/data/site.ts`, `src/content/works/*.md` (gallery `alt` fields), `src/sections/home/Hero.astro`, `src/sections/home/About.astro` (client logos), `src/components/Media.astro`.

#### M2: `robots.txt` blocks a page that relies on `noindex`
- **Evidence:** `/resources` (the internal asset inventory) is public, carries `noindex`, and is `Disallow`ed. Crawlers that obey the Disallow never see the `noindex`, so if anyone links to it the URL can still be indexed without content.
- **Fix:** exclude `/resources` from production builds (as `/design-system` already is), or remove the `Disallow` and keep `noindex`. Point the `Sitemap:` line at the primary host (C1).
- **Files:** `src/pages/resources.astro` (move to `src/dev/` and inject only in dev, like the design-system page), `astro.config.mjs`, `public/robots.txt`.

#### M3: No landing pages for the target services or verticals
- **Evidence:** "B2B SaaS website designer", "VC website designer" and "Framer migration specialist" have no page to rank. Service filters are query strings, which aren't indexable.
- **Fix (needs approval, since it adds pages):** add 3–4 service pages built from **existing components**, so no redesign is involved:
  - `/services/b2b-saas-website-design`
  - `/services/venture-capital-website-design`
  - `/services/framer-website-revamp-migration`
  - `/services/brand-identity-creative-direction`

  Each page gets a 300–600-word answer-first introduction, the relevant case studies (filtered by `services`/`industry`), the process, an FAQ and the CTA.
- **Files:** a new `src/pages/services/[slug].astro`, a `services` content collection, and navigation/footer links.

#### M4: No question-and-answer content for answer engines (AEO)
- **Fix:** add a short FAQ, about 5–8 questions, to the home page (or the service pages) and `/contact`. Examples:
  - What does a Framer website project cost or include?
  - How long does a revamp take?
  - Can you migrate from Webflow/WordPress to Framer?
  - Do you work with VC firms and SaaS start-ups?
  - Are you a verified Framer Partner?

  Answers should be 40–60 words, factual and in visible HTML. Add `FAQPage` JSON-LD only for content that is visible on the page; Google shows FAQ rich results only for authoritative sites, but the markup still helps parsers.
- **Files:** new `src/components/Faq.astro` (using existing type styles), `src/data/site.ts`.

#### M5: The home H1 doesn't state what you do
- **Evidence:** H1 is "James Moses, nocode / digital designer". "nocode" is dated, and the H1 has none of the positioning terms.
- **Fix:** keep the visual headline. Change the H1 text to the positioning, for example "James Moses — Framer website designer for B2B SaaS & venture capital", and keep the current visible styling. That is a copy change only.
- **Files:** `src/sections/home/Hero.astro`, `src/data/site.ts`.

#### M6: The Framer staging site is still published
- **Evidence:** `effective-decisions-986567.framer.app` serves a full copy of the site. Its canonicals point to `realmosesjames.com`, which limits the duplication.
- **Fix:** after the cutover is stable and **only with your approval**, unpublish it or set it to noindex in Framer. Until then, the canonicals protect you. **Not changed. This needs your approval.**

#### M7: Social sharing tags
- **Fix:**
  - Add `twitter:site` and `twitter:creator` (`@realmosesjames`) and `og:locale` (`en_GB` or `en_US`).
  - For the home page, consider a share image with the positioning line. The current one is generic.
  - Use `og:type=article` on case studies.
- **Files:** `src/layouts/Base.astro`.

#### M8: Internal linking
- **Fix:**
  - Link every case study from at least two places: `/works`, a related service page (M3) and "related projects" chosen by matching industry or services.
  - Use descriptive link text ("TA Scan clinical-trial intelligence website") instead of the title alone.
  - Link the "Verified Framer Partner" claim to the Framer directory profile.
- **Files:** `src/sections/case-study/NextProject.astro`, `src/pages/works/[slug].astro`, `src/sections/home/About.astro`.

#### M9: Claims have no sources
- **Fix:**
  - Where a figure is kept (H2), link it to a source: a Contra profile, the client's site, a press article or an award page.
  - Name the awards if "30+ global web awards" is kept.
  - Answer engines strongly favour claims they can corroborate.
- **Files:** `src/data/site.ts`.

### Low

| ID | Issue | Fix | Files |
|---|---|---|---|
| L1 | No `/llms.txt` | Add a plain-text summary: the entity line, services, case studies with URLs, and contact. It's cheap, and AI crawlers increasingly read it. | `public/llms.txt` |
| L2 | Only HSTS is set as a security header | Add `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `X-Frame-Options: SAMEORIGIN` (or CSP `frame-ancestors`). Consider HSTS `includeSubDomains`. | `vercel.json` (new) |
| L3 | `/favicon.ico` returns 404 | Add `public/favicon.ico`. Some crawlers and browsers request it directly. | `public/` |
| L4 | `/index.html` returns 200 (duplicate of `/`) | Covered by the canonical. Optionally 308 it to `/`. | `vercel.json` |
| L5 | Footer heading reads "buildsomething" to screen readers and in snippets | Put a space before the `<br>` | `src/components/Footer.astro` |
| L6 | Desktop accessibility 96: the "(Scroll for more)" hint fails colour contrast | Raise the hint's contrast slightly, or mark it `aria-hidden` (it's decorative), with no visible change | `src/components/StatusBar.astro` |
| L7 | Outbound `http://` links (see H5) | Switch to `https://` | `src/content/works/*.md` |
| L8 | Instagram link carries `igsh`/`utm_source=qr` parameters | Use the clean profile URL (schema `sameAs` already does) | `src/data/site.ts` |
| L9 | No field Core Web Vitals | Enable Vercel Speed Insights, or watch CrUX/Search Console once there's traffic | `src/layouts/Base.astro` |
| L10 | Contact address is a Gmail inbox | Consider `hello@realmosesjames.com` for trust and entity consistency. Needs MX records (C3). | `src/data/site.ts` |

---

## 4. Priority and expected impact

| ID | Priority | Effort | Expected impact |
|---|---|---|---|
| C1 | Critical | 5 min (Vercel setting) | Consolidates indexing on one host; removes redirect warnings for all 14 URLs |
| C2 | Critical | Minutes | Stops HTTPS warnings on the apex and old links |
| C3 | Critical | 15–30 min | Keeps Search Console verification and email working |
| C4 | Critical | 1 line | Credibility and conversion on every page |
| H1 | High | 1 line | Search Console can fetch the sitemap; migrated URLs recrawled sooner |
| H2 | High | Content decisions + about 10 lines | Consistent entity for Google and LLMs; trust |
| H3 | High | About 2 h (copy + fields) | Relevance and CTR for positioning queries |
| H4 | High | Content work, about 1 h per case study | Rankings and citations for vertical queries |
| H5 | High | About 1 h | Removes contradictions that hurt trust and schema accuracy |
| H6 | High | About 2 h | Entity understanding for Knowledge Graph and generative engines |
| H7 | High | 30 min | Monitoring; recrawl after the migration; Bing/ChatGPT discovery |
| M1–M9 | Medium | 1–2 days in total (M3 is the largest) | Image search, topical authority, answer-engine visibility |
| L1–L10 | Low | Under half a day | Hygiene, best practices, accessibility |

---

## 5. Files requiring changes (once approved)

| File | Issues |
|---|---|
| Vercel → Domains / DNS (no code) | C1, C2, C3, H7 |
| `src/data/site.ts` | C4, H2, H3, M1, M4, M5, M9, L8, L10 |
| `astro.config.mjs` | H1 (redirect, sitemap `lastmod`), M2, C1 (alternative route) |
| `public/robots.txt` | M2, C1 (alternative route) |
| `vercel.json` (new) | H1 (alternative), L2, L4 |
| `src/layouts/Base.astro` | H6, M7, L9 |
| `src/pages/index.astro` | H6 (ProfilePage, ProfessionalService) |
| `src/pages/works/index.astro`, `src/pages/contact.astro` | H3 |
| `src/pages/works/[slug].astro` | H3, H6, M8 |
| `src/content.config.ts`, `src/content/works/*.md` | H3, H4, H5, M1, L7 |
| `src/sections/case-study/NextProject.astro`, `CaseIntro.astro`, `Approach.astro` | H4, H5, M8 |
| `src/sections/home/Hero.astro`, `About.astro`, `Testimonials.astro` | H2, M1, M5, M8 |
| `src/components/Footer.astro`, `StatusBar.astro`, `Media.astro` | L5, L6, M1 |
| `src/pages/resources.astro` | M2 |
| New: `src/pages/services/[slug].astro`, `src/components/Faq.astro`, `public/llms.txt`, `public/favicon.ico` | M3, M4, L1, L3 |

---

## 6. Implementation roadmap

| Phase | When | Work | Needs from you |
|---|---|---|---|
| **0: Infrastructure (no code)** | Today | C2 check, then C1 domain primary/redirect, C3 DNS record audit, H7 Search Console and Bing setup | Vercel and DNS access; decide on apex vs www |
| **1: Technical fixes (code)** | Day 1 | H1 sitemap redirect + `lastmod`, M2 robots/resources, M7 social tags, L1–L8 hygiene, C4 availability (with your new date) | Approval of this audit; availability text |
| **2: Facts and entity** | Days 2–3 | H2 reconcile claims, H5 case-study data fixes, H6 schema graph, M9 sources, M5 H1 copy | The true numbers, partner wording, Framer profile URL, client names, portrait |
| **3: Content for search and answers** | Week 2 | H3 titles and descriptions, H4 case-study expansion, M1 alt text, M4 FAQ | Approval of the copy; case-study facts and results |
| **4: Topical authority** | Weeks 3–4 | M3 service pages, M8 internal linking | Approval to add pages; service descriptions |
| **5: Monitor** | Ongoing | Search Console coverage and queries, Bing, Speed Insights, quarterly checks of claims and availability; align LinkedIn, Contra, X and Framer profiles with the entity line | n/a |

Phase 1 changes don't alter the design. Phases 2–4 change copy and add content using existing components only.

---

## 7. Verification methods

| Check | How | Pass condition |
|---|---|---|
| Host consistency (C1) | `curl -sI https://realmosesjames.com/` and `curl -sI https://www.realmosesjames.com/`; read `rel=canonical` and the sitemap `<loc>` values | Secondary host → one 308 to the primary; canonical, `og:url`, schema and sitemap all use the primary host |
| Certificates (C2) | Browser on both hosts; `openssl s_client -connect realmosesjames.com:443 -servername realmosesjames.com` | A valid certificate naming each host |
| DNS (C3) | Vercel DNS records compared with the old zone; `dig TXT realmosesjames.com`, `dig MX realmosesjames.com` | Verification, SPF/DKIM/DMARC and MX records present |
| Sitemap (H1) | `curl -sI /sitemap.xml` → 308/301 to `/sitemap-index.xml`; Search Console sitemap report | "Success", 14+ URLs discovered |
| Indexing | Search Console URL Inspection on 3 representative URLs; Page indexing report after 1–2 weeks | "URL is on Google", user-declared canonical = Google-selected canonical |
| Structured data (H6) | Google Rich Results Test and validator.schema.org on `/`, `/works` and one case study | No errors; Person, ProfilePage, ProfessionalService, CreativeWork and BreadcrumbList detected |
| Metadata (H3) | Re-run the audit's extraction script (titles, description length, duplicates) | All unique; titles ≤60 chars; descriptions 140–160 |
| Claims (H2, C4) | Search the built HTML for years, statistics, partner wording and availability | One value per claim, site-wide; availability in the future |
| Alt text (M1) | Lighthouse "Image elements have `[alt]`" plus a manual review of content images | Every content image described |
| AI crawlers | `curl -A "GPTBot"` (and the other bots) → 200; `/llms.txt` → 200 | Accessible; content in the HTML |
| Performance and accessibility | Lighthouse mobile and desktop on 4 pages; Speed Insights field data | ≥95 in all categories; field LCP < 2.5 s, INP < 200 ms, CLS < 0.1 |
| Broken links | Crawl internal links (no 4xx); manually open the external links listed in H5/L7/L8 | No 4xx/5xx |
| Entity / GEO | Every month, ask ChatGPT, Perplexity, Gemini and Copilot: "Who is James Moses, Framer designer?", "Framer website designer for VC firms", "Who designed TA Scan's website?" | Answers cite realmosesjames.com and repeat the canonical entity line |

---

### Appendix: notes for the migration record
- **Pre-cutover changes:**
  - The Vercel project `jamespp` was linked from this repository on 14 Dec 2026.
  - `main` deploys to production; the domain is attached to that project.
  - A Node 22.x pin and `.gitignore` update were pushed to `main` before this audit. They change no content.
- **Unchanged pending approval:** no DNS records were changed, the Framer site was not taken offline, and no code was changed for this audit.
