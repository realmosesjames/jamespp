# James Moses — portfolio (Astro)

This is the Astro rebuild of the Framer site at https://effective-decisions-986567.framer.app/ (realmosesjames.com).
It has no dependency on Framer. Every asset is stored in this repo, and the pages make no requests to Framer domains.
The audit, the decisions behind the build, the content changes waiting for your review, and the verification results are in [MIGRATION.md](./MIGRATION.md).

## Run it

Requires Node 22.23.4 or later (`.nvmrc` pins the version used here).

```bash
npm install
npm run dev       # http://localhost:4321
```

| Script | What it does |
| --- | --- |
| `npm run dev` (or `npm start`) | Dev server with hot reload |
| `npm run check` | Type-checks `.astro` and `.ts` files (`astro check`) |
| `npm run build` | Type-check, then production build into `.vercel/output` (Vercel Build Output API) |
| `npm run build:only` | Production build without the type check |
| `npm run preview` | Serves the last build locally |
| `npm run fetch-assets` | Re-downloads any missing original asset (see ASSETS.md) |
| `npm run make-og` | Regenerates the default share image |

For the contact form in development, copy `.env.example` to `.env` and fill it in. `.env` is git-ignored.

The pages are prerendered as static HTML. Only `/api/contact` runs on demand, as a Vercel function.
Client-side JavaScript is plain TypeScript in `src/scripts/` (about 27 KB in total, most of it Lenis). There is no UI framework.

**Dependencies:** `astro`; `@astrojs/vercel` (adapter for the contact function); `@astrojs/sitemap`; `@vercel/analytics` (approved analytics); `lenis` (the same smooth-scroll library the Framer site uses). Dev only: `@astrojs/check` and `typescript` for `npm run check`.

## Deploy on Vercel

1. Import the repository in Vercel. Set the **Root Directory** to `framer-astro`. The framework preset (Astro) is detected automatically.
2. In **Settings → Environment Variables**, add:

   | Name | Value |
   | --- | --- |
   | `RESEND_API_KEY` | Your Resend API key (a secret) |
   | `CONTACT_TO` | The inbox that receives contact-form messages. Separate several with commas. |
   | `CONTACT_FROM` | A sender on a domain you have verified in Resend, e.g. `Website <hello@realmosesjames.com>` |

3. In **Analytics**, enable **Web Analytics**. The script is already in the layout (`@vercel/analytics`).
4. Add the domain `realmosesjames.com`. Canonical URLs, the sitemap and the OG tags already use it (`site` in `astro.config.mjs`).
5. After the first deploy, open `/works/claio.ai` (the one URL with a dot in it) and send a test message from `/contact`.

Until the three variables are set, the form answers “The contact form is not configured yet” and suggests emailing instead.

## Structure

```
framer-astro/
├── src/
│   ├── pages/          routes: index, works/index, works/[slug], contact, 404, resources, api/contact.ts
│   ├── layouts/        Base.astro: <head>, SEO (meta, OG, JSON-LD), global chrome, client scripts
│   ├── sections/       page sections, one component each
│   │   ├── home/         Hero, FeaturedProjects, Services, About, Testimonials
│   │   └── case-study/   CaseHero, CaseIntro, Gallery, Approach, NextProject
│   ├── components/     site chrome and cards: Navbar + Quick Menu, Footer, StatusBar, Cursor, ProjectCard,
│   │   │               ServiceItem, Stat, TestimonialCard, Media, FitText
│   │   └── ui/           design-system primitives: Chip, Tag, TagList, Button, CtaLink, ArrowLink, SectionHeading,
│   │                     PageTitle, Rule, Field, StatusDot, Availability, LinkList
│   ├── dev/            design-system.astro, the dev-only preview page (see below)
│   ├── content/works/  one Markdown file per case study (schema in src/content.config.ts)
│   ├── data/           site.ts (site-wide copy and settings), assets.json (asset inventory)
│   ├── assets/images/  original images, optimised at build time
│   ├── styles/         global.css imports, in order: tokens, fonts, base, typography, components, layout, motion
│   │                   (breakpoints.ts exports the breakpoints for scripts)
│   ├── scripts/        client-side TypeScript: smooth-scroll, motion, lazy-video, tab-title, flipbook, hero-shift
│   ├── utils/          build-time helpers: media.ts (image/video lookup), works.ts (collection queries)
│   └── env.d.ts        types for environment variables
├── public/assets/      fonts, videos, SVG logos and icons, served as-is
├── assets-source/      original videos and unused files (not deployed)
└── scripts/            maintenance scripts (fetch-assets, make-og)
```

