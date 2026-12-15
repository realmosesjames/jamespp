# SEO production-readiness QA

Date: 14 December 2026. Branch: `seo/architecture`. The architecture is described in [SEO-IMPLEMENTATION.md](SEO-IMPLEMENTATION.md).

**What was tested where:**
- **Branch build:** a local production build (`npm run build`, `.vercel/output/static`), served by a production-like static server with Brotli compression and Vercel-style cache headers.
- **Live site:** today's production (realmosesjames.com, the Phase 1 build), used for anything that depends on Vercel's edge: domains, redirects, headers and bot access.

**Live since 15 December 2026:** merged to `main` and deployed with your approval. `www.realmosesjames.com` is now the primary domain. Live results are in §0.

**What is not claimed:**
- No indexing has been confirmed.
- No verification tokens exist yet.
- No field (real-user) Core Web Vitals exist yet for the new build.

---

## 0. Live production results (15 December 2026, after deploy)

**Incident found and fixed during the launch:**
- At 02:23 UTC, before the merge, the Vercel domain `realmosesjames.com` had been set to serve the `seo/architecture` branch. This was a dashboard or API change, not one made in this session.
- Branch deployments sit behind Vercel Authentication, so for roughly an hour visitors to the apex domain got a Vercel login page (302 to `vercel.com/sso-api`).
- The planned domain swap cleared this. `realmosesjames.com` now 308-redirects to `www`, has no branch assignment, and `www` serves production. **No DNS records were changed.**

| Check (live) | Result |
|---|---|
| `https://realmosesjames.com/` | ✅ 308 → `https://www.realmosesjames.com/` (1 hop) |
| `http://realmosesjames.com/` | ✅ 2 hops (Vercel upgrades to HTTPS first, then 308 to www) |
| `http://www…` | ✅ 1 hop |
| `/works/`, `/sitemap.xml` | ✅ 308 → `/works`, `/sitemap-index.xml` |
| `/works/colbart-holdings`, `/works/navena-framer-portfolio` | ✅ 308 → `/works/cobaltvisions-holdings`, `/works/nevena-framer-portfolio` |
| Unknown URL, `/resources` | ✅ 404 |
| Canonicals and robots meta (/, /works, a case study, /contact) | ✅ `https://www.realmosesjames.com/...`, `index, follow, max-image-preview:large…` |
| All 14 sitemap URLs | ✅ 200 |
| `robots.txt` | ✅ names `https://www.realmosesjames.com/sitemap-index.xml` |
| `llms.txt`, `rss.xml` | ✅ 200 |
| Security headers | ✅ present |
| `jamespp-aleo-framer-s-projects.vercel.app` (staging alias) | ✅ behind Vercel Authentication and sends `X-Robots-Tag: noindex` |
| Googlebot, OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot | ✅ 200 |

**Lighthouse on the live site (lab data; mobile = simulated slow 4G):**

| Page | Mobile perf / a11y / BP / SEO | Mobile LCP | Desktop perf / a11y / BP / SEO |
|---|---|---|---|
| `/` | 100 / 100 / 100 / 100 | 1.4 s | 100 / 100 / 100 / 100 |
| `/works` | 100 / 100 / 100 / 100 | 1.7 s | 100 / 100 / 100 / 100 |
| `/works/precision-labs` | 100 / 100 / 100 / 100 | 1.2 s | 100 / 100 / 100 / 100 |
| `/contact` | 100 / 100 / 100 / 100 | 1.2 s | 100 / 100 / 100 / 100 |

- TBT is 0 ms everywhere and CLS is at most 0.025.
- On Vercel's CDN, the /works mobile LCP that measured 3.2 s locally is 1.7 s. The local-server warnings (analytics 404s, cache lifetimes) don't occur in production.
- Field data from Speed Insights will appear once real visitors arrive.

## 1. Summary (pre-launch, local production build)

