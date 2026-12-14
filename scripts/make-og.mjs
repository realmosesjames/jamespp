// Renders the 1200×630 share images in src/assets/images/og/ from HTML using the site's fonts and assets:
// default-share.jpg (fallback), home-share.jpg, works-share.jpg and contact-share.jpg. Text is visible site copy.
// Needs Playwright with Chromium. If it is installed globally: NODE_PATH=$(npm root -g) node scripts/make-og.mjs
import { createRequire } from 'node:module';
// CommonJS resolution so a globally installed Playwright is found via NODE_PATH.
const { chromium } = createRequire(import.meta.url)('playwright');
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const f = (p) => pathToFileURL(join(root, p)).href;
const html = (v) => `<!doctype html><html><head><style>
@font-face{font-family:A;font-weight:500;src:url(${f('public/assets/fonts/alumni-sans/alumni-sans-500-full.woff2')})}
@font-face{font-family:A;font-weight:400;src:url(${f('public/assets/fonts/alumni-sans/alumni-sans-400-full.woff2')})}
@font-face{font-family:C;font-weight:500;src:url(${f('public/assets/fonts/cabinet-grotesk/cabinet-grotesk-500-full.woff2')})}
html,body{margin:0;width:1200px;height:630px;background:#0a0a0a;color:#e1ded5;font-family:C;overflow:hidden}
.logo{position:absolute;left:48px;top:44px;width:120px}
.photo{position:absolute;right:48px;top:44px;width:250px;height:290px;object-fit:cover}
.eyebrow{position:absolute;right:48px;top:352px;width:250px;font-size:20px;color:#eae8e4}
h1{position:absolute;left:44px;bottom:118px;margin:0;font:500 112px/1 A;text-transform:uppercase;color:#e0deda;letter-spacing:.1px;white-space:nowrap}
.row{position:absolute;left:48px;right:48px;bottom:52px;display:flex;justify-content:space-between;font-size:22px}
b{color:#fff;font-weight:500}
.wm{position:absolute;left:44px;bottom:250px;font:400 64px/1 A;color:#e1ded5;text-transform:uppercase}
</style></head><body>
<img class="logo" src="${f('src/assets/images/brand/logo-jm-mo.png')}">
<img class="photo" src="${f(v.photo)}">
<div class="eyebrow">${v.eyebrow}</div>
<div class="wm">James Moses</div>
<h1>(→)&nbsp;${v.headline}</h1>
<div class="row"><span>${v.row}</span><span>realmosesjames.com</span></div>
</body></html>`;


const base = { photo: 'src/assets/images/portraits/hero-flipbook-01.png', eyebrow: 'GMT Framer Partner/Expert',
  headline: 'Digital Designer', row: '<b>Creative Taste.</b> Deep Knowledge. Decisive Thinking.' };
const variants = [
  { file: 'default-share.jpg', ...base },
  { file: 'home-share.jpg', ...base, row: '<b>For B2B SaaS and Venture Partners</b>' },
  { file: 'works-share.jpg', ...base, photo: 'src/assets/images/works/ta-scan-powered-by-anju/cover.png', headline: 'Selected Works', eyebrow: 'Case studies', row: '<b>SaaS · Venture capital · Healthtech</b>' },
  { file: 'contact-share.jpg', ...base, photo: 'src/assets/images/portraits/hero-flipbook-05.jpg', headline: 'Got an idea?', eyebrow: 'Contact', row: '<b>Book a 15 mins discovery call</b>' },
];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const tmp = join(tmpdir(), `og-${process.pid}.html`);
for (const v of variants) {
  await writeFile(tmp, html(v));
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, 'src/assets/images/og', v.file), type: 'jpeg', quality: 85 });
  console.log(`wrote src/assets/images/og/${v.file}`);
}
await browser.close();
await rm(tmp);