Import paths use aliases defined in `tsconfig.json`: `@components/*`, `@sections/*`, `@layouts/*`, `@utils/*`, `@scripts/*`, `@data/*`, `@styles/*`, `@assets/*`, `@content/*`.

## Design system

Recreated from the original Framer site: every value is a Framer token or a style measured on the live site, so don't add colours, sizes or effects it doesn't have.

- **Tokens** are in `src/styles/tokens.css`: palette and semantic colours, fonts, weights, the type scale (`--fs-*`, `--lh-*`, `--ls-*`, overridden per breakpoint), spacing, layout widths, radii, motion durations and easing. Components use the semantic tokens, never the palette.
- **Breakpoints:** desktop ≥1200px, tablet 810–1199px `(max-width: 1199.98px)`, mobile ≤809px `(max-width: 809.98px)`. Custom properties can't be used in `@media`, so write these literally.
- **Shared classes** (`typography.css`, `components.css`) are the original's recurring text styles and elements: `.section-title`, `.page-title`, `.body-lg`, `.chip`, `.tag`, `.rule`, `.arrow-link`, `.balance` and others. The components in `src/components/ui` render them, so pages not yet rebuilt on the components still look the same.
- **Component styles** are scoped inside each component.
- **Preview:** run `npm run dev` and open <http://localhost:4321/design-system>. The route is injected by `astro.config.mjs` in dev only, so it is never built or deployed.

## Editing content

- **Projects:** one Markdown file per project in `src/content/works/`. The front matter holds the title, services, year, links, cover, hero, gallery layout and next project; the body is the description. The schema is in `src/content.config.ts`. The file name is the URL slug.
- **Everything else** (navigation, hero, services, about, testimonials, CTA): `src/data/site.ts`.
- **Images:** put them under `src/assets/images/` and refer to them by their path inside that folder (e.g. `works/claio.ai/hero.png`). They're converted to AVIF/WebP at several sizes during the build.
- **Videos:** put them in `public/assets/videos/` with a `<name>.poster.jpg` frame next to each one.

## Assets

Every image, video, font, logo and icon from the original site is stored in this project. Images are the full-resolution originals. [ASSETS.md](./ASSETS.md) maps each original Framer URL to its local file and to where it is used, and lists what could not be downloaded.

| Folder | Contents |
| --- | --- |
| `src/assets/images/` | Original images grouped by role (`brand/`, `portraits/`, `testimonials/`, `works/<slug>/`, `og/`), optimised at build time |
| `public/assets/fonts/` | All 27 font files of the original site (Alumni Sans, Cabinet Grotesk, Inter) |
| `public/assets/videos/` | Delivery copies of the 3 videos, plus poster frames |
| `public/assets/logos/`, `public/assets/icons/` | Client logos and UI icons (SVG) |
| `assets-source/` | Not deployed: the original videos exactly as Framer served them, and one unused runtime file |

`src/data/assets.json` is the machine-readable manifest. Run `npm run dev` and open `/resources` to browse everything (the page exists in dev only; it is not built or deployed).
To download the originals again: `npm run fetch-assets` (add `-- --force` to overwrite). Behind a proxy, also set `NODE_USE_ENV_PROXY=1`.

`scripts/make-og.mjs` regenerates the default share image (`src/assets/images/og/default-share.jpg`). It needs Playwright.
