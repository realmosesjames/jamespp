# Framer → Astro migration audit and plan

**Source:** https://effective-decisions-986567.framer.app/ (published Framer site, generator `Framer 452be37`, last published 3 Nov 2026). Its canonical domain is `realmosesjames.com`.
**Audit date:** 10 Dec 2026
**Method:** Headless Chromium (Playwright) against the live site. I collected rendered DOM, computed styles, network requests, `@font-face` and `@media` rules, CSS tokens, and interaction probes: scroll, hover, clicks, tab visibility, and timed sampling of animations. I also downloaded the server-rendered HTML of every page.
**Status:** ✅ **Plan approved and built.** Your decisions are in §15 (Phase 0). The content fixes and the new copy for you to review are in §16, and the verification results are in §17.

> **Existing prototype.** An earlier request in this session produced a first-pass Astro build in this folder (`framer-astro/`). The audit below was written against that build (see the gap analysis in §14). After you approved the plan, the build was corrected to match it.

---

## 1. Sitemap and routes

There are 14 public routes. All are listed in `/sitemap.xml`, and every one returns HTTP 200.

```
/                                   Home
├── /works                          Works index (filterable, ?service=…)
│   ├── /works/precision-labs
│   ├── /works/ta-scan-powered-by-anju
│   ├── /works/archway-capital
│   ├── /works/bloomrecep---clinical-ops
│   ├── /works/dream-os             ← titled “Premier Capital Partners” (slug and title don't match)
│   ├── /works/claio.ai             ← slug contains a dot
│   ├── /works/crestline-insure
│   ├── /works/claio-pets
│   ├── /works/cobaltvisions-holdings
│   ├── /works/nevena-framer-portfolio
│   └── /works/capi-tal-wears
├── /contact                        Contact form
└── (404)                           Custom “Page not found” page
```

- **Filter URLs.** `/works?service=brand-identity` and the other filters are query strings on `/works`, not separate pages. The values are `web-design`, `development` (Framer Development), `brand-identity` and `creative-direction`. The new build also accepts `framer-development` and rewrites it to `development`.
- **`/robots.txt`:** `User-agent: * / Allow: / / Sitemap: https://realmosesjames.com/sitemap.xml`
- **404:** a custom page reading “Page not found” with a “Return Home ↗” link. It also shows the global header, the contact block and the footer.
- **Not in the sitemap but linked:** the Quick Menu links to `https://schoolofframer.com` (“Open Framer class”) and `https://Herox.studio`. Both are external.

## 2. Navigation and internal links

| Location | Items | Targets |
| --- | --- | --- |
| **Navbar → col 1** | JM/MO logo, “PARTNER - HEROX STUDIO™” chip, “A Framer Revamp Company” | `/`, `contra.com/heroxstudio/work?r=realmosesjames` |
| **Navbar → col 2** | “HOMPAGE” chip *(typo on the live site)*, “Time Zone”, “Global/Lagos GMT+1”, live clock `HH:MM:SS` | `/` |
| **Navbar → col 3 “NAVIGATION”** | Approach, Project, Journal | `/#approach`, `/#project`, `linkedin.com/in/realmosesjames` |
| **Navbar → col 4 “STAY CONNECTED”** | Get an Estimate, Hire me on contra, Book a Discovery call | `x.com/realmosesjames` *(an “estimate” going to X looks unintended)*, `contra.com/realmosesjames`, `cal.com/realmosesjames` |
| **Quick Menu overlay** | Home, Works, Open Framer class, Herox studio, Contact; “Write me an email” → email chip | `/`, `/works`, `schoolofframer.com`, `Herox.studio`, `/contact`, `mailto:` |
| **Home** | 6 project cards; “Not bad, huh? Let’s show you more →” | `/works/<slug>`, `/works` |
| **Case study** | “Visit Here” (verify on Contra), live-site link, Next Project card | `contra.com/realmosesjames/work?r=realmosesjames`, project site, `/works/<next>` |
| **Footer (all pages)** | Email chip, Instagram, Twitter / X, LinkedIn, “Book a 15 mins discovery call” | `mailto:`, social profiles, `cal.com/realmosesjames` |
| **Status bar (fixed)** | “(Scroll for more)”, “Digital Nomad / Hire me ( Available October 2026)” + green dot | (not a link on desktop) |

The Next Project chain runs: precision-labs → bloomrecep → claio-pets → dream-os → ta-scan → crestline → archway → precision-labs. Separately, claio.ai → colbart → navena → crestline, and capi-tal-wears → claio.ai. It is set by hand in the CMS, not computed.

## 3. Page sections and reusable components

