# Keyword-to-page map

One primary keyword per URL, so pages don't compete with each other (keyword cannibalisation). Before you write a new page or article, check this table:
- If its primary keyword is already owned by another page, either strengthen that page or choose a different keyword.
- Secondary keywords may appear on several pages, but only one page should target each of them in its title and H1.

Each page's titles and descriptions are set in one place: `src/data/seo.ts` (fixed pages), `src/content/works/*.md` (case studies) or `src/content/services/*.md` (services). These keywords come from your stated positioning and the existing copy. No search-volume data was available here, so check volumes in Search Console after launch (see SEO-QA.md).

## Live pages

| URL | Search intent | Primary keyword | Secondary keywords | Owner of the term |
|---|---|---|---|---|
| `/` | Navigational and commercial: "who is James Moses", "hire a Framer designer" | **James Moses Framer designer** | Framer website designer, independent website designer, Framer partner, B2B SaaS and VC website designer | The person (entity) and the full service range |
| `/works` | Commercial investigation: "Framer website examples", "SaaS/VC website portfolio" | **Framer website portfolio** | SaaS website examples, VC website examples, healthtech website design | The body of work |
| `/contact` | Transactional: "hire / contact James Moses" | **hire a Framer website designer** | Framer designer contact, book a discovery call | Conversion |
| `/works/precision-labs` | Informational and commercial: the project, or "prescription skincare website" | **Precision Labs website** | skincare platform website design, AI SaaS website case study | This project |
| `/works/ta-scan-powered-by-anju` | Same pattern | **TA Scan website** | clinical trial intelligence website, B2B healthtech website, Anju Software | This project |
| `/works/archway-capital` | Same pattern | **Archway Capital website** | real estate venture capital website, VC brand identity | This project |
| `/works/bloomrecep---clinical-ops` | Same pattern | **BloomRecep website** | clinical operations AI brand, healthtech brand identity | This project |
| `/works/dream-os` | Same pattern | **Premier Capital Partners website** | venture firm website, VC website design example | This project |
| `/works/claio.ai` | Same pattern | **Claio.ai website** | AI scribe website, AI SaaS website design | This project |
| `/works/crestline-insure` | Same pattern | **Crestline Insure website** | insurance broker website design | This project |
| `/works/claio-pets` | Same pattern | **Claio Pets website** | veterinary AI scribe website | This project |
| `/works/cobaltvisions-holdings` | Same pattern | **CobaltVisions Holdings website** | holding company website, VC website design | This project |
| `/works/nevena-framer-portfolio` | Same pattern | **Framer portfolio website for a design leader** | design manager portfolio, Framer CMS portfolio | This project |
| `/works/capi-tal-wears` | Same pattern | **Capi-tal Wears store** | Framer e-commerce store (platform under review) | This project |

Case studies target the client's name plus their category. They should not target the generic service terms; those belong to the service pages below. In each case study, link to the relevant service page instead.

## Planned service pages (drafts, not published)

| URL | Search intent | Primary keyword | Secondary keywords | Must not target |
|---|---|---|---|---|
| `/services/framer-development` | Commercial | **Framer developer** | Framer website development, Framer CMS, Framer expert, Framer partner | "website migration", "website revamp" |
| `/services/b2b-saas-website-design` | Commercial | **B2B SaaS website designer** | SaaS website design, AI SaaS website, SaaS landing page design | "VC", "brand identity" |
| `/services/venture-capital-website-design` | Commercial | **venture capital website designer** | VC website design, VC firm website, emerging fund website | "SaaS" |
| `/services/website-revamp` | Commercial | **website revamp** | website redesign, Framer template customisation, Framer revamp expert | "migrate", "WordPress to Framer" |
| `/services/website-migration` | Commercial | **migrate to Framer** | WordPress to Framer, HTML to Framer, website migration | "redesign", "revamp" |
| `/services/brand-identity` | Commercial | **brand identity designer** | creative direction, brand guidelines, SaaS brand identity, design system | "website design" |

**Highest cannibalisation risk:** revamp and migration overlap, because the home page's "Template Revamp & Migration" service covers both.
- **Revamp page:** redesigning a site you already have, on any platform.
- **Migration page:** moving platforms (WordPress or HTML to Framer), with URLs, content and SEO carried over.
- **Links:** each page links to the other with "If you…" wording. Neither repeats the other's primary keyword in its title or H1.

Until service pages are published, the home page owns all the service terms. Once a service page goes live:
- The home page's matching service block should link to it.
- The home page title should stay on the person, not on any single service.

## Journal

Articles should target **long-tail informational questions** that no service page owns. For example:
- "how long does a Framer website take"
- "Framer vs Webflow for SaaS"
- "how to move a WordPress site to Framer without losing SEO"

Each article links to the one service page it supports, set in the `services` frontmatter field. Never write an article whose primary keyword is a service page's primary keyword.