| Check | Result |
|---|---|
| `astro check` (types, 77 files) | ✅ 0 errors, 0 warnings, 0 hints |
| Production build | ✅ exit 0. One info-level `glob-loader` notice: "no journal files". The journal is intentionally empty |
| `npm run validate:seo`: titles, descriptions, canonicals, robots, OG, Twitter, `lang`, H1, alt, JSON-LD graph, sitemap, robots.txt, llms.txt, RSS | ✅ 0 errors, 0 warnings. 15 HTML pages, 14 indexable, 14 in sitemap |
| Every sitemap URL returns 200 | ✅ 14/14 |
| Internal links (all `href`s on all pages) | ✅ 0 broken, 0 `http://` links |
| Images: `alt` present, `width`/`height` set | ✅ all images |
| Content without JavaScript (JS disabled): one H1 and full text, links and images | ✅ every page; 156–1,062 words of body text |
| Horizontal overflow at 390 px | ✅ none |
| Unknown URL | ✅ 404, with the 404 page (`noindex`) |
| `/resources`, `/design-system` (internal) | ✅ 404 in production builds |
| `/works/` (trailing slash) | ✅ 308 → `/works` (live) |
| `/sitemap.xml` | ✅ 308 → `/sitemap-index.xml` (live) |
| Search and AI bots (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, ClaudeBot, Claude-SearchBot, PerplexityBot, CCBot) | ✅ all get 200 and the full HTML (live). No firewall or bot challenge |
| Lighthouse SEO | ✅ 100 on every tested page, mobile and desktop |
| Lighthouse Performance | ✅ desktop 100 on every page. Mobile 97 (home), 93 (/works), 98 (case study), 100 (contact) |
| Canonical host is `www` | ⚠️ Pending. Code is ready, but the live Vercel domain setting still makes the apex primary (§5, step 2) |
| Rich Results / Schema validator (online) | ⚠️ Not run. Those sites aren't reachable from the build environment; the JSON-LD was checked by `validate:seo` instead. Run the online tools after launch (§5) |

---

## 2. Lighthouse (lab data)

Lighthouse 12 used its default throttling: simulated slow 4G and a 4× CPU slowdown on mobile. The site was served locally. **This is lab data:**
- It shows regressions and opportunities.
- It is **not** what Google ranks with.
- Field data (CrUX and Vercel Speed Insights) is what counts, and there is none yet for this build (§6).

| Page | Form factor | Perf | A11y | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 97 | 100 | 96 | 100 | 2.4 s | 0 ms | 0 |
| `/` | desktop | 100 | 100 (was 96 before the 15 Dec contrast fix) | 96 | 100 | 0.5 s | 0 ms | 0.001 |
| `/works` | mobile | 93 | 100 | 96 | 100 | 3.2 s | 0 ms | 0 |
| `/works` | desktop | 100 | 96 | 96 | 100 | 0.6 s | 0 ms | 0.002 |
| `/works/precision-labs` | mobile | 98 | 100 | 96 | 100 | 2.1 s | 0 ms | 0 |
| `/works/precision-labs` | desktop | 100 | 96 | 96 | 100 | 0.5 s | 0 ms | 0.001 |
| `/contact` | mobile | 100 | 100 | 96 | 100 | 1.5 s | 0 ms | 0.025 |
| `/contact` | desktop | 100 | 96 | 96 | 100 | 0.5 s | 0 ms | 0.002 |

**Against the targets:**

| Target | Lab result |
|---|---|
| LCP ≤ 2.5 s | Met everywhere except `/works` on mobile: 3.2 s simulated |
| CLS ≤ 0.1 | Met everywhere (max 0.025) |
| INP ≤ 200 ms | INP is field-only. The lab stand-in, TBT, is 0 ms on every page |
| Performance > 95 | Met everywhere except `/works` on mobile (93) |

**Explanations and fixes:**
- **`/works` mobile LCP.** The LCP is the first project cover image.
  - **Fixed in this branch:** it was lazy-loaded; it is now `loading="eager" fetchpriority="high"`.
  - **What remains:** the observed load takes about 210 ms. The simulated 3.2 s mostly comes from the render-blocking stylesheet on slow 4G. Inlining critical CSS could close the gap, but it is a build-architecture change, left for your call.
- **Best practices 96.** The cause is two console 404s for `/_vercel/insights` and `/_vercel/speed-insights`. Those scripts only exist on Vercel, so the errors only happen on a local server.
- **Desktop accessibility 96.** One colour-contrast failure: the "(Scroll for more)" hint in the top status bar (`#595757` on `#0a0a0a`, 2.76:1). **Fixed 15 Dec** with your approval: now `#7a7878` (4.51:1, passes WCAG AA).
- **Caching (lab).** Fonts are now served with `Cache-Control: max-age=31536000, immutable` (`vercel.json`). Images and JS under `/_astro/` are already content-hashed and immutable.
- **JavaScript weight.** 21.8–24.2 KB per page, all first-party scripts plus analytics. That is everything that runs after load: no framework runtime.

---

## 3. Crawl results (local production build, JavaScript disabled for content)