### Global (on every page)
| Component | Framer layer name | Notes |
| --- | --- | --- |
| `Navbar` | `Navbar` | `position: fixed`, z-index 10. It **hides on scroll down** (translateY −170px) and **comes back on scroll up**, a “headroom” pattern. It has four columns on desktop. On tablet the time-zone column is dropped, and on mobile only the logo, Herox chip and Quick Menu show. |
| `QuickMenuButton` | `Closed` / `Cross` / `Line` | A “+ Quick Menu” button. When open, the + becomes a “— Close” line. |
| `MenuOverlay` | `Menu / Menu Overlay` | Fixed, background `#0a0a0a`. On desktop it is a 648px panel from x≈792. On mobile it is full screen. The page behind is **blurred**. Links use Alumni Sans 500, 36px, letter-spacing −1.44px on desktop, and larger on mobile. |
| `CustomCursor` | `Variant 1` (fixed, z 13) | The **system cursor is hidden** (`body {cursor:none}`). In its place is a 25px red `#d90000` dot that follows the pointer. Over project cards it grows into a red circle labelled **“EXPLORE”**. |
| `StatusBar` | `Wrapper` (fixed, bottom 42px) | “(Scroll for more)” at the left in `#595757`, and the availability text plus a green dot at the right. |
| `ContactBlock` | `Contact` | EMAIL and SOCIALS columns of chips. |
| `Footer` | `Footer` | “READY TO BUILD SOMETHING EXCEPTIONAL?”, the cal.com CTA, an awards line, a giant “James Moses®” wordmark (**SVG text**, fitted to width), the Acknowledgement of Country, and the barcode badge. |
| `MetaTagChanger` | code component (plugin `84d4c1`) | Invisible on the page. When the tab is hidden, `document.title` becomes **“👋 Pls Hire James Now!”**, and it switches back when the tab is visible again. |
| `SmoothScroll` | Lenis 1.3.19 | `html.lenis.lenis-autoToggle`, `lerp: 0.1`, `smoothWheel: true`. Its CSS loads from unpkg. |

### Home (`/`)
1. **Hero** (`Section - Hero`) has these parts:
   - A **photo flip-book**: 203×233px, top-right, cycling through **6 portraits about every 500 ms**.
   - The eyebrow “GMT Framer Partner/Expert”.
   - The headline “(→) NOCODE / DIGITAL DESIGNER”. It is an **SVG text** element fitted to the 1400px content width, rendered at about 111px Alumni Sans 500.
   - A tagline row: “**Creative Taste.** Deep Knowledge…” on the left and “For B2B SaaS and Venture Partners” on the right.
   - The barcode badge and four intro paragraphs (24/36 Cabinet Grotesk).
2. **Projects** (`#project`): the title “CREATIVE BRANDS I'VE HELPED”, a 2-column grid of 6 cards (cover, title, tagline, 3 grey tags), and a full-width cream “Not bad, huh?” button.
3. **Services** (`#approach`, `Services`): a **sticky** title “WHAT CAN JM/MO DO FOR YOU” (`position: sticky; top: 160px`) next to 5 numbered items. Each item has “(→ 0N)”, a title, a divider, a paragraph and tags.
4. **About** (`Work experience`): the title, a portrait, 4 paragraphs, a `Stat Grid` (35 / 5+ / 98% with an icon), and a client-logo marquee.
5. **Testimonials:** a title, an “Over 4.8 Reviews on Contra” chip-link, and 6 cards in 2 columns (heading, avatar, name, meta, divider, quote). The SSR HTML repeats each card three times, which is Framer's breakpoint variants, not a carousel.
6. Then the global `ContactBlock` and `Footer`.

### Works (`/works`)
- **Layout:** the title “Selected Works” (88px), then a **filter tab row** (All works · Web Design · Framer Development · Brand Identity · Creative Direction), then a 2-column grid of all 11 projects.
- **Filters:** they write `?service=<slug>` to the URL. Example: Brand Identity → bloomrecep, claio.ai, navena.
- **Cards:** an image or **autoplaying video** cover, the title (Inter 16), and the year (muted).

### Case study (`/works/[slug]`, one template for 11 CMS items)
- **Hero:** a full-bleed image or video at 1440×960. Its wrapper is scaled 1.05 and **shifts horizontally as you scroll** (about −10px → +14px over 600px).
- **Title and metadata:** “(→) Title” at 88px, then a 5-column metadata row: Scroll down · Services · Industry · Year · ✅ Verify on contra + “Visit Here” chip.
- **Description:** either “(→) Infos” + description (24px) + the live link (32px, underlined, ↗), or just “Checkout Work ↗” when there is no description.
- **Gallery:** a mixed grid of half-width (690px) and full-width (1400px) images and videos with 20px gaps.
- **Then:** “Approach” (title + 2 paragraphs, **the same copy on every project**), the “Next Project” heading and card, and the global blocks.

### Contact (`/contact`)
- **Layout:** the title “Got an idea we can explore?”, with a form in the right-hand column.
- **Fields:** Name, Email and Message, each with only a bottom border, and a text “Submit” button.

## 4. Typography

| Family | Source and licence | Weights used | Role |
| --- | --- | --- | --- |
| **Alumni Sans** | Google Fonts (`fonts.gstatic.com`), SIL OFL | 400, 500, 600 (700 and italics declared but not seen in use) | Display: headlines, section titles, chips, menu, stats. Mostly `text-transform: uppercase`. |
| **Cabinet Grotesk** | Fontshare (served from `framerusercontent.com`), ITF Free Font License | 400, 500, 700 | Body copy, labels, links |
| **Inter** | Framer-hosted, SIL OFL | 400, 500 | Tags, works-grid titles, the Quick Menu label |

**Type scale, as measured** (size / line-height / letter-spacing):

