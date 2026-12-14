// Submits every URL in the live sitemap to IndexNow (Bing, Yandex, Seznam, Naver; Google does not use it).
// Needs INDEXNOW_KEY set both here and in Vercel (Production), and a deploy that serves /<key>.txt.
//   INDEXNOW_KEY=<key> npm run indexnow            (all sitemap URLs)
//   INDEXNOW_KEY=<key> npm run indexnow -- /works  (specific paths)
const ORIGIN = 'https://www.realmosesjames.com';
const key = process.env.INDEXNOW_KEY;
if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
  console.error('Set INDEXNOW_KEY (8–128 letters, digits or dashes). See SEO-QA.md → IndexNow.');
  process.exit(1);
}
const keyFile = await fetch(`${ORIGIN}/${key}.txt`);
if (!keyFile.ok || (await keyFile.text()).trim() !== key) {
  console.error(`${ORIGIN}/${key}.txt is not live yet: set INDEXNOW_KEY in Vercel and redeploy first.`);
  process.exit(1);
}
let urls = process.argv.slice(2).map((p) => new URL(p, ORIGIN).href);
if (!urls.length) {
  const index = await (await fetch(`${ORIGIN}/sitemap-index.xml`)).text();
  for (const sm of [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])) {
    urls.push(...[...(await (await fetch(sm)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(ORIGIN).host, key, keyLocation: `${ORIGIN}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URL(s)`);
// 200/202 = accepted (not a promise to crawl or index). 403 = key not found; 422 = URLs don't match the host.
process.exit(res.ok ? 0 : 1);