| URL | Status | H1 | Words | Links | Images |
|---|---|---|---|---|---|
| `/` | 200 | 1 | 1,062 | 29 | 32 |
| `/contact` | 200 | 1 | 156 | 21 | 2 |
| `/works` | 200 | 1 | 201 | 37 | 11 |
| `/works/archway-capital` | 200 | 1 | 233 | 24 | 15 |
| `/works/bloomrecep---clinical-ops` | 200 | 1 | 383 | 25 | 9 |
| `/works/capi-tal-wears` | 200 | 1 | 242 | 24 | 6 |
| `/works/claio-pets` | 200 | 1 | 254 | 23 | 8 |
| `/works/claio.ai` | 200 | 1 | 298 | 24 | 10 |
| `/works/cobaltvisions-holdings` | 200 | 1 | 300 | 24 | 18 |
| `/works/crestline-insure` | 200 | 1 | 246 | 23 | 14 |
| `/works/dream-os` | 200 | 1 | 310 | 24 | 14 |
| `/works/nevena-framer-portfolio` | 200 | 1 | 254 | 23 | 8 |
| `/works/precision-labs` | 200 | 1 | 263 | 24 | 12 |
| `/works/ta-scan-powered-by-anju` | 200 | 1 | 394 | 24 | 15 |

**Notes:**
- **Thin case studies.** Each case study has 230–390 words, much of it shared navigation and footer. This is the biggest content-side SEO limitation, and it needs your input (COPY-RECOMMENDATIONS.md, "Case-study content gaps").
- **Small tap targets.** Every page has 5–6 links or buttons under 24 px in one dimension: inline text links and footer social links. Lighthouse's tap-target and accessibility audits pass on mobile.
- **Not on the list:**
  - Draft service pages are only built on preview deployments.
  - The journal index and RSS only appear when an article is published.

---

## 4. Live edge checks (today's production)

```
http://realmosesjames.com              → 308 → https://realmosesjames.com/        (1 hop)
https://www.realmosesjames.com         → 308 → https://realmosesjames.com/        (1 hop)
http://www.realmosesjames.com          → 308 → https://www.… → 308 → apex         (2 hops)
https://realmosesjames.com/works/      → 308 → /works
https://realmosesjames.com/sitemap.xml → 308 → /sitemap-index.xml
```

After the domain swap in §5, the apex and `www` swap places, and every hop ends at `https://www.realmosesjames.com`.

**The `http://realmosesjames.com` chain will have 2 hops:** HTTPS first, then www. Vercel always upgrades to HTTPS before applying domain redirects. Google follows up to 10 hops, so this is harmless.

---

## 5. Deployment (in order)

1. **Merge `seo/architecture` into `main`** (fast-forward). Vercel builds production. `VERCEL_ENV=production` makes pages indexable and hides drafts.

   *Needs your approval; not yet done.*

2. **Make `www` the primary domain.** This must happen right after the deploy, because the new canonicals point to `www`. It uses the Vercel API or dashboard (**Project → Settings → Domains**) and doesn't change DNS:
   - `www.realmosesjames.com`: remove its redirect, so it is served directly.
   - `realmosesjames.com`: redirect to `www.realmosesjames.com` with a **308**.

   The DNS records are already correct for both.

