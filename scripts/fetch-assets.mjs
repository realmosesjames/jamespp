// Re-downloads every original asset listed in src/data/assets.json from the Framer CDN
// to its local `file` path (full quality, no resizing). Derived files (web video copies,
// posters, the generated share image) and SVGs extracted from markup have no URL and are skipped.
// Existing files are skipped unless --force is given. Behind an HTTP proxy, set NODE_USE_ENV_PROXY=1.
// This is a maintenance tool only: the site itself never loads anything from Framer.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await readFile(join(root, 'src/data/assets.json'), 'utf8'));
const force = process.argv.includes('--force');

let ok = 0, skipped = 0, failed = 0, mismatched = 0;
const queue = manifest.filter((a) => /^https:\/\//.test(a.source));
async function worker() {
  while (queue.length) {
    const a = queue.shift();
    const dest = join(root, a.file);
    if (!force) {
      try { await access(dest); skipped++; continue; } catch {}
    }
    try {
      const res = await fetch(a.source);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (a.sha256 && createHash('sha256').update(buf).digest('hex') !== a.sha256) {
        mismatched++;
        console.warn(`! ${a.file}: the CDN file differs from the recorded checksum (it was changed on Framer)`);
      }
      await mkdir(dirname(dest), { recursive: true });
      await writeFile(dest, buf);
      ok++;
    } catch (e) {
      failed++;
      console.error(`✗ ${a.source}: ${e.message}`);
    }
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
console.log(`downloaded ${ok}, skipped ${skipped}, failed ${failed}, checksum changes ${mismatched}`);
if (failed) process.exit(1);
