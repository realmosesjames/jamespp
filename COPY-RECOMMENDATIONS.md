# Page-level SEO plan and recommended copy changes (for approval)

**Status: proposals only.** No visible copy on the live site has been changed. The metadata, structured data and alt text described in [SEO-IMPLEMENTATION.md](SEO-IMPLEMENTATION.md) are not visible copy and are already implemented.

To approve, reply with the change numbers (for example "approve C1, C3, C5–C8"). Edit any proposed wording you like. Items marked **needs facts** can't be written until you supply the information.

Keyword ownership per page is in [KEYWORD-MAP.md](KEYWORD-MAP.md).

---

## 1. Page plan (what each page is for)

| Page | Intent | Title (live after deploy) | Description | H1 today | Canonical | Share image | Structured data | Internal links in / out |
|---|---|---|---|---|---|---|---|---|
| `/` | Who James is, what he does, hire | James Moses — Framer Website Designer for B2B SaaS & VC | Independent digital designer and Framer partner for B2B SaaS and venture teams: Framer websites, brand identity, and website revamps and migrations. | "James Moses, nocode / digital designer" | `https://www.realmosesjames.com/` | `og/home-share.jpg` | ProfilePage → Person; WebSite; Organization (Herox Studio); 5 × Service | In: every page (logo, menu). Out: 6 case studies, /works, /contact, Contra, cal.com |
| `/works` | Browse the work | Selected Work: SaaS, VC & Healthtech Websites — James Moses | Case studies by James Moses: Framer websites and brand identities for AI SaaS, healthtech, venture capital, insurance and other teams, 2023–2025. | "Selected Works" | `…/works` | `og/works-share.jpg` | CollectionPage → ItemList of 11 CreativeWork; BreadcrumbList | In: nav, home button. Out: all 11 case studies |
| `/contact` | Start a project | Contact James Moses — Start a Framer Website Project | Tell James Moses about your Framer website, brand identity or revamp project, or book a 15-minute discovery call. Available January 2027. | "Got an idea we can explore?" | `…/contact` | `og/contact-share.jpg` | ContactPage → Person (with ContactPoint); BreadcrumbList | In: menu. Out: form, cal.com |
| `/works/<slug>` (11) | The project, and proof of the service | `<Client>: <Industry> Website Case Study — James Moses` (shorter forms when over 60 characters) | The project's own text, cut at a sentence; composed from the tagline, services, industry and year when the text is too short; 4 have a hand-written override from their own text | "(→) `<title>`" | `…/works/<slug>` | The project's hero/cover image | WebPage → CreativeWork (creator → Person, client Organization, live site); BreadcrumbList | In: /works, 6 from home, one "Next project". Out: live site, Contra, next project |
| 404 | Recovery | Page not found — James Moses | This page does not exist. Return to the home page or browse selected work. | "Page not found" | n/a (noindex, HTTP 404) | default | Person/WebSite only | Out: home |

**Heading structure.** Every page has one H1, H2s for sections and H3s for items, and no levels are skipped. Two issues remain:
- The home H1 doesn't state the service (C2).
- Case-study H1s start with a decorative "(→)" that is read aloud (C9).

---

## 2. Recommended visible copy changes

### Site-wide

| # | Where | Current | Proposed | Why |
|---|---|---|---|---|
| C1 | Hero eyebrow; About line; home title | "GMT Framer Partner/Expert"; "Verified Framer Partner & Website Revamp Expert"; "Premium Framer Partner" | ✅ **Done (15 Dec):** "Framer Partner" everywhere: the hero eyebrow, "(→) Framer Partner & Website Revamp Expert", and the metadata. The profile link is in `sameAs` | One wording of one credential |
| C2 | Home H1 (visible text unchanged; the screen-reader/HTML text changes) | "James Moses, nocode / digital designer" | "James Moses, Framer website designer for B2B SaaS and venture teams". The big visual headline stays exactly as it is | The H1 is the strongest on-page signal. "nocode" is dated and states no service or audience |
| C3 | About paragraph 2 vs stats | "8+ years" (paragraph) vs "5+ Years of experience" (stat) | ✅ **Done (15 Dec):** confirmed 8+. The stat now reads "8+ Years of experience" | Direct contradiction on the same screen |
| C4 | Stat "98% conversion after UX audit & optimization." | — | ✅ **Confirmed by James (15 Dec): keep as is.** Visible text unchanged. It stays out of structured data and llms.txt, because it has no client, metric or source a third party can check. Adding those would let it be used there | Reads as a 98% conversion *rate*, which is not credible without context. Unsupported performance claim |
| C5 | Stat "35 Projects completed" | — | "35+ projects since `<year>`" (**needs the year**) | Makes it checkable, and explains why only 11 are shown |
| C6 | Testimonials link "Over 4.8 Reviews on Contra" | — | ✅ **Done (15 Dec):** "Rated 4.9 on Contra" (rating confirmed by James) | Mixes a rating with a count |
| C7 | Footer note (every page) | "30+ global web awards · $1M+ in pre-seed funding · $800K+ in new project work and leads" | ✅ **Removed (15 Dec)** at James's request | Unsourced claims on every page |
| C8 | Footer heading "Ready to build something exceptional?" | — | No change | Fine. The missing space in the text layer was fixed in Phase 1 |