| Token | Desktop ≥1200 | Tablet 810–1199 | Mobile <810 |
| --- | --- | --- | --- |
| Hero headline (SVG, fitted) | ≈111 / 1.0 / 0.1px | fitted to 984px | fitted to about 350px |
| Footer wordmark (SVG, fitted) | 296.6 / 0.8 / −11.9px | 64 / 0.8 / −2.56 | 48 / 0.8 / −1.92 |
| Page title (Selected Works, case titles, contact) | 88 / 1.15 / −3.52 | 64 / 1.15 / −2.56 | 48 / 1.15 / −1.92 |
| CTA title / Next Project | 64 / 1.15 | 56 / 1.15 | 32 / 1.15 |
| Stat value (Alumni 600) | 55 / 0.85 / −1.65 | 55 | 55 |
| Section title (Alumni 500, caps) | 36 / 1.0 / 0.1 | 36 | 36 |
| Menu links (Alumni 500) | 36 / 1.0 / −1.44 | — | larger, about 56 |
| Live link (“Visit website”) | 32 / 1.2 / −0.64 | 24 / 1.2 / −0.48 | 20 / 1.2 / −0.4 |
| CTA button (Alumni 400) | 28 / 1.2 | | |
| Body large (Cabinet 500) | 24 / 1.5 / −0.96 | 24 | 22 / 1.5 / −0.88 |
| Chip (Alumni 500, caps) | 20 / 1.3 | | |
| Body / label (Cabinet 500) | 16 / 1.8 | 16 | 16 |
| Tag (Inter 500) | 16 / 1.0 | | |
| Clock (Cabinet 500) | 15 / 1.0 | | |

## 5. Colour palette and design tokens

These come from the Framer CSS custom properties (`--token-*`) and the computed styles.

| Proposed token | Value | Use |
| --- | --- | --- |
| `--color-bg` | `#0a0a0a` | Page background (a `#121212` variant also exists) |
| `--color-fg` | `#e1ded5` | Primary text, cream button background |
| `--color-heading` | `#e0deda` / `#eae8e4` | Display headings, eyebrow |
| `--color-white` | `#ffffff` | Emphasis text, titles |
| `--color-muted` | `#9b9b9b` | Labels (“Time Zone”, “Services”, year) |
| `--color-dim` | `#595757` | Tag background, “(Scroll for more)” |
| `--color-chip-bg` | `#dadada` | Chip/link highlight background |
| `--color-chip-fg` | `#1a1a1a` | Chip text |
| `--color-line` | `#ffffff14` (white 8%) | Hairline dividers and borders |
| `--color-accent-red` | `#d90000` | Custom cursor and EXPLORE bubble |
| `--color-status-green` | `#00b80c` with a `rgba(0,189,22,.2)` halo | Availability dot |
| `--color-surface-light` | `#f5f5f5` | (only inside the invisible MetaTagChanger) |

**Radii:** 2px on tags (35 uses), 3px, 6px, 8px, 13px on the cursor, and 42px on avatars and pills. Square corners everywhere else.
**Borders:** none are defined as CSS borders. All dividers are 1px filled layers.

## 6. Layout, spacing, grid and breakpoints

- **Breakpoints:** desktop **≥1200px**, tablet **810–1199.98px**, mobile **≤809.98px**. These are Framer's defaults, confirmed from the `@media` rules. The reference frame is 1440px wide.
- **Page gutter:** 20px. Some sections use a 42px left inset: services, about, testimonials, approach. On mobile the gutter is 12–20px.
- **Content width:** fluid, `100% − 40px` (1400px at 1440).
- **Grids:** 2 columns with a 32px gap on home cards and a 10px gap on the works grid. Case galleries use 2 columns with a 20px gap. Services, About and Approach split the page in half, with the text starting at x=730.
- **Vertical rhythm:** sections are about 130–200px apart on desktop, and about half that on mobile.
- **Tablet:** grids stay 2-column, the text columns shrink, and the hero photo keeps its top-right position.
- **Mobile:** everything collapses to one column. The service tags wrap 2-up, the sticky title becomes static, the status-bar left text is hidden, and the navbar shrinks to logo, chip and menu.

## 7. Media assets

All of these are downloaded at original quality and catalogued in [ASSETS.md](./ASSETS.md) and `src/data/assets.json`, with the original CDN URL for every file. *(Updated after the asset re-audit; the files were first stored in `public/resources/`.)*

| Type | Count | Notes |
| --- | --- | --- |
| Raster images | 94 | PNG/JPEG from `framerusercontent.com/images/…`. Many originals are very large (up to 9050×6789), so they were stored at ≤2048px wide. |
| Videos | 3 MP4 | Bloomrecep cover and hero, Navena cover and hero, and a video in the TA Scan gallery (12.8 MB, the largest). All are muted, autoplaying and looping. |
| Inline / data-URI SVG | 7 | 5 client logos, the “verified” check icon and the ↗ arrow, all extracted to `public/assets/logos/` and `public/assets/icons/` |
| Fonts | 20 woff2 | Including unused unicode subsets (Cyrillic, Greek, Vietnamese) |
| Favicon | 1 | `69CLlqfZFMqWFY2qpnrEy4OeHQ.png`, used for both light and dark schemes |

The **hero flip-book uses 6 photos**: `1RK7…`, `AGft3…`, `WvZTi…`, `H6lG3…`, `nysL2…`, `LUjl5…`. The prototype wrongly treated `1RK7…` as a favicon and only used 4 photos.

## 8. Animations, transitions and scroll interactions