3. **Check production:**
   ```bash
   curl -sI https://realmosesjames.com | grep -i location        # → https://www.realmosesjames.com/
   curl -s https://www.realmosesjames.com/works | grep -o '<link rel="canonical"[^>]*>'
   curl -s https://www.realmosesjames.com/robots.txt | tail -3
   curl -sI https://jamespp.vercel.app | grep -i x-robots-tag     # → noindex
   ```
   Also run the online validators against `https://www.realmosesjames.com/` and one case study:
   - Google Rich Results Test (https://search.google.com/test/rich-results)
   - Schema Markup Validator (https://validator.schema.org)
   - Social previews: the LinkedIn Post Inspector and https://www.opengraph.xyz

4. **Rollback.** Promote the previous production deployment in Vercel (**Deployments → … → Promote**), and set the domain redirect back to the apex.

---

## 6. Search engines, analytics and AI-referral tracking

Nothing below has been done on your behalf. Each step needs your accounts, and no verification token has been created or guessed.

**Google Search Console**
1. Add a **Domain property** for `realmosesjames.com`. Verify it with the DNS TXT record Google gives you.
   - Adding a TXT record doesn't change how the site resolves. You add it yourself at your DNS provider.
   - The alternative is the HTML tag: set the Vercel env var `GOOGLE_SITE_VERIFICATION` (Production) to the token's `content` value and redeploy. `SEO.astro` outputs the meta tag only when the variable is set.
2. Submit `https://www.realmosesjames.com/sitemap-index.xml`.
3. Use URL Inspection on `/`, `/works` and one case study, then Request indexing.
4. In **Settings → Change of address**: nothing to do. The domain is unchanged and only the preferred host changes. The 308s handle it.

**Bing Webmaster Tools**
- Use **Import from Google Search Console**, or verify with `BING_SITE_VERIFICATION`.
- Submit the same sitemap. Bing's index also feeds ChatGPT search, Copilot and DuckDuckGo.

**IndexNow (optional; Bing, Yandex, Seznam, Naver)**
1. Generate a key: 8–128 characters, made of letters, digits and `-`. Don't paste it in chat.
2. Set it as the Vercel env var `INDEXNOW_KEY` (Production) and redeploy. The site then serves `/<key>.txt`.
3. After each content deploy, run `INDEXNOW_KEY=… npm run indexnow`. It submits every sitemap URL.

**Analytics (privacy-conscious; already installed)**
- **Vercel Web Analytics** (`@vercel/analytics`) uses no cookies and needs no consent banner. Turn it on in **Project → Analytics** if it isn't already.
- **Vercel Speed Insights** (`@vercel/speed-insights`, added in this branch) collects **field** Core Web Vitals (LCP, INP, CLS) from real visitors. Turn it on in **Project → Speed Insights**.

**Tracking AI search referrals**
- In Web Analytics → **Referrers**, look for:
  - `chatgpt.com` / `chat.openai.com`
  - `perplexity.ai`
  - `claude.ai`
  - `copilot.microsoft.com`
  - `gemini.google.com`
- ChatGPT search also adds `?utm_source=chatgpt.com`. Filter **UTM Source** for it.
- In Search Console, AI Overviews and AI Mode clicks are included in the Web search type and aren't broken out separately.

---

## 7. Post-launch monitoring checklist

**Week 1**
- [ ] `https://realmosesjames.com` 308s to `www`, and canonicals, `og:url` and the sitemap all use `www`.
- [ ] GSC → Pages: the 14 sitemap URLs are discovered, with no "Duplicate without user-selected canonical" or "Alternate page with proper canonical" on real pages.
- [ ] GSC → Enhancements and the Rich Results Test: no structured-data errors (breadcrumbs).
- [ ] GSC → URL Inspection: rendered HTML contains the content and the JSON-LD.
- [ ] Social previews on LinkedIn and X show the right image and title.

**Monthly**
- [ ] GSC → Pages: no accidental `noindex` or 404s on sitemap URLs; preview hosts (`*.vercel.app`) do not appear.
- [ ] GSC → Performance: queries for "James Moses", "Framer designer", "B2B SaaS website", and clicks per case study.
- [ ] Speed Insights at p75: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, mobile and desktop.
- [ ] Web Analytics: AI referrers (§6) and contact-page conversions.
- [ ] `npm run build && npm run validate:seo` passes before every content deploy (do this in CI or before merging).

**When content changes**
- [ ] A new article or service page goes through a preview deployment first (drafts are visible only there), then gets `draft: false` / `status: published`.
- [ ] After merging, run `npm run indexnow` (if a key is set) and check the URL in GSC.
- [ ] A renamed URL gets a permanent redirect in `vercel.json`.

---

## 8. Remaining issues

| # | Issue | Owner |
|---|---|---|
| 1 | ~~Merge to `main`, then swap the domains so `www` is primary~~ | ✅ Done 15 Dec (§0) |
| 2 | Claims under review and client names (SEO-IMPLEMENTATION.md §3; COPY-RECOMMENDATIONS.md) | You |
| 3 | Thin case studies: challenge, role, outcomes with sources | You |
| 4 | Service pages and journal: drafts only, until you approve the content | You |
| 5 | ~~Dim-text contrast (L6)~~ | ✅ Fixed 15 Dec |
| 6 | ~~`/works` mobile lab LCP~~ | ✅ 1.7 s on the live site; no change needed |
| 7 | Online Rich Results and Schema validators, and social previews: run after launch | After deploy |
| 8 | ~~AI training crawlers~~ | ✅ Decided: allow |
| 9 | Framer staging site still live | Approved: unpublish it in Framer (no tool here can) |