### Case studies

| # | Where | Current | Proposed | Evidence |
|---|---|---|---|---|
| C9 | Case-study H1 | "(→) TA Scan - Powered by Anju" | ✅ **Done (invisible change):** the arrow is now `aria-hidden`, so screen readers hear only the project name. It looks the same | Screen readers read "(→)" |
| C10 | `/works/cobaltvisions-holdings`: title, H1, card | "Colbart Holdings" | ✅ **Done (15 Dec), confirmed by James:** "CobaltVisions Holdings". New URL `/works/cobaltvisions-holdings`; the old `/works/colbart-holdings` 308-redirects to it | Every gallery image, the description and the live link say CobaltVisions |
| C11 | Colbart tagline | "VC built on Integrity." (same as PCP Growth) | Use the client's own line: "Built on Integrity. Driven by Vision." (from their homepage in the gallery) | Duplicate tagline |
| C12 | `/works/dream-os`: industry field | "AI SaaS" | "Venture Capital" | The case study itself says "a venture firm". Feeds the Industry label and schema |
| C13 | PCP Growth name | "PCP Growth" | ✅ **Done (15 Dec), confirmed by James:** "Premier Capital Partners", called "Premier Capital Partners (PCP)" in the text. The URL `/works/dream-os` is unchanged. The live link is still pcpgrowth.com | Client name consistency |
| C14 | `/works/nevena-framer-portfolio` | "Navena" | ✅ **Done (15 Dec), confirmed by James:** "Nevena Framer Portfolio". New URL `/works/nevena-framer-portfolio`; the old `/works/navena-framer-portfolio` 308-redirects to it | The portfolio's own hero reads "NEVENA" |
| C15 | Capi-tal Wears title | "Capi-tal Wears - Shopify store" | ✅ **Done (15 Dec), confirmed by James:** it is a Framer store. Title now "Capi-tal Wears - Framer store" | Title said Shopify; tagline and description say Framer e-commerce |
| C16 | "Bloomrecep" | "Bloomrecep - Clinical ops" | "BloomRecep" (title and card) | The client's own casing in its description and logo |
| C17 | "Next Project" card tags | Always "Creative Direction / Web design / Framer" | Each project's own services | Hard-coded tags are wrong for some projects |
| C18 | "Verify on Contra" link | Same generic Contra list on every case study | Link to each project's own Contra page (**needs the URLs**), or relabel "View on Contra" | The current link doesn't verify the specific project |
| C19 | Case-study body (all 11) | 1–3 sentences | Fill the new content-model fields (section 3). They render automatically in the existing layout | Thin pages. Buyers and answer engines need the challenge, role and outcome |

### Discoverability (adds content or links; uses existing components)

| # | Where | Proposed | Why |
|---|---|---|---|
| C20 | Home, "What can JM/MO do for you" | Once a service page is published, link its service title to that page | Internal links to service pages (KEYWORD-MAP.md) |
| C21 | Nav "Journal" | Keep it pointing to LinkedIn until there's a published article; then point it at `/journal` | Don't link to an empty journal |
| C22 | Case studies | A "Related projects" block (same industry) under "Next project". It's built in, and appears when `related:` is set in a case study | 5 case studies are linked only from /works and one "Next project" card |

---

## 3. Case-study content model: what each project still needs

The fields exist in `src/content.config.ts` and render only when filled (`src/sections/case-study/CaseDetails.astro`). Nothing has been made up.
- ✓ = already on the site.
- **—** = missing; please supply.
- ⚠ = needs confirming.