| Interaction | Observed behaviour | Confidence |
| --- | --- | --- |
| Smooth scrolling | Lenis, `lerp 0.1` | ✅ measured |
| Navbar headroom | Hides (−170px) on scroll down and comes back on scroll up | ✅ measured |
| Appear-on-load | 10 `data-framer-appear` elements in the hero. Opacity 0→1 and translateY **180px→0** over about 1.2 s, ease-out (sampled every 250 ms) | ✅ measured; ⚠️ exact easing curve and delays are estimates |
| Reveal-on-scroll | Sections fade and slide in as they enter the viewport | ⚠️ seen visually; parameters estimated |
| Hero photo flip-book | 6 images, about 500 ms each, hard cut | ✅ measured |
| Case hero motion | Scale 1.05 plus scroll-linked translateX (about 0.04px per px scrolled) | ✅ measured; ⚠️ mapping range estimated |
| Sticky services title | `sticky; top:160px` | ✅ |
| Custom cursor | Red dot follows the pointer (system cursor hidden). It grows into an “EXPLORE” bubble over project cards and stays visible over the menu. | ✅ seen; ⚠️ follow-lag/spring values estimated |
| Card hover | The cursor bubble appears; no image zoom was seen | ✅ screenshot `states/home--desktop-card-hover.jpg` |
| Chip hover | Background/colour change | ⚠️ captured, but the change is too subtle to quantify |
| Quick Menu | The panel slides/fades in, the page behind blurs, and + turns into a “— Close” line | ✅ seen; ⚠️ timing estimated |
| Client-logo marquee | Continuous horizontal loop | ✅ seen; ⚠️ speed estimated |
| Live clock | Updates every second, Africa/Lagos time | ✅ |
| Tab title swap | Title becomes “👋 Pls Hire James Now!” when the tab is hidden | ✅ measured |
| Status-bar dot | Green dot with a halo | ⚠️ any pulse animation is unconfirmed |

## 9. Forms and third-party integrations

| Item | Detail | Migration impact |
| --- | --- | --- |
| **Contact form** | `POST` to Framer's form handler. Fields: `Name` (text, required), `Email` (email, required), `Message` (textarea, required). Also **at least 8 hidden honeypot inputs** for spam protection (`website`, `company`, `message`, `subject`, `title`, `description`, `feedback`, `notes`, and possibly more). | ❗ Framer's form backend **will not work** outside Framer. A replacement is needed (see decision D1). |
| **Framer Analytics** | `events.framer.com/script?v=2` | Drop it. Optionally replace it (decision D2). |
| **Lenis CSS** | `unpkg.com/lenis@1.3.19/dist/lenis.css` | Install from npm instead. |
| **Framer editor bootstrap** | `framer.com/edit/init.mjs` | Drop it (Framer-only). |
| **Framer runtime** | `framerusercontent.com/sites/…/*.mjs` (React, Motion, framer runtime) | Replace with Astro, a small amount of vanilla JS, and CSS. |
| **CMS data** | `framerusercontent.com/cms/…/*.framercms` (range-requested binary chunks) | Already extracted into `src/data/projects.json`. |
| **Outbound services** | cal.com, contra.com, x.com, linkedin.com, instagram.com, schoolofframer.com, herox.studio | Links only; no embeds or iframes. |

## 10. SEO metadata

| Item | Status on the live site |
| --- | --- |
| `<title>` | Home: “James Moses - Independent Digital Designer \| Premium Framer Partner”. Other pages: “{Page} - Framer revamp expert”. |
| `meta description` | The global description on home, works and contact. **Each case study uses its own description** from the CMS. |
| Canonical | `https://realmosesjames.com/<path>` on every page |
| `og:title`, `og:description`, `og:type=website`, `og:url` | Present (home) |
| Twitter card | `summary_large_image`, plus title and description |
| **`og:image` / `twitter:image`** | ❌ **Missing on every page.** Shared links show no preview image, even though the card type is `summary_large_image`. |
| Structured data (JSON-LD) | ❌ None |
| `robots` | `max-image-preview:large`. robots.txt allows everything. |
| `lang` | `en` |
| Favicon | One PNG for both colour schemes. No `apple-touch-icon` and no manifest. |

## 11. CMS content and dynamic pages

There is one CMS collection, **Works**, with **11 items**. The case-study pages and the works grid are generated from it, and the home page shows the first 6. These fields were extracted from the rendered pages:

`slug, title, tagline, category (home tag), year, industry, services[], description (rich text, optional), liveUrl + liveLabel (label varies: “Visit website”, “Checkout Work”, “Check it out Live”, “See it Live”, “Visit website Link”), contraUrl, cover (image|video), hero (image|video), gallery[] (image|video, half|full), nextProject (reference)`

