# Asset inventory

Every resource the original Framer site (https://effective-decisions-986567.framer.app/) loads was re-inventoried on 10 Dec 2026: all 14 pages and the 404 page, at 1440, 1024 and 390px wide, with full scroll, a card hover and the Quick Menu open. Each resource is mapped here to its local file and to the places it is used.

- **The site loads nothing from Framer.** Every file below is served from this project. Framer CDN URLs appear only in this document, in `src/data/assets.json` and in `scripts/fetch-assets.mjs` (a maintenance tool that re-downloads originals). Rendered pages contain no Framer URLs.
- **Quality:** images are the untouched original uploads, downloaded without Framer's `scale-down-to` resizing. The previous copies were capped at 2048px, and 76 of the 94 images are now larger. Videos and fonts are byte-for-byte what Framer serves.
- **Duplicates:** none were found among the originals, checked both byte-for-byte (SHA-256) and visually (32px thumbnail hash). Where one file serves several roles, such as a card cover that is also the case-study hero, it is stored once and listed under every use.
- **Machine-readable copy:** [`src/data/assets.json`](src/data/assets.json) has the same mapping plus dimensions, byte sizes and SHA-256 checksums. The dev-only `/resources` page (`npm run dev`; not built or deployed) shows them all as thumbnails.

## Directory layout

```
framer-astro/
├── src/assets/images/          originals, optimised at build time by astro:assets (AVIF/WebP, responsive sizes)
│   ├── brand/                  logo, favicon monogram, barcode badge
│   ├── portraits/              home hero flip-book photos (also the About photo)
│   ├── testimonials/           client avatars
│   ├── works/<project-slug>/   cover, cover-home / cover-next-project, hero, gallery-NN
│   └── og/                     default share image (generated; the live site has none)
├── public/assets/              served as-is
│   ├── fonts/<family>/         all 27 @font-face files of the original site
│   ├── videos/                 delivery copies + poster frames
│   ├── logos/                  client logos (SVG)
│   └── icons/                  UI icons (SVG)
└── assets-source/              not deployed: original videos as served by Framer, unused runtime file
```

File names follow `<role>-<detail>.<ext>`. Project folders use the live URL slug, so `works/claio.ai/` matches `/works/claio.ai`. Gallery items are numbered in page order.

## Summary

| Kind | Files | Size | Location |
| --- | --- | --- | --- |
| Images (originals) | 93 | 161.4 MB | `src/assets/images/` |
| Share image (generated) | 1 | 47 KB | `src/assets/images/og/` |
| Videos: originals | 3 | 15.5 MB | `assets-source/videos/` |
| Videos: delivery copies | 3 | 6.7 MB | `public/assets/videos/` |
| Video posters (derived) | 3 | 171 KB | `public/assets/videos/` |
| Fonts | 27 | 439 KB | `public/assets/fonts/` |
| SVG logos | 5 | 38 KB | `public/assets/logos/` |
| SVG icons | 2 | 2 KB | `public/assets/icons/` |
| Unused (kept, not deployed) | 1 | 1 KB | `assets-source/unused/` |
| **Total** | **138** | **184.3 MB** | |

## Images

### Brand

The favicon monogram is an 8192×8192 PNG. The build derives 64px and 180px (apple-touch) PNGs from it.

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/brand/badge-not-another-framer-developer.png` | <https://framerusercontent.com/images/RgOK2GvUNS2nn4FXDbSDjPHoA.png> | 986×240, 7 KB | Barcode badge in the home hero and the footer (all pages) · index.astro, Footer.astro |
| `src/assets/images/brand/favicon-jm-mo-monogram.png` | <https://framerusercontent.com/images/69CLlqfZFMqWFY2qpnrEy4OeHQ.png> | 8192×8192, 6.5 MB | Favicon and apple-touch icon (all pages) · Base.astro |
| `src/assets/images/brand/logo-jm-mo.png` | <https://framerusercontent.com/images/d6Oir4jKkADduJdl3ubrVg3sm4.png> | 285×155, 3 KB | Navbar logo (all pages) · Navbar.astro |

### Portraits

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/portraits/hero-flipbook-01.png` | <https://framerusercontent.com/images/1RK7AsHOH0pXIAvwpyoC5oRxVWo.png> | 222×222, 12 KB | Home hero flip-book, frame 1 · index.astro |
| `src/assets/images/portraits/hero-flipbook-02.jpg` | <https://framerusercontent.com/images/AGft3zLGF2HwRm8DFlZMcxXy5w.jpg> | 1024×1024, 269 KB | Home hero flip-book, frame 2 · index.astro |
| `src/assets/images/portraits/hero-flipbook-03.jpg` | <https://framerusercontent.com/images/WvZTi07Jw2D6hAyUizbzUNvmehc.jpeg> | 2316×3088, 1.3 MB | Home hero flip-book, frame 3 · index.astro |
| `src/assets/images/portraits/hero-flipbook-04.jpg` | <https://framerusercontent.com/images/H6lG3sDv1Z7NobhTF8quh6xPx7c.jpg> | 1080×720, 160 KB | Home hero flip-book, frame 4 · index.astro |
| `src/assets/images/portraits/hero-flipbook-05.jpg` | <https://framerusercontent.com/images/nysL2OyUM33PzF3LlpgHZJ8ojg.jpeg> | 800×800, 73 KB | Home hero flip-book, frame 5 · index.astro<br>Home “About me” photo · index.astro |
| `src/assets/images/portraits/hero-flipbook-06.jpg` | <https://framerusercontent.com/images/LUjl5nBK4kssZ5GlFNu7IMjoJc.jpeg> | 3024×4032, 865 KB | Home hero flip-book, frame 6 · index.astro |

### Testimonial avatars

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/testimonials/avatar-freddie-oa-brown.png` | <https://framerusercontent.com/images/zbItx3CAJuaQanLYrYieYqncNQo.png> | 100×100, 4 KB | Home testimonial avatar (Freddie OA Brown) · index.astro |
| `src/assets/images/testimonials/avatar-holden-killeen.png` | <https://framerusercontent.com/images/ntRDdyg9e7uPvyWGEPdhOJ8xZk.png> | 100×100, 1 KB | Home testimonial avatar (Holden Killeen) · index.astro |
| `src/assets/images/testimonials/avatar-michelle-hang-bui.png` | <https://framerusercontent.com/images/LFuEvw94H2NHtv5tDerrUnokCN4.png> | 100×100, 9 KB | Home testimonial avatar (Michelle Hang Bui) · index.astro |
| `src/assets/images/testimonials/avatar-moojan-asghari.png` | <https://framerusercontent.com/images/eRfzyHYCgEeRmJCyoe4F24Dfw.png> | 100×100, 9 KB | Home testimonial avatar (Moojan Asghari) · index.astro |
| `src/assets/images/testimonials/avatar-nelson-malath.png` | <https://framerusercontent.com/images/ZP8puXrPx8SR2qxNG8oSQgcKzUY.png> | 100×100, 4 KB | Home testimonial avatar (Nelson Malath) · index.astro |
| `src/assets/images/testimonials/avatar-nevena-meier.png` | <https://framerusercontent.com/images/5sP0FAymGCfkEy7xALMlDGxeZWM.png> | 100×100, 6 KB | Home testimonial avatar (Nevena Meier) · index.astro |

### Project: archway-capital

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/archway-capital/cover.png` | <https://framerusercontent.com/images/qMPZbHBt1cM3oC9itAfZVEJdu74.png> | 5240×2978, 2.8 MB | Archway Capital: card cover on /works · works/index.astro → ProjectCard.astro<br>Archway Capital: featured card on the home page (/) · index.astro → ProjectCard.astro<br>Archway Capital: “Next Project” card on /works/crestline-insure · works/[slug].astro<br>Archway Capital: case-study hero on /works/archway-capital · works/[slug].astro |
| `src/assets/images/works/archway-capital/gallery-01.png` | <https://framerusercontent.com/images/80n3Eeh92L0Uix7LkyoySDmbkM.png> | 5240×2978, 3.1 MB | Archway Capital: gallery item 1 (half width) on /works/archway-capital · works/[slug].astro |
| `src/assets/images/works/archway-capital/gallery-02.png` | <https://framerusercontent.com/images/afSzkIBEl7jCsZQJpZItPanPjhk.png> | 5240×2978, 30 KB | Archway Capital: gallery item 2 (half width) on /works/archway-capital · works/[slug].astro |
| `src/assets/images/works/archway-capital/gallery-03.png` | <https://framerusercontent.com/images/cF2ha86rHkjs63SCcHuXXNgsmQ.png> | 5240×2978, 47 KB | Archway Capital: gallery item 3 (full width) on /works/archway-capital · works/[slug].astro |
| `src/assets/images/works/archway-capital/gallery-04.png` | <https://framerusercontent.com/images/8qG9ZRtnoyW4oA0R7MOSle1NrM.png> | 5240×2978, 84 KB | Archway Capital: gallery item 4 (half width) on /works/archway-capital · works/[slug].astro |
| `src/assets/images/works/archway-capital/gallery-05.png` | <https://framerusercontent.com/images/jHGjEmIEKmLU2RRRreothwYk.png> | 2620×1489, 114 KB | Archway Capital: gallery item 5 (half width) on /works/archway-capital · works/[slug].astro |
| `src/assets/images/works/archway-capital/gallery-06.png` | <https://framerusercontent.com/images/kBk8DqkCQN0qgCdQsajn0AFCXNw.png> | 2620×1489, 583 KB | Archway Capital: gallery item 6 (full width) on /works/archway-capital · works/[slug].astro |
| `src/assets/images/works/archway-capital/gallery-07.png` | <https://framerusercontent.com/images/4k5bpMbox0Ks9F6um1kf2keNXA.png> | 2620×1489, 555 KB | Archway Capital: gallery item 7 (half width) on /works/archway-capital · works/[slug].astro |
| `src/assets/images/works/archway-capital/gallery-08.png` | <https://framerusercontent.com/images/4laD69VHGGICSzGov9I4OrVWmc.png> | 2620×1489, 583 KB | Archway Capital: gallery item 8 (half width) on /works/archway-capital · works/[slug].astro |
| `src/assets/images/works/archway-capital/gallery-09.png` | <https://framerusercontent.com/images/pYdjH8OI6VMMNNKdYFfMsI10KU4.png> | 2620×1489, 706 KB | Archway Capital: gallery item 9 (half width) on /works/archway-capital · works/[slug].astro |

### Project: bloomrecep---clinical-ops

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/bloomrecep---clinical-ops/cover-home.png` | <https://framerusercontent.com/images/N1ahrXx36gxe2IBTqc8CTYJ4U.png> | 9050×6789, 15.0 MB | Bloomrecep - Clinical ops: featured card on the home page (/) · index.astro → ProjectCard.astro<br>Bloomrecep - Clinical ops: “Next Project” card on /works/precision-labs · works/[slug].astro |
| `src/assets/images/works/bloomrecep---clinical-ops/gallery-01.png` | <https://framerusercontent.com/images/FhiHSxVFg9syrL59v3w2GJnK9do.png> | 2238×1268, 568 KB | Bloomrecep - Clinical ops: gallery item 1 (half width) on /works/bloomrecep---clinical-ops · works/[slug].astro |
| `src/assets/images/works/bloomrecep---clinical-ops/gallery-02.png` | <https://framerusercontent.com/images/R7vR1XYV07GxcDUNUhaefBbl5Q4.png> | 2238×1268, 292 KB | Bloomrecep - Clinical ops: gallery item 2 (half width) on /works/bloomrecep---clinical-ops · works/[slug].astro |
| `src/assets/images/works/bloomrecep---clinical-ops/gallery-03.png` | <https://framerusercontent.com/images/TrvNY6lQEeC1Q9nApuj7ZceK8.png> | 2238×1268, 87 KB | Bloomrecep - Clinical ops: gallery item 3 (full width) on /works/bloomrecep---clinical-ops · works/[slug].astro |
| `src/assets/images/works/bloomrecep---clinical-ops/gallery-04.png` | <https://framerusercontent.com/images/0XNFWrJ3YeAJsLMkAOp3hEuFTg.png> | 2238×1268, 936 KB | Bloomrecep - Clinical ops: gallery item 4 (half width) on /works/bloomrecep---clinical-ops · works/[slug].astro |

### Project: capi-tal-wears

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/capi-tal-wears/cover.png` | <https://framerusercontent.com/images/KdWqpghocWEbdNKJLWcGfLDl4hI.png> | 2880×2048, 1.3 MB | Capi-tal Wears - Framer store: card cover on /works · works/index.astro → ProjectCard.astro<br>Capi-tal Wears - Framer store: case-study hero on /works/capi-tal-wears · works/[slug].astro |

### Project: claio-pets

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/claio-pets/cover.png` | <https://framerusercontent.com/images/DFC9Mu7rXb5Fp2zYfy4kKmhIo.png> | 6101×3430, 652 KB | Claio Pets (AI Scribe): card cover on /works · works/index.astro → ProjectCard.astro<br>Claio Pets (AI Scribe): “Next Project” card on /works/bloomrecep---clinical-ops · works/[slug].astro<br>Claio Pets (AI Scribe): case-study hero on /works/claio-pets · works/[slug].astro |
| `src/assets/images/works/claio-pets/gallery-01.png` | <https://framerusercontent.com/images/OStZPbEzDYA21puRZYBFOChwXyw.png> | 2880×1619, 1.3 MB | Claio Pets (AI Scribe): gallery item 1 (half width) on /works/claio-pets · works/[slug].astro |
| `src/assets/images/works/claio-pets/gallery-02.png` | <https://framerusercontent.com/images/cxKIDp667ADojGge1dTKn3BzrEc.png> | 2880×1619, 50 KB | Claio Pets (AI Scribe): gallery item 2 (half width) on /works/claio-pets · works/[slug].astro |
| `src/assets/images/works/claio-pets/gallery-03.png` | <https://framerusercontent.com/images/Rc81jgOKRNUvw4JHizyWDHpkwsg.png> | 2880×1619, 41 KB | Claio Pets (AI Scribe): gallery item 3 (full width) on /works/claio-pets · works/[slug].astro |

### Project: claio.ai

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/claio.ai/cover.png` | <https://framerusercontent.com/images/3xcpqTUnWXiOXJkacvO6F6AUGJ0.png> | 1920×1440, 502 KB | Claio.ai: card cover on /works · works/index.astro → ProjectCard.astro<br>Claio.ai: featured card on the home page (/) · index.astro → ProjectCard.astro<br>Claio.ai: “Next Project” card on /works/capi-tal-wears · works/[slug].astro<br>Claio.ai: case-study hero on /works/claio.ai · works/[slug].astro |
| `src/assets/images/works/claio.ai/gallery-01.png` | <https://framerusercontent.com/images/STSNhyM6fFGAshzeuUSOwpVrQ.png> | 4320×2922, 1.5 MB | Claio.ai: gallery item 1 (half width) on /works/claio.ai · works/[slug].astro |
| `src/assets/images/works/claio.ai/gallery-02.png` | <https://framerusercontent.com/images/9kYkHHwGy3jBZ8Q8jLL0Ch5qXCA.png> | 2880×2964, 852 KB | Claio.ai: gallery item 2 (half width) on /works/claio.ai · works/[slug].astro |
| `src/assets/images/works/claio.ai/gallery-03.png` | <https://framerusercontent.com/images/WLNX86tV0XnqmYrUgu1YuCK8ztk.png> | 2880×1744, 683 KB | Claio.ai: gallery item 3 (full width) on /works/claio.ai · works/[slug].astro |
| `src/assets/images/works/claio.ai/gallery-04.png` | <https://framerusercontent.com/images/hqKNBhQ8xoYgY8h3uOpfU1drs.png> | 8400×6300, 2.7 MB | Claio.ai: gallery item 4 (half width) on /works/claio.ai · works/[slug].astro |

### Project: colbart-holdings

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/colbart-holdings/cover.png` | <https://framerusercontent.com/images/KNDYZ0oEjqpmDoJj2ecGDFQic.png> | 6029×3394, 251 KB | CobaltVisions Holdings: card cover on /works · works/index.astro → ProjectCard.astro<br>CobaltVisions Holdings: “Next Project” card on /works/claio.ai · works/[slug].astro<br>CobaltVisions Holdings: case-study hero on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-01.png` | <https://framerusercontent.com/images/mHdLG97ojO0zoMjaXyYvm1uc.png> | 6029×3394, 452 KB | CobaltVisions Holdings: gallery item 1 (half width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-02.png` | <https://framerusercontent.com/images/W5zsbe7ZBB5hOzyCWb1MdQw1A.png> | 25387×21868, 40.1 MB | CobaltVisions Holdings: gallery item 2 (half width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-03.png` | <https://framerusercontent.com/images/MASP7w52Ui1I8VmtpV9GYY6NNno.png> | 6029×3394, 3.5 MB | CobaltVisions Holdings: gallery item 3 (full width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-04.png` | <https://framerusercontent.com/images/zkpSjmHJeQOMsQ7nYqQg46Sx84.png> | 6029×3394, 1.4 MB | CobaltVisions Holdings: gallery item 4 (half width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-05.png` | <https://framerusercontent.com/images/rFuHDRlHzx8y53POPOiKnQwE.png> | 6029×3394, 305 KB | CobaltVisions Holdings: gallery item 5 (half width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-06.png` | <https://framerusercontent.com/images/P5WNceo6VDOf68REeSEJDm2UK8.png> | 6029×3394, 1.4 MB | CobaltVisions Holdings: gallery item 6 (full width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-07.png` | <https://framerusercontent.com/images/F3zM0JKghpkbBWiydivinpeTWQE.png> | 6029×3394, 164 KB | CobaltVisions Holdings: gallery item 7 (half width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-08.png` | <https://framerusercontent.com/images/BsvZUtBOSyYG5DmLew5AGolC2wY.png> | 6029×3394, 2.7 MB | CobaltVisions Holdings: gallery item 8 (half width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-09.png` | <https://framerusercontent.com/images/b34yxjJpfuSUhcvirjWyjjDMzr0.png> | 6029×3394, 1.6 MB | CobaltVisions Holdings: gallery item 9 (half width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-10.png` | <https://framerusercontent.com/images/8eeERUyKveAc1MIBF33zpjb550.png> | 6029×3394, 595 KB | CobaltVisions Holdings: gallery item 10 (half width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-11.png` | <https://framerusercontent.com/images/2pc5gMH28tWDv0Dok3xkBT7gelc.png> | 6029×3394, 309 KB | CobaltVisions Holdings: gallery item 11 (half width) on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/colbart-holdings/gallery-12.png` | <https://framerusercontent.com/images/PuSUJxxeMHVUzJGaZxVIMi3T2b8.png> | 6029×3394, 1.3 MB | CobaltVisions Holdings: gallery item 12 (half width) on /works/cobaltvisions-holdings · works/[slug].astro |

### Project: crestline-insure

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/crestline-insure/cover.png` | <https://framerusercontent.com/images/VoNIuM9dFRQUYOV99riP4ezcyuw.png> | 7680×4320, 4.5 MB | Crestline Insure: card cover on /works · works/index.astro → ProjectCard.astro<br>Crestline Insure: “Next Project” card on /works/nevena-framer-portfolio · works/[slug].astro<br>Crestline Insure: case-study hero on /works/crestline-insure · works/[slug].astro |
| `src/assets/images/works/crestline-insure/gallery-01.png` | <https://framerusercontent.com/images/pd2vd0Vs3vlfSAuvQuZCdTSwhYs.png> | 2560×1440, 14 KB | Crestline Insure: gallery item 1 (half width) on /works/crestline-insure · works/[slug].astro |
| `src/assets/images/works/crestline-insure/gallery-02.png` | <https://framerusercontent.com/images/N7WB9cR5dwcOJjUxN9DYXreh9nc.png> | 2560×1440, 443 KB | Crestline Insure: gallery item 2 (half width) on /works/crestline-insure · works/[slug].astro |
| `src/assets/images/works/crestline-insure/gallery-03.png` | <https://framerusercontent.com/images/ekBt3iJinJxjwVsudxKO9YcQOxw.png> | 2560×1440, 253 KB | Crestline Insure: gallery item 3 (full width) on /works/crestline-insure · works/[slug].astro |
| `src/assets/images/works/crestline-insure/gallery-04.png` | <https://framerusercontent.com/images/0DSKRiu081XQrcqEThEplXBTlCU.png> | 2560×1440, 636 KB | Crestline Insure: gallery item 4 (half width) on /works/crestline-insure · works/[slug].astro |
| `src/assets/images/works/crestline-insure/gallery-05.png` | <https://framerusercontent.com/images/pgVmAHAVe992h3SyyeqoxTyDU.png> | 2560×1440, 612 KB | Crestline Insure: gallery item 5 (half width) on /works/crestline-insure · works/[slug].astro |
| `src/assets/images/works/crestline-insure/gallery-06.png` | <https://framerusercontent.com/images/Rb8bsDrzq0UZORQm4QAtZQDDCug.png> | 2560×1440, 813 KB | Crestline Insure: gallery item 6 (full width) on /works/crestline-insure · works/[slug].astro |
| `src/assets/images/works/crestline-insure/gallery-07.png` | <https://framerusercontent.com/images/KGe3F3Y3reCXsUoTfhU0ejifQ4.png> | 2560×1440, 641 KB | Crestline Insure: gallery item 7 (half width) on /works/crestline-insure · works/[slug].astro |
| `src/assets/images/works/crestline-insure/gallery-08.png` | <https://framerusercontent.com/images/E1muXzHKfJGMQkxKAYPP8YtYUUo.png> | 2560×1440, 623 KB | Crestline Insure: gallery item 8 (half width) on /works/crestline-insure · works/[slug].astro |
| `src/assets/images/works/crestline-insure/gallery-09.png` | <https://framerusercontent.com/images/FMS3zQQ89PziVnBpHrMfMRt2BW8.png> | 7680×4320, 4.5 MB | Crestline Insure: gallery item 9 (half width) on /works/crestline-insure · works/[slug].astro |

### Project: dream-os

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/dream-os/cover.png` | <https://framerusercontent.com/images/6bfBoATAPVPCtaRGY27q0FKWcRw.png> | 2880×2048, 842 KB | Premier Capital Partners: card cover on /works · works/index.astro → ProjectCard.astro<br>Premier Capital Partners: featured card on the home page (/) · index.astro → ProjectCard.astro<br>Premier Capital Partners: “Next Project” card on /works/claio-pets · works/[slug].astro<br>Premier Capital Partners: case-study hero on /works/dream-os · works/[slug].astro<br>Premier Capital Partners: gallery item 7 (half width) on /works/dream-os · works/[slug].astro |
| `src/assets/images/works/dream-os/gallery-01.png` | <https://framerusercontent.com/images/MYWsWQjvX6KmLix5PqzYwIw4s.png> | 2880×2048, 3.4 MB | Premier Capital Partners: gallery item 1 (half width) on /works/dream-os · works/[slug].astro |
| `src/assets/images/works/dream-os/gallery-02.png` | <https://framerusercontent.com/images/v8KquohS4ovopCmJNTtfEsYyJJE.png> | 2880×2048, 699 KB | Premier Capital Partners: gallery item 2 (half width) on /works/dream-os · works/[slug].astro |
| `src/assets/images/works/dream-os/gallery-03.png` | <https://framerusercontent.com/images/h1NKqs35P1irC7MhyUgMI0A74gA.png> | 2880×2048, 26 KB | Premier Capital Partners: gallery item 3 (full width) on /works/dream-os · works/[slug].astro |
| `src/assets/images/works/dream-os/gallery-04.png` | <https://framerusercontent.com/images/14fornW01SHrvjJjAssigOIsVhQ.png> | 2880×2048, 513 KB | Premier Capital Partners: gallery item 4 (half width) on /works/dream-os · works/[slug].astro |
| `src/assets/images/works/dream-os/gallery-05.png` | <https://framerusercontent.com/images/cjgR9RYwlyMoBnS8DEvFfeNFAQ.png> | 2880×2048, 1.2 MB | Premier Capital Partners: gallery item 5 (half width) on /works/dream-os · works/[slug].astro |
| `src/assets/images/works/dream-os/gallery-06.png` | <https://framerusercontent.com/images/EE7zhZ0XscxrgCtpcZvTTl34r0.png> | 2880×2048, 649 KB | Premier Capital Partners: gallery item 6 (full width) on /works/dream-os · works/[slug].astro |
| `src/assets/images/works/dream-os/gallery-08.png` | <https://framerusercontent.com/images/CU6CiGi4VJnoDdG3k3Y6Uo2c6xw.png> | 2880×2048, 1.5 MB | Premier Capital Partners: gallery item 8 (half width) on /works/dream-os · works/[slug].astro |

### Project: navena-framer-portfolio

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/navena-framer-portfolio/cover-next-project.png` | <https://framerusercontent.com/images/COmcLoiwEGDuRJY5TRQouh8V0.png> | 4096×3072, 1.4 MB | Nevena Framer Portfolio: “Next Project” card on /works/cobaltvisions-holdings · works/[slug].astro |
| `src/assets/images/works/navena-framer-portfolio/gallery-01.png` | <https://framerusercontent.com/images/GwyAcJPSJtkzTvm6kIUP2l7D5k.png> | 2880×1794, 229 KB | Nevena Framer Portfolio: gallery item 1 (half width) on /works/nevena-framer-portfolio · works/[slug].astro |
| `src/assets/images/works/navena-framer-portfolio/gallery-02.png` | <https://framerusercontent.com/images/viaQ2yjgWWLrS29DNIhHB9LjWg.png> | 1535×995, 246 KB | Nevena Framer Portfolio: gallery item 2 (half width) on /works/nevena-framer-portfolio · works/[slug].astro |
| `src/assets/images/works/navena-framer-portfolio/gallery-03.png` | <https://framerusercontent.com/images/YbDpXRMBZL8f4I0vJ4UsnS3aD68.png> | 2880×2173, 572 KB | Nevena Framer Portfolio: gallery item 3 (full width) on /works/nevena-framer-portfolio · works/[slug].astro |
| `src/assets/images/works/navena-framer-portfolio/gallery-04.png` | <https://framerusercontent.com/images/GK1wLJbRH6dTlvm6vClKzI6S8E.png> | 2880×2538, 945 KB | Nevena Framer Portfolio: gallery item 4 (half width) on /works/nevena-framer-portfolio · works/[slug].astro |

### Project: precision-labs

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/precision-labs/cover.png` | <https://framerusercontent.com/images/4cXsbyy3g48quA9CZauKmtpgFU0.png> | 2880×2048, 438 KB | Precision Labs: card cover on /works · works/index.astro → ProjectCard.astro<br>Precision Labs: featured card on the home page (/) · index.astro → ProjectCard.astro<br>Precision Labs: “Next Project” card on /works/archway-capital · works/[slug].astro<br>Precision Labs: case-study hero on /works/precision-labs · works/[slug].astro |
| `src/assets/images/works/precision-labs/gallery-01.png` | <https://framerusercontent.com/images/1nKKe3XXJjFSjEVsHFLkDHl96Y.png> | 2880×2048, 1.9 MB | Precision Labs: gallery item 1 (half width) on /works/precision-labs · works/[slug].astro |
| `src/assets/images/works/precision-labs/gallery-02.png` | <https://framerusercontent.com/images/OMuFWIVJZUTYm7D5eAluVfADBI.png> | 2880×2048, 1.2 MB | Precision Labs: gallery item 2 (half width) on /works/precision-labs · works/[slug].astro |
| `src/assets/images/works/precision-labs/gallery-03.png` | <https://framerusercontent.com/images/3iQBFIeqhsqFIzbT7623h0i40.png> | 2880×2048, 1.3 MB | Precision Labs: gallery item 3 (full width) on /works/precision-labs · works/[slug].astro |
| `src/assets/images/works/precision-labs/gallery-04.png` | <https://framerusercontent.com/images/cUbnnsHiG87enLFVEWMg3qDDE.png> | 2880×2048, 925 KB | Precision Labs: gallery item 4 (half width) on /works/precision-labs · works/[slug].astro |
| `src/assets/images/works/precision-labs/gallery-05.png` | <https://framerusercontent.com/images/ysoRbeikfU77NJo7A9KZpTYNQc.png> | 2880×2048, 1.7 MB | Precision Labs: gallery item 5 (half width) on /works/precision-labs · works/[slug].astro |
| `src/assets/images/works/precision-labs/gallery-06.png` | <https://framerusercontent.com/images/OxH7if02svwwhTzP3iBCwsGWns.png> | 2880×2048, 1.5 MB | Precision Labs: gallery item 6 (full width) on /works/precision-labs · works/[slug].astro |

### Project: ta-scan-powered-by-anju

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/works/ta-scan-powered-by-anju/cover.png` | <https://framerusercontent.com/images/j5LEcUdvc6TV4O4lsiF1B2P6jSc.png> | 7306×6165, 2.8 MB | TA Scan - Powered by Anju: card cover on /works · works/index.astro → ProjectCard.astro<br>TA Scan - Powered by Anju: featured card on the home page (/) · index.astro → ProjectCard.astro<br>TA Scan - Powered by Anju: “Next Project” card on /works/dream-os · works/[slug].astro<br>TA Scan - Powered by Anju: case-study hero on /works/ta-scan-powered-by-anju · works/[slug].astro |
| `src/assets/images/works/ta-scan-powered-by-anju/gallery-02.png` | <https://framerusercontent.com/images/OqrIexd6g7O5zUYFq17xVRDss.png> | 6000×4500, 8.8 MB | TA Scan - Powered by Anju: gallery item 2 (half width) on /works/ta-scan-powered-by-anju · works/[slug].astro |
| `src/assets/images/works/ta-scan-powered-by-anju/gallery-03.png` | <https://framerusercontent.com/images/fnnCEIwi8tBWQbttpdRxF0DoCY.png> | 6336×4299, 1.1 MB | TA Scan - Powered by Anju: gallery item 3 (half width) on /works/ta-scan-powered-by-anju · works/[slug].astro |
| `src/assets/images/works/ta-scan-powered-by-anju/gallery-04.png` | <https://framerusercontent.com/images/Q9sYT4NSwhmWBDWFUYpoSGsHA.png> | 12672×8598, 3.8 MB | TA Scan - Powered by Anju: gallery item 4 (full width) on /works/ta-scan-powered-by-anju · works/[slug].astro |
| `src/assets/images/works/ta-scan-powered-by-anju/gallery-05.png` | <https://framerusercontent.com/images/tWsfEqwAQGOIA7CFgJ6PSdrAJ7c.png> | 6000×4500, 7.9 MB | TA Scan - Powered by Anju: gallery item 5 (half width) on /works/ta-scan-powered-by-anju · works/[slug].astro |
| `src/assets/images/works/ta-scan-powered-by-anju/gallery-06.png` | <https://framerusercontent.com/images/iX9qjDbwyY2UrOG69rcZtCnuQ.png> | 3134×2292, 107 KB | TA Scan - Powered by Anju: gallery item 6 (half width) on /works/ta-scan-powered-by-anju · works/[slug].astro |
| `src/assets/images/works/ta-scan-powered-by-anju/gallery-07.png` | <https://framerusercontent.com/images/aO714U4iV1yrt9KkJlkJZzFlU.png> | 1674×1184, 42 KB | TA Scan - Powered by Anju: gallery item 7 (full width) on /works/ta-scan-powered-by-anju · works/[slug].astro |
| `src/assets/images/works/ta-scan-powered-by-anju/gallery-08.png` | <https://framerusercontent.com/images/9WbdfUHlRH57IxhEAcF0Zdzw.png> | 6336×4299, 760 KB | TA Scan - Powered by Anju: gallery item 8 (half width) on /works/ta-scan-powered-by-anju · works/[slug].astro |
| `src/assets/images/works/ta-scan-powered-by-anju/gallery-09.png` | <https://framerusercontent.com/images/KvcUYpvlfj9U3mTj3RJEMCstxyg.png> | 6336×4299, 152 KB | TA Scan - Powered by Anju: gallery item 9 (half width) on /works/ta-scan-powered-by-anju · works/[slug].astro |
| `src/assets/images/works/ta-scan-powered-by-anju/gallery-10.png` | <https://framerusercontent.com/images/sZUwW9xcoy9Yy1DvUJOdZvlXNOo.png> | 19008×12897, 3.5 MB | TA Scan - Powered by Anju: gallery item 10 (half width) on /works/ta-scan-powered-by-anju · works/[slug].astro |

### Share image

**Created for this build, not taken from the site.** The live site has no `og:image`. You approved adding one under D6 in MIGRATION.md. Case-study pages use their own hero image instead.

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `src/assets/images/og/default-share.jpg` | generated by scripts/make-og.mjs (the live site has no og:image) | 1200×630, 47 KB | Default og:image / twitter:image for pages without their own · Base.astro |

## Videos

### Originals (not deployed)

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `assets-source/videos/bloomrecep---clinical-ops-cover.mp4` | <https://framerusercontent.com/assets/dNoJ2WRKu3o9opQS9yLQN0aXgKg.mp4> | 1920×1088, 1.5 MB | Quality master for public/assets/videos/bloomrecep---clinical-ops-cover.mp4<br>Bloomrecep - Clinical ops: card cover on /works · works/index.astro → ProjectCard.astro<br>Bloomrecep - Clinical ops: case-study hero on /works/bloomrecep---clinical-ops · works/[slug].astro<br>*Untouched original as served by Framer (not deployed; kept as the quality master).* |
| `assets-source/videos/navena-framer-portfolio-cover.mp4` | <https://framerusercontent.com/assets/2Iv2lkbIfpZEqX2sRjkQOqlNPGY.mp4> | 1920×1322, 1.2 MB | Quality master for public/assets/videos/navena-framer-portfolio-cover.mp4<br>Nevena Framer Portfolio: card cover on /works · works/index.astro → ProjectCard.astro<br>Nevena Framer Portfolio: case-study hero on /works/nevena-framer-portfolio · works/[slug].astro<br>*Untouched original as served by Framer (not deployed; kept as the quality master).* |
| `assets-source/videos/ta-scan-powered-by-anju-gallery-01.mp4` | <https://framerusercontent.com/assets/rCcQG9XSwhBINWcnnRTaNRxqBw.mp4> | 1920×1080, 12.8 MB | Quality master for public/assets/videos/ta-scan-powered-by-anju-gallery-01.mp4<br>TA Scan - Powered by Anju: gallery item 1 (full width) on /works/ta-scan-powered-by-anju · works/[slug].astro<br>*Untouched original as served by Framer (not deployed; kept as the quality master).* |

### Delivery copies and posters (served)

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `public/assets/videos/bloomrecep---clinical-ops-cover.poster.jpg` | derived: first frame of assets-source/videos/bloomrecep---clinical-ops-cover.mp4 | 79 KB | Poster for public/assets/videos/bloomrecep---clinical-ops-cover.mp4<br>*Not on the live site (Framer shows no poster). Generated so the frame isn’t blank before the lazy-loaded video starts.* |
| `public/assets/videos/navena-framer-portfolio-cover.poster.jpg` | derived: first frame of assets-source/videos/navena-framer-portfolio-cover.mp4 | 80 KB | Poster for public/assets/videos/navena-framer-portfolio-cover.mp4<br>*Not on the live site (Framer shows no poster). Generated so the frame isn’t blank before the lazy-loaded video starts.* |
| `public/assets/videos/ta-scan-powered-by-anju-gallery-01.poster.jpg` | derived: first frame of assets-source/videos/ta-scan-powered-by-anju-gallery-01.mp4 | 12 KB | Poster for public/assets/videos/ta-scan-powered-by-anju-gallery-01.mp4<br>*Not on the live site (Framer shows no poster). Generated so the frame isn’t blank before the lazy-loaded video starts.* |
| `public/assets/videos/bloomrecep---clinical-ops-cover.mp4` | derived from assets-source/videos/bloomrecep---clinical-ops-cover.mp4 | 1920×1088, 1.5 MB | Bloomrecep - Clinical ops: card cover on /works · works/index.astro → ProjectCard.astro<br>Bloomrecep - Clinical ops: case-study hero on /works/bloomrecep---clinical-ops · works/[slug].astro<br>*Delivery copy used by the site: audio track removed (the video always plays muted), moov atom moved to the front for fast start, video stream copied without re-encoding.* |
| `public/assets/videos/navena-framer-portfolio-cover.mp4` | derived from assets-source/videos/navena-framer-portfolio-cover.mp4 | 1920×1322, 1.2 MB | Nevena Framer Portfolio: card cover on /works · works/index.astro → ProjectCard.astro<br>Nevena Framer Portfolio: case-study hero on /works/nevena-framer-portfolio · works/[slug].astro<br>*Delivery copy used by the site: audio track removed (the video always plays muted), moov atom moved to the front for fast start, video stream copied without re-encoding.* |
| `public/assets/videos/ta-scan-powered-by-anju-gallery-01.mp4` | derived from assets-source/videos/ta-scan-powered-by-anju-gallery-01.mp4 | 1920×1080, 4.0 MB | TA Scan - Powered by Anju: gallery item 1 (full width) on /works/ta-scan-powered-by-anju · works/[slug].astro<br>*Delivery copy used by the site: audio track removed (the video always plays muted), moov atom moved to the front for fast start, re-encoded H.264 CRF 27 (12.8 MB → 4.0 MB).* |

## SVG logos and icons

These had no downloadable URL on the live site. Framer inlined them as SVG markup or as `data:` URI CSS backgrounds. Each was extracted from the rendered page and its path data checked against the live SVG.

### Client logos

These are third-party trademarks (Reshape Clinic, Superphonic, Thousand Faces, Framer, Contra), shown in the “About me” logo strip exactly as on the live site.

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `public/assets/logos/client-contra.svg` | inline on /: Inline SVG sprite #svg10800735780 “Contra” (viewBox 158×30) | 5 KB | Home “About me” client logo marquee (Contra) · index.astro<br>*Extracted from markup (no downloadable URL); path data verified identical to the live SVG.* |
| `public/assets/logos/client-framer.svg` | inline on /: “Framer” data-URI SVG background (viewBox 112×38) | 3 KB | Home “About me” client logo marquee (Framer) · index.astro<br>*Extracted from markup (no downloadable URL); path data verified identical to the live SVG.* |
| `public/assets/logos/client-reshape-clinic.svg` | inline on /: “Cream_Reshape_Logo” data-URI SVG background (viewBox 117×42) | 5 KB | Home “About me” client logo marquee (Reshape Clinic) · index.astro<br>*Extracted from markup (no downloadable URL); path data verified identical to the live SVG.* |
| `public/assets/logos/client-superphonic.svg` | inline on /: “Vector” data-URI SVG background (viewBox 176×37) | 12 KB | Home “About me” client logo marquee (Superphonic) · index.astro<br>*Extracted from markup (no downloadable URL); path data verified identical to the live SVG.* |
| `public/assets/logos/client-thousand-faces.svg` | inline on /: “Thousand Faces” data-URI SVG background (viewBox 204×24) | 13 KB | Home “About me” client logo marquee (Thousand Faces) · index.astro<br>*Extracted from markup (no downloadable URL); path data verified identical to the live SVG.* |

### Icons

| Local file | Original URL | Size | Used in |
| --- | --- | --- | --- |
| `public/assets/icons/icon-arrow-up-right.svg` | inline on every case study: “Default” data-URI SVG background (viewBox 16.351×16.324) | 1 KB | Arrow on “Visit website” links and “Return Home” · works/[slug].astro, 404.astro<br>*Extracted from markup (no downloadable URL); path data verified identical to the live SVG.* |
| `public/assets/icons/icon-verified-badge.svg` | inline on every case study: “Year” data-URI SVG background (viewBox 15.934×15.787, gradient check badge) | 2 KB | Case-study “Verify on contra” label · works/[slug].astro<br>*Extracted from markup (no downloadable URL); path data verified identical to the live SVG.* |

## Fonts

All 27 `@font-face` files declared by the live site are stored, with the same weights, styles and `unicode-range` splits. `src/styles/fonts.css` declares them, and a browser downloads a file only when the page uses its characters. The files marked ★ are the ones the live site actually loads for its English content.

| Local file | Original URL | Face | Size | Licence |
| --- | --- | --- | --- | --- |
| `public/assets/fonts/alumni-sans/alumni-sans-400-full.woff2` ★ | <https://fonts.gstatic.com/s/alumnisans/v20/nwpHtKqkOwdO2aOIwhWudEWpx_zq_Xna-Xd9OO9QrVsJ3C8qng.woff2> | Alumni Sans 400 normal, full | 33 KB | SIL Open Font License 1.1 (Google Fonts) |
| `public/assets/fonts/alumni-sans/alumni-sans-400-italic-full.woff2` | <https://fonts.gstatic.com/s/alumnisans/v20/nwpBtKqkOwdO2aOIwhWudG-g9QMylBJAV3Bo8Ky461EI_io6npfB.woff2> | Alumni Sans 400 italic, full | 36 KB | SIL Open Font License 1.1 (Google Fonts) |
| `public/assets/fonts/alumni-sans/alumni-sans-500-full.woff2` ★ | <https://fonts.gstatic.com/s/alumnisans/v20/nwpHtKqkOwdO2aOIwhWudEWpx_zq_Xna-Xd9Cu9QrVsJ3C8qng.woff2> | Alumni Sans 500 normal, full | 34 KB | SIL Open Font License 1.1 (Google Fonts) |
| `public/assets/fonts/alumni-sans/alumni-sans-600-cyrillic-ext.woff2` | <https://fonts.gstatic.com/s/alumnisans/v20/nwpHtKqkOwdO2aOIwhWudEWpx_zq_Xna-Xd95uhgolEI7C8.woff2> | Alumni Sans 600 normal, cyrillic-ext | 1 KB | SIL Open Font License 1.1 (Google Fonts) |
| `public/assets/fonts/alumni-sans/alumni-sans-600-cyrillic.woff2` | <https://fonts.gstatic.com/s/alumnisans/v20/nwpHtKqkOwdO2aOIwhWudEWpx_zq_Xna-Xd95uhgq1EI7C8.woff2> | Alumni Sans 600 normal, cyrillic | 6 KB | SIL Open Font License 1.1 (Google Fonts) |
| `public/assets/fonts/alumni-sans/alumni-sans-600-latin-ext.woff2` | <https://fonts.gstatic.com/s/alumnisans/v20/nwpHtKqkOwdO2aOIwhWudEWpx_zq_Xna-Xd95uhgoVEI7C8.woff2> | Alumni Sans 600 normal, latin-ext | 11 KB | SIL Open Font License 1.1 (Google Fonts) |
| `public/assets/fonts/alumni-sans/alumni-sans-600-latin.woff2` ★ | <https://fonts.gstatic.com/s/alumnisans/v20/nwpHtKqkOwdO2aOIwhWudEWpx_zq_Xna-Xd95uhgr1EI.woff2> | Alumni Sans 600 normal, latin | 12 KB | SIL Open Font License 1.1 (Google Fonts) |
| `public/assets/fonts/alumni-sans/alumni-sans-600-vietnamese.woff2` | <https://fonts.gstatic.com/s/alumnisans/v20/nwpHtKqkOwdO2aOIwhWudEWpx_zq_Xna-Xd95uhgoFEI7C8.woff2> | Alumni Sans 600 normal, vietnamese | 5 KB | SIL Open Font License 1.1 (Google Fonts) |
| `public/assets/fonts/alumni-sans/alumni-sans-700-full.woff2` | <https://fonts.gstatic.com/s/alumnisans/v20/nwpHtKqkOwdO2aOIwhWudEWpx_zq_Xna-Xd93-hQrVsJ3C8qng.woff2> | Alumni Sans 700 normal, full | 34 KB | SIL Open Font License 1.1 (Google Fonts) |
| `public/assets/fonts/alumni-sans/alumni-sans-700-italic-full.woff2` | <https://fonts.gstatic.com/s/alumnisans/v20/nwpBtKqkOwdO2aOIwhWudG-g9QMylBJAV3Bo8Kxf7FEI_io6npfB.woff2> | Alumni Sans 700 italic, full | 36 KB | SIL Open Font License 1.1 (Google Fonts) |
| `public/assets/fonts/cabinet-grotesk/cabinet-grotesk-400-full.woff2` ★ | <https://framerusercontent.com/third-party-assets/fontshare/wf/J6PPRPKWXDUIYA47IXLEQB4R4OPVYDQH/N2ZXAXWEHVMLISD2TIXJC7EF4GOY43L4/NXM4Z4TDCMYWBZ7AVI2N6DQ5VMWNENMU.woff2> | Cabinet Grotesk 400 normal, full | 20 KB | ITF Free Font License (Fontshare, Indian Type Foundry). The embedded licence asks you to credit ITF as the owner of the font. |
| `public/assets/fonts/cabinet-grotesk/cabinet-grotesk-500-full.woff2` ★ | <https://framerusercontent.com/third-party-assets/fontshare/wf/CKQBK2QBTCDREE7L3MXZ3PPW7LDNJCWU/OTOY7FQFSFOJVZKJWKO2EHUJLOGBDN4Q/4CO2ETY7NITKLUDKMYJ75RHJSPHOJ7XT.woff2> | Cabinet Grotesk 500 normal, full | 20 KB | ITF Free Font License (Fontshare, Indian Type Foundry). The embedded licence asks you to credit ITF as the owner of the font. |
| `public/assets/fonts/cabinet-grotesk/cabinet-grotesk-700-full.woff2` | <https://framerusercontent.com/third-party-assets/fontshare/wf/XMXWOHABYLQDJ42L65EFRYNVRY37HQCB/B2O4O6V3JMFM2WDCYQI3A47L5U4THDUL/WN5274VQ3AUBDFP74GB4EC4XYJ3EKVNE.woff2> | Cabinet Grotesk 700 normal, full | 20 KB | ITF Free Font License (Fontshare, Indian Type Foundry). The embedded licence asks you to credit ITF as the owner of the font. |
| `public/assets/fonts/inter/inter-400-cyrillic-ext.woff2` | <https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2> | Inter 400 normal, cyrillic-ext | 9 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-400-cyrillic.woff2` | <https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2> | Inter 400 normal, cyrillic | 7 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-400-greek-ext.woff2` | <https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2> | Inter 400 normal, greek-ext | 5 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-400-greek.woff2` | <https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2> | Inter 400 normal, greek | 7 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-400-latin-ext.woff2` | <https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2> | Inter 400 normal, latin-ext | 25 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-400-latin.woff2` ★ | <https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2> | Inter 400 normal, latin | 27 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-400-vietnamese.woff2` | <https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2> | Inter 400 normal, vietnamese | 4 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-500-cyrillic-ext.woff2` | <https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2> | Inter 500 normal, cyrillic-ext | 9 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-500-cyrillic.woff2` | <https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2> | Inter 500 normal, cyrillic | 7 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-500-greek-ext.woff2` | <https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2> | Inter 500 normal, greek-ext | 5 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-500-greek.woff2` | <https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2> | Inter 500 normal, greek | 7 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-500-latin-ext.woff2` | <https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2> | Inter 500 normal, latin-ext | 26 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-500-latin.woff2` ★ | <https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2> | Inter 500 normal, latin | 28 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
| `public/assets/fonts/inter/inter-500-vietnamese.woff2` | <https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2> | Inter 500 normal, vietnamese | 4 KB | SIL Open Font License 1.1 (The Inter Project Authors) |
## Inaccessible, restricted or missing resources

Nothing was substituted. Each item below is reported as found, with what the build currently does.

### Could not be downloaded

| Resource | Why | Current state |
| --- | --- | --- |
| `https://unpkg.com/lenis@1.3.19/dist/lenis.css` (Lenis smooth-scroll stylesheet, MIT, about 0.5 KB) | This environment's network policy blocks `unpkg.com`. The file is public; the block is on our side. | This is a library file, not a design asset. Since the approved build, the site has used the same stylesheet from the `lenis` npm package (v1.3.30, bundled locally). It is not the exact 1.3.19 file. If you want that exact version, allow `unpkg.com` and I'll download it, or confirm that 1.3.30 is fine. |
| `https://events.framer.com/script?v=2` | Blocked by the network policy. It is Framer Analytics. | Intentionally not migrated: Vercel Web Analytics replaces it (D2). |
| `https://framer.com/edit/init.mjs` | Blocked by the network policy. It is the Framer editor bootstrap. | Not an asset. It is irrelevant outside Framer. |

### Not migrated by design (Framer runtime, not assets)
- **24 JavaScript modules** on `framerusercontent.com/sites/…` (the Framer runtime and page bundles) and **CMS data chunks** (`…/cms/…/*.framercms`). Their behaviour was rebuilt in Astro, and their content is in `src/content/works/`.
- **3 form-control icons** (date, time and select chevrons) embedded as `data:` URIs in Framer's base stylesheet. These are Framer defaults for form fields the design never shows.
- **Text SVGs:** the hero headline “(→) Nocode / Digital Designer” and the “JAMES MOSES®” footer wordmark are live text wrapped in SVG for fitting, not artwork. They are rebuilt as text in `FitText.astro` and `Footer.astro`.

### Missing on the live site (nothing to download)
- **Open Graph and Twitter images:** no page has an `og:image` or `twitter:image`. The share image in `src/assets/images/og/` was created for this build under D6. Case studies use their own hero image.
- **Favicon set:** there is a single PNG (8192×8192) for both light and dark mode. There is no `.ico`, SVG favicon, apple-touch icon or web manifest. The build derives 64px and 180px PNGs from that one file and adds no other icon artwork.
- **Background textures:** none. The only CSS background images are the SVG logos and icons listed above. Every background is a flat colour.
- **Video posters:** Framer shows none. The `*.poster.jpg` files are first frames taken from the original videos.

### Restricted or worth confirming
- **Cabinet Grotesk** is licensed by Indian Type Foundry under the free ITF licence (Fontshare). The licence embedded in the font files requires crediting ITF as the owner. As far as I know, that licence allows self-hosting on websites, but I could not open `fontshare.com/terms` from here to check the current wording. **Please confirm before launch.** If you'd rather not self-host it, the alternative is loading it from Fontshare's CDN, which is your call.
- **Alumni Sans and Inter** are under the SIL Open Font License 1.1, which allows self-hosting. The files are the subsets Google Fonts and Framer serve, the best versions reachable from the site. Full desktop font files (TTF/OTF with every glyph) exist on Google Fonts and GitHub, but those would be a different source, so I did not fetch them.
- **Client logos** are third-party trademarks, used as on the live site.
- **Very large originals:** `works/colbart-holdings/gallery-02.png` is 25387×21868 px (40 MB), and five more originals exceed 40 megapixels. They are kept as uploaded. Sharp's input-pixel limit is lifted in `astro.config.mjs` so the build can process them. Visitors receive resized AVIF/WebP files, never the originals.

### Unused
- `assets-source/unused/framer-placeholder-ring-20.svg`: a 20px grey ring that Framer's runtime requested on `/works`. It is a built-in placeholder that is never visible in the design. It is kept for completeness but not deployed.

### Found during this re-audit and fixed
- **Navena's “Next Project” image:** on the CobaltVisions Holdings page, the live “Next Project” card for Navena shows a still image (`COmcLoiwEGDuRJY5TRQouh8V0.png`, a screenshot of the Navena site's About section on an orange background) rather than Navena's cover video. The earlier build had missed this image. It is now stored as `works/navena-framer-portfolio/cover-next-project.png` and used for that card.

## Keeping it up to date

```bash
npm run fetch-assets             # re-download any missing original (skips existing files)
npm run fetch-assets -- --force  # re-download everything; warns if a file changed on Framer since this inventory
```

`scripts/make-og.mjs` regenerates the share image.