| Project | Summary | Client | Industry | Year | Challenge | Role | Scope | Approach | Tech | Verified outcomes | Testimonial | Live URL | Services | Related |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Precision Labs | — | ✓ Precision | ⚠ "AI SaaS" (a skincare platform) | ✓ 2023 | — | — | — | — | — | — | — | ✓ | ✓ | — |
| TA Scan | — | ✓ TA Scan (Anju Software) | ✓ | ✓ 2025 | ✓ (in body) | — | ✓ partial ("Scope & structure") | — | — | — | — | ✓ | ✓ | — |
| Archway Capital | — | ✓ | ✓ | ✓ 2024 | — | — | — | — | — | — | — | ⚠ a framer.website preview, not the client's domain | ✓ | — |
| BloomRecep | — | ✓ | ✓ | ✓ 2023 | — | — | ✓ partial ("Impact" list) | — | — | ⚠ the "Impact" list has no metrics or sources | — | ⚠ framer.website preview | ✓ | — |
| PCP Growth | — | ⚠ C13 | ⚠ C12 | ✓ 2024 | — | — | — | ✓ partial | Framer ✓ | — | — | ✓ | ✓ | — |
| Claio.ai | — | ✓ | ✓ | ✓ 2025 | ✓ partial | — | — | ✓ partial | Framer ✓ | — (a client message screenshot exists; is it quotable, with permission?) | — | ✓ | ✓ | — |
| Crestline Insure | — | ✓ | ✓ | ✓ 2024 | — | — | — | — | — | — | — | — none | ✓ | — |
| Claio Pets | — | ✓ | ✓ | ✓ 2024 | — | — | — | — | — | — | — | — none | ✓ | — |
| CobaltVisions | — | ✓ | ✓ | ✓ 2024 | — | — | — | ✓ partial | — | — | — | ✓ | ✓ | — |
| Nevena portfolio | — | ✓ | ✓ | ✓ 2025 | — | — | — | ✓ partial | Framer CMS ✓ | — | ⚠ Nevena Meier's testimonial is on the home page; link it here if it's this project | — | ✓ | — |
| Capi-tal Wears | — | ✓ | ✓ | ✓ 2024 | — | — | — | — | Framer ✓ | — | — | ⚠ preview URL | ✓ | — |

Testimonials on the home page that can be attached to case studies once you confirm the project:
- Holden Killeen (Titan Network)
- Nelson Malath (Solus Finance)
- Moojan Asghari (Thousand Eyes On Me)
- Freddie OA Brown (Memberra)
- Michelle Hang Bui

None of these clients has a case study yet.

**Format for a filled case study** (frontmatter in `src/content/works/<slug>.md`):

```yaml
summary: "James Moses designed and built TA Scan’s standalone Framer website in 2025, separating it from Anju Software’s multi-division site."
client: { name: "TA Scan (Anju Software)", url: "https://ta-scan.io/" }
role: "Creative direction, web design and Framer development"
scope: ["Information architecture", "Website design", "Framer build and CMS"]
challenge: "…"
approach: "…"
technology: ["Framer", "Figma"]
outcomes:
  - { text: "…", source: "Client analytics, Q2 2025" }
testimonial: { quote: "…", name: "…", role: "…", source: "https://contra.com/…" }
related: ["bloomrecep---clinical-ops", "claio.ai"]
```

An outcome without a `source` fails the build, so unsupported results can't be published by accident.


## Decisions recorded (15 December 2026)

| Item | Decision | Status |
|---|---|---|
| Years of experience | 8+ | ✅ Stat corrected |
| 98% conversion stat | Keep | ✅ Visible text unchanged; still left out of schema and llms.txt (no checkable source) |
| Framer profile | https://www.framer.com/@realmosesjames/ | ✅ In `sameAs` and llms.txt |
| CobaltVisions / Nevena / Capi-tal Wears (Framer store) | Confirmed | ✅ C10, C14, C15 done, with 308 redirects from the old URLs |
| Low-contrast dim text (L6) | Approved | ✅ The "(Scroll for more)" hint in the top status bar is now `#7a7878` (4.5:1 on the dark background; was 2.76:1). Tag fills keep `#595757` |
| AI training crawlers | Allow | ✅ No change (`ALLOW_AI_TRAINING = true`) |
| Framer staging site | Unpublish | ⏳ Done by James in Framer; no tool here can unpublish a Framer site |
| PCP Growth vs Premier Capital Partners | Premier Capital Partners | ✅ C13 done |
| Your role on case studies | "Multi-disciplinary designer" | ✅ Shown as "My role" in a new "Project" block on all 11 case studies, using the existing section layout |
| TA Scan live site | https://www.ta-scan.io/ | ✅ Link updated |
| Awards and funding line | Remove | ✅ C7 removed |
| Contra rating | 4.9 | ✅ C6: "Rated 4.9 on Contra" |
| Framer wording | "Framer Partner" | ✅ C1 done |
| Human-readable sitemap | Requested | ✅ New page `/sitemap` in the site's layout (noindex, follow). The XML sitemap for search engines is unchanged |
| C2, C5, C11, C12, C16–C22 | — | Open |
| Case-study content (challenge, outcomes with sources) | Needs James's input | Open (role done) |