| # | Route | Title | Year | Industry | Services | Hero | Gallery items | Live link | Next |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `/works/precision-labs` | Precision Labs | 2023 | AI SaaS | Creative Direction, Framer Development, Web Design | image | 6 | [Visit website](https://tryprecisioncare.com/) | `bloomrecep---clinical-ops` |
| 2 | `/works/ta-scan-powered-by-anju` | Ta scan - Powered by anju | 2025 | Healthtech | Creative Direction, Web Design, Framer Development | image | 10 | [Visit website Link](http://ta-scan.io/) | `crestline-insure` |
| 3 | `/works/archway-capital` | Archway Capital | 2024 | Venture Capital | Creative Direction, Framer Development, Web Design | image | 9 | [Checkout Work](https://archwaycapital.framer.website) | `precision-labs` |
| 4 | `/works/bloomrecep---clinical-ops` | Bloomrecep - Clinical ops | 2023 | Healthtech | Web Design, Framer Development, Brand Identity | video | 4 | [Check it out Live](http://bloomrecep.framer.website/) | `claio-pets` |
| 5 | `/works/dream-os` | Premier Capital Partners | 2024 | AI SaaS | Creative Direction, Web Design, Framer Development | image | 8 | [Visit website](http://pcpgrowth.com/) | `ta-scan-powered-by-anju` |
| 6 | `/works/claio.ai` | Claio.ai | 2025 | AI SaaS | Creative Direction, Framer Development, Brand Identity | image | 4 | [Visit website](https://claio.ai/) | `cobaltvisions-holdings` |
| 7 | `/works/crestline-insure` | Crestline Insure | 2024 | Venture Capital | Creative Direction, Web Design, Framer Development | image | 9 | — | `archway-capital` |
| 8 | `/works/claio-pets` | Claio Pets (AI Scripe) | 2024 | Ai scripe | Creative Direction, Framer Development, Web Design | image | 3 | [Visit website](https://framer.link/ludoviclosco) | `dream-os` |
| 9 | `/works/cobaltvisions-holdings` | CobaltVisions Holdings | 2024 | Venture Capital | Creative Direction, Web Design, Framer Development | image | 12 | [See it Live](https://www.cobaltvisions.com/) | `nevena-framer-portfolio` |
| 10 | `/works/nevena-framer-portfolio` | Nevena Framer Portfolio | 2025 | Portfolio | Creative Direction, Framer Development, Brand Identity | video | 4 | [Visit website](https://framer.link/ludoviclosco) | `crestline-insure` |
| 11 | `/works/capi-tal-wears` | Capi-tal wears - Shopify store | 2024 | Clothing | Web Design, Framer Development, Creative Direction | image | 0 | [Visit website](https://capitalwears-preview.framer.website/) | `claio.ai` |

**Content issues found on the live site** (you chose to fix them under D5; see §16 for what changed):
- “Hompage”, “I highly remmend him”, “Tintan Network”, “Snr Pricipal”, “marketting”, “Clinical trail”, “Claio Pets (AI Scripe)”, “Ai scripe”, “Have an brand idea?”.
- `dream-os` is titled “Premier Capital Partners”. Its description is a copy of CobaltVisions Holdings' (“Identity and site for an CobaltVisions Holdings…”).
- The Claio.ai description reads “A brand and web redesign for a high-end jewelry studio…”, which looks like placeholder copy.
- The live link on both **claio-pets** and **navena** points to `framer.link/ludoviclosco`, which looks like a template leftover.
- **Crestline Insure** has no live link, and **capi-tal-wears** has no gallery.
- The **Approach** text is identical on all 11 projects.

## 12. Desktop, tablet and mobile behaviour

There are **93 reference screenshots** in `docs/reference-screenshots/`, all saved as JPEG:
- `desktop/` (1440×900), `tablet/` (1024×1366) and `mobile/` (390×844) each hold a `*-viewport` and a `*-full` capture for all 14 pages. `*-full` captures taller than 16,000px were scaled down to fit.
- `states/` holds the Quick Menu open at all three sizes, card rest vs. hover, chip hover, the navbar revealed after scrolling up, the works filter (Brand Identity), and the 404 page.

| Behaviour | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Navbar | 4 columns + Quick Menu | 3 columns (no time zone) + Quick Menu | Logo, Herox chip and Quick Menu only |
| Quick Menu | 648px right-hand panel, page blurred | Same | Full-screen overlay with large links |
| Home cards | 2 columns | 2 columns | 1 column; tags change to Creative Direction / Web design / Framer |
| Services title | Sticky | Sticky | Static |
| Case metadata | 5 columns | 5 columns | Stacked |
| Gallery | Half and full widths | Half and full widths | 1 column |
| Custom cursor | Yes | Pointer devices only | Not applicable (touch) |
| Status bar | Both sides | Both sides | Hidden. The availability line appears in the footer instead. |

**Correction (verified after the first draft of this audit):** I first wrote here that media differs by breakpoint, and gave the Bloomrecep case hero as an example. That was wrong. A probe that loaded every case study at all three sizes found the **same media at every breakpoint**. The Bloomrecep hero is the same video everywhere. What I took for a still image was the video's first frame before it had started playing. The build therefore has no per-breakpoint media swaps.

## 13. External dependencies

**Today (Framer):** the Framer runtime (React, Framer Motion), Framer CDN for images, fonts and CMS data, Framer form backend, Framer analytics, unpkg (Lenis CSS), Google Fonts CDN, and Fontshare (via Framer).

**Proposed (Astro):**

| Dependency | Why |
| --- | --- |
| `astro` (v7) | Static site generator; outputs plain HTML |
| `lenis` (npm) | Same smooth-scroll library and settings as the live site |
| `sharp` (Astro default) | Build-time image optimisation to AVIF/WebP with responsive `srcset` |
| *(optional)* form service | Replaces the Framer form backend (D1) |
| *(optional)* analytics | Replaces Framer Analytics (D2) |

Everything is self-hosted, so there is **no runtime dependency on any Framer domain**: fonts, images and video are all served from the repository. No React or Framer Motion is needed. The interactions above can be done in about 5 KB of vanilla JS plus CSS.

## 14. What I could not access or inspect

| Item | Why | Effect |
| --- | --- | --- |
| The **Framer project and editor** (component variants, exact transition curves, delays, spring settings, CMS schema) | Only the published site is public; `framer.com` is outside this session's network allowlist and needs your login | Animation timings in §8 marked ⚠️ are **measured approximations**, not the exact settings. |
| **CMS source data** | It is served as binary `.framercms` chunks | Fields were rebuilt from the rendered pages. Hidden or unpublished fields and draft items can't be seen. |
| **Where form submissions go** today (email, webhook, Framer inbox) | Server-side Framer setting | I didn't submit the form, to avoid sending you a junk message. You'll need to choose the replacement destination. |
| **Analytics data** | Framer dashboard | It won't carry over. |
| **The custom domain `realmosesjames.com`** | Not on this session's network allowlist | I audited the `.framer.app` URL. It's assumed to serve the same build. Its DNS and hosting setup are unknown. |
| **unpkg.com and events.framer.com** responses | Blocked by this session's network policy | Lenis's version is known from the URL. The analytics script contents weren't inspected. |
| **Real touch devices** (iOS Safari, Android) | Headless Chromium only | Mobile results come from viewport emulation, not hardware. |
| **Every hover state** | Sampled representative elements only | Hover styles on less prominent elements may differ slightly. |
| **Fonts' commercial-use terms** | Licences are inferred from the font sources | Cabinet Grotesk (Fontshare ITF FFL) is free for commercial use, but please confirm. |
| **Video originals** | Framer serves its own transcodes | The files kept are Framer's versions, not your original uploads. |

### Prototype gap analysis (compared with the earlier first-pass build)

| Item | In the prototype? | Action |
| --- | --- | --- |
| Pages, routes and CMS data | ✅ | Keep |
| Local assets and resource manifest | ✅ | Keep. Fix the `1RK7…` mislabel and drop unused font subsets. |
| Quick Menu **overlay** (big links, blur, external links) | ❌ It only toggles the header | Build |
| Navbar headroom (hide down, show up) | ❌ | Build |
| Custom red cursor + EXPLORE bubble | ❌ | Build |
| Tab-title swap | ❌ | Build |
| Hero flip-book (6 photos, ~500 ms) | ⚠️ 4 photos at 2.2 s crossfade | Fix |
| Appear animation (translateY 180px) | ⚠️ 24px generic reveal | Tune |
| Case hero scroll motion (horizontal) | ⚠️ Vertical parallax | Fix |
| `?service=` filter URLs | ❌ Client-side only, no URL | Fix |
| ~~Per-breakpoint media~~ | n/a | Not needed: see the correction in §12 |
| Mobile tags variant, tablet navbar variant | ❌ | Fix |
| Fitted SVG headline and wordmark | ⚠️ `vw` approximation | Use SVG `textLength`/viewBox fitting |
| 404 page | ❌ | Build |
| Form backend | ⚠️ mailto fallback | Waiting on D1 |
| Image optimisation (`astro:assets`, srcset) | ❌ Raw PNGs (39 MB) | Build |
| Per-page descriptions, `og:image`, JSON-LD | ⚠️ Partial | Build |

---

## 15. Proposed implementation plan

**Goal:** match the live site visually and in behaviour, with no dependency on Framer.

### Phase 0: Decisions needed from you (blocking)
| # | Decision | Recommendation |
| --- | --- | --- |
| **D1** | Contact form backend | **Formspree** or **Netlify Forms** (no server code; both keep a honeypot). Alternatives: Web3Forms, or a cal.com-only CTA. → **Decided:** first Netlify Forms. Once Vercel was chosen as the host, you switched to **a Vercel serverless function that sends email through Resend** (Netlify Forms only works on Netlify). |
| **D2** | Analytics | **Plausible** or **Vercel/Netlify Analytics**, or none → **Decided:** the host's built-in analytics, i.e. **Vercel Web Analytics** |
| **D3** | Hosting | Netlify (the repo history suggests Netlify), Vercel, or Cloudflare Pages. Static output works on all of them. → **Decided: Vercel** |
| **D4** | Custom cursor and hidden system cursor | Keep it for fidelity, with an automatic fallback to the normal cursor for touch devices and reduced-motion users → **Decided: keep** |
| **D5** | Content fixes (typos, duplicate or placeholder descriptions, broken live links, X link on “Get an Estimate”) | Keep as-is for a 1:1 migration; send corrections separately if you want them → **Decided: fix them.** I drafted new copy for Premier Capital Partners and Claio.ai, removed the template live links, and pointed “Get an Estimate” at cal.com (see §16). |
| **D6** | Add the missing `og:image` and JSON-LD (Person + CreativeWork) | **Yes.** It's a pure SEO gain with no visual change. → **Decided: yes** |
| **D7** | Use the prototype as the base or start fresh | **Use the prototype as the base.** Its data and assets are verified; the components will be corrected to this audit. → **Decided: fix the prototype** |

### Phase 1: Foundation
1. Design tokens from §5 and §4 as CSS custom properties, with fluid type for the three breakpoints.
2. Self-hosted fonts, Latin subsets only, with preloads.
3. Move images to `src/assets` and render them with `astro:assets` (AVIF/WebP and srcset). Keep `public/resources` as the untouched archive.
4. CMS as an **Astro content collection** (`works`) with a Zod schema built from the §11 fields.

### Phase 2: Global components
`BaseLayout`, `Navbar` (4 → 3 → 1-column variants, headroom), `QuickMenu` overlay, `CustomCursor`, `StatusBar`, `ContactBlock`, `Footer` (fitted SVG wordmark), `MetaTagChanger`, `SmoothScroll` (Lenis, lerp 0.1), `Reveal` (appear presets from §8).

### Phase 3: Pages
Progress is tracked page by page in [§18](#18-page-migration-checklist).

Home (hero flip-book, fitted SVG headline, cards, sticky services, about with marquee, testimonials), Works (filters synced to `?service=`), the case-study template (per-breakpoint media, horizontal hero motion, gallery spans), Contact (form per D1), and 404.

### Phase 4: SEO and performance
Per-page title and description as in §10, canonical URLs, OG and Twitter tags (+ `og:image` if D6), JSON-LD, `sitemap.xml` (`@astrojs/sitemap`), `robots.txt`, favicon set. Lazy-load and size videos, and compress the 12.8 MB video.

### Phase 5: Verification
- **Visual comparison:** automated screenshots of every route at 1440, 1024 and 390, compared with `docs/reference-screenshots/`. I'll report the differences.
- **Behaviour checks:** navbar headroom, menu, cursor, filters and the URL query, flip-book, tab title, and the form submitting to D1.
- **Audits:** Lighthouse (performance, accessibility, SEO), keyboard navigation and focus states, `prefers-reduced-motion`, and a link check across all internal and external links.

### Phase 6: Launch (your action)
Point `realmosesjames.com` DNS at the new host, set up form notifications, then unpublish or redirect the Framer site.

**Acceptance criteria:**
- All 14 routes (plus 404) match the reference screenshots at all three breakpoints, apart from any differences you approve.
- Every interaction in §8 works.
- No requests go to any `framer*` domain.
- The form delivers to the D1 destination.
- Lighthouse SEO is at least 95.

## 16. Content changes (decision D5): please review

### New copy I drafted (needs your approval)
These two descriptions on the live site were wrong: one was copied from another project, the other was placeholder text. I wrote replacements from what the project images show. **Please check the facts before launch.** Edit them in `src/content/works/<slug>.md`, below the front matter.

**Premier Capital Partners** (`src/content/works/dream-os.md`)
> Brand identity and website for Premier Capital Partners, a venture firm built on integrity. The site leads with its conviction (“We believe in your vision before the market does”) and pairs confident editorial typography with real photography of the team and its founders, so partners and portfolio companies see the people behind the capital. Built in Framer on a CMS structure the team can update without a developer.

**Claio.ai** (`src/content/works/claio.ai.md`)
> Website for Claio.ai, an AI front desk and AI scribe for clinics. Claio transcribes patient visits and generates SOAP notes that can be copied straight into the EHR. The redesign makes that promise clear on the first screen (“The AI Scribe for clinical ops”) and builds trust with HIPAA-compliance signals, live product previews and a clear free-trial path. Designed and built in Framer.

### Links
- **Get an Estimate** now opens the cal.com booking page instead of X.
- The live links on **Claio Pets** and **Navena** pointed to `framer.link/ludoviclosco`, a template leftover. I removed them, as you asked. Crestline still has no live link.
- The “Visit website Link” label was normalised to “Visit website”. The project-specific labels (“Check it out Live”, “See it Live”, “Checkout Work”) were kept.

### Typos and wording fixed
| Where | Was | Now |
| --- | --- | --- |
| Navbar | Hompage | Homepage |
| Testimonial | I highly remmend him | I highly recommend him |
| Testimonial | Tintan Network | Titan Network |
| Testimonial meta | Snr Pricipal, C0-founder, Designer Manager | Snr Principal, Co-founder, Design Manager |
| Services | Have an brand idea?, quick-turn around, stray “·” after “Page structure” | Have a brand idea?, quick turnaround |
| About | marketting, grammar in the 8+ years paragraph | marketing, corrected sentence |
| Stats | Project completed | Projects completed |
| Works | Ta scan - Powered by anju, Claio Pets (AI Scripe), Capi-tal wears | TA Scan - Powered by Anju, Claio Pets (AI Scribe), Capi-tal Wears - Framer store |
| Taglines | B2b Clinical trail…, Ai front desk + Ai scripe, Ai solutions… | B2B clinical trial…, AI front desk + AI Scribe, AI solutions… |
| Industry | Crestline: Venture Capital (copied from another project); Claio Pets: Ai scripe | Insurance; AI SaaS |
| Descriptions | TA Scan, Bloomrecep, Colbart, Navena, Crestline, Capi-tal Wears | Grammar and punctuation fixed; scope and impact lists formatted as lists |

### Deliberate differences from the live site
- **Works page on mobile:** the live site shows only 6 projects on phones. The new build shows all 11 at every size.
- **404 page:** the live site writes “Page not found” in an invisible colour. The new build shows it above “Return Home ↗”.
- **Images:** they are served as AVIF and WebP at several sizes instead of Framer's PNGs.
- **Videos:** they load only when they come near the screen, and they pause off-screen. The 12.8 MB TA Scan video was re-encoded to 4 MB. Audio was stripped from all three (they were muted on the live site anyway).
- **URLs:** they keep the live paths exactly, including `/works/claio.ai` and `?service=` filters.
- **Case-study gallery heights:** they can differ from live by up to 3px over the whole gallery, because the aspect ratios stored in the content collection are rounded to four decimals.

## 17. Verification (local production build)

| Check | Result |
| --- | --- |
| Build | ✅ 15 static pages, plus `/api/contact` as a Vercel function |
| Geometry against the live site (1440px; element positions measured on both) | ✅ Home, works and case study are within about 20px over the whole page length (about 9,000px). Tablet and mobile were tuned the same way. |
| Screenshots against the references (1440, 1024 and 390) | ✅ Reviewed side by side. Only the intended differences listed in §16 remain. |
| Navbar headroom, Quick Menu (open, Escape, inert), cursor + EXPLORE | ✅ |
| Hero flip-book, tab-title swap (“👋 Pls Hire James Now!”) | ✅ |
| Filters | ✅ All four filters show the same projects as the live site, for example `?service=brand-identity` shows Bloomrecep, Claio.ai and Navena. Clicking a filter updates the URL with live's values (`?service=development` for Framer Development). The old `framer-development` value is rewritten to `development`. |
| Inner pages against the live site (text geometry, every text element, 1440/1024/390) | ✅ `/works`, the case-study template, `/contact` and 404 match within 2px, apart from the §16 differences. Side-by-side screenshots are in `docs/fidelity/`. See §18. |
| Case-study link hover (“Visit website”, “Return home”) | ✅ The label rolls up to a copy (42.4px, as on live) and the underline sweeps out and back in |
| 404 | ✅ Returns status 404 with the custom page |
| Requests to Framer domains | ✅ None. No external requests at all apart from Vercel Analytics, which is served from the same origin. |
| Internal links | ✅ No broken links |
| Contact API | ✅ Validation, honeypot, a 303 redirect without JS, JSON with JS, and 405 on GET all pass. ⚠️ **Sending through Resend was not tested,** because no API key exists in this environment. |
| Lighthouse (mobile, local) | Performance 92–99, Accessibility 100, Best Practices 96 (the only failure is the analytics script, which 404s locally), SEO 100 |

**Not verified here:** a real deploy on Vercel, delivery of a real email through Resend, and Vercel Analytics data. These need your Vercel project and your Resend account.

## 18. Page migration checklist

Each page is ticked once it is rebuilt on the shared layout, tokens and components, and its text geometry matches the live site at 1440, 1024 and 390. "Matches" means every text element lands within 2px of the live position, apart from the differences listed in §16.

| Route | Source | Built from | Status |
| --- | --- | --- | --- |
| `/` | Static page | `sections/home/*` | ✅ Approved. Matches at all three widths; the only differences are the D5 copy fixes. |
| `/works` | Static page + `works` collection | `ProjectCard` (compact), filter tabs | ✅ Matches at all three widths. Filter results match live for all four services, and the URLs use live's values (`?service=development` for Framer Development). |
| `/works/[slug]` (11 pages) | `works` collection, one dynamic route (`src/pages/works/[slug].astro`) | `sections/case-study/*`, `ProjectCard` (Next Project), `ArrowLink`, `Chip`, `Rule`, `SectionHeading` | ✅ Precision Labs matches at all three widths. The other 10 were checked at 1440 and 390. Their only differences come from §16: rewritten descriptions (Premier Capital Partners, Claio.ai), lists in the TA Scan and Bloomrecep descriptions, the removed framer.link links (Claio Pets, Navena), and the shorter TA Scan tagline in its Next Project card. Gallery heights can differ by up to 3px, because the stored aspect ratios are rounded. |
| `/contact` | Static page | `PageTitle`, `Field` | ✅ Matches at all three widths, including field boxes (40/40/100px, 20px apart) and the Submit button. |
| 404 | Static page | `PageTitle`, `ArrowLink` | ✅ Matches at all three widths. The heading is visible here (§16). |
| `/resources` | Asset catalogue (not on the live site) | n/a | ➖ Not a live page: an internal catalogue of downloaded assets. Since SEO Phase 1 it is injected in `astro dev` only, like `/design-system`, and is not built or deployed. No fidelity target. |


## 19. Responsive audit (1920 → 320px)

Every page was checked at 1920, 1440, 1280, 1024, 768, 430, 390, 375 and 320px, against the live Framer site at the same width. The pages checked were the home page, `/works`, two case studies, `/contact` and the 404. The checks look for:

- a document wider than the viewport,
- elements escaping the viewport without being clipped,
- clipped text,
- overlapping text,
- page height,
- the position of each text node.

The Framer breakpoints are kept: desktop ≥1200, tablet 810–1199.98 and mobile <810. Layouts between breakpoints use percentage, flex and grid sizing rather than fixed pixels.

**Result:** no horizontal overflow, escaping elements or clipped text at any width on any page. Page heights match live within 3px, apart from the documented content differences below.

| Fix | Width(s) | Cause → change |
|---|---|---|
| Case-study Approach title | ≤390 | A fixed 405px title widened the document to 417px. Removed the fixed width; the title now sizes to its content. |
| Case-study content cap | 1920 | Live caps case-study content at 1620px. The page was 898px taller without the cap. Added a `max-width: 1620px` wrapper. |
| Footer columns | 1280, 1920 | Fixed-pixel column widths wrapped the contact row at 1280 and drifted at 1920. Changed to percentage widths that match Framer's layout. |
| Navbar columns | 1024–1920 | Column widths are now percentages (20% desktop, 25% tablet), so the nav lines up with the footer at every width. |
| Hero copy measure | 768–809 | Live keeps the 620px copy measure on mobile; ours ran full width. Added the max-width. |
| Stat labels | 320 | "optimization" was clipped by the stats `overflow: hidden`. Labels now break long words, as Framer's text does. |
| Navbar at <360 | 320 | Live clips the Quick Menu button off-screen at 320px. Ours lets the partner chip wrap to two lines, so the button stays fully visible. **This is an intentional improvement** (the button is 29px further left than on live). |

**Remaining height differences (expected):**

- **Bloomrecep (+172…+281):** the D5 list formatting.
- **Home at 390/375/320 (−27/−23/+36):** the D5 copy changes to the tagline and testimonials.
- **`/works` at ≤768:** live shows only 6 projects on tablet and mobile. Ours shows all 11, as documented in §18.
