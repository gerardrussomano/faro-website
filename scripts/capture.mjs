/**
 * Builds, serves and photographs the site.
 *
 *   node scripts/capture.mjs audit/round-1            everything
 *   node scripts/capture.mjs /tmp/x --only=points     fixed scroll points only (or strips)
 *   --no-build        use the existing dist/
 *   --widths=390,1440
 *   --dir=folder      serve another folder than dist/
 *   --serve           only build and serve on http://127.0.0.1:4390, until stopped
 *
 * This machine draws WebGL in software, so the site would choose its stills by itself. The desktop
 * and phone strips are taken twice: as served, and with ?lens=live to photograph the live lens.
 */
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { chromium } from 'playwright';
import sharp from 'sharp';

const args = process.argv.slice(2), flag = (n) => args.find((a) => a.startsWith(`--${n}`))?.split('=')[1] ?? args.includes(`--${n}`);
const out = args.find((a) => !a.startsWith('--')) ?? 'audit/latest';
const DIR = String(flag('dir') || 'dist');
const PORT = Number(flag('port') || 4390), BASE = `http://127.0.0.1:${PORT}/`;
const SIZES = { 390: 844, 768: 1024, 1440: 900, 1920: 1080 };
const widths = String(flag('widths') || '390,768,1440,1920').split(',').map(Number);

if (!flag('no-build')) {
  const r = spawnSync('npx', ['astro', 'build'], { stdio: 'inherit' });
  if (r.status) process.exit(r.status);
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.avif': 'image/avif', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.txt': 'text/plain', '.xml': 'application/xml' };
const zip = new Map();
export const server = createServer((q, s) => {
  let p = join(DIR, decodeURIComponent(new URL(q.url, BASE).pathname));
  if (!p.startsWith(join(DIR))) { s.writeHead(403).end(); return; }
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) { s.writeHead(404, { 'content-type': 'text/plain' }).end('Not found'); return; }
  const ext = extname(p), text = /html|js|css|svg|xml|txt/.test(ext), h = { 'content-type': TYPES[ext] ?? 'application/octet-stream', 'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable' };
  if (text && /gzip/.test(q.headers['accept-encoding'] ?? '')) {
    const key = p + statSync(p).mtimeMs; if (!zip.has(key)) zip.set(key, gzipSync(readFileSync(p)));
    s.writeHead(200, { ...h, 'content-encoding': 'gzip' }).end(zip.get(key));
  } else s.writeHead(200, h).end(readFileSync(p));
});
await new Promise((ok) => server.listen(PORT, '127.0.0.1', ok));
if (flag('serve')) { console.log('Serving', DIR, 'on', BASE); await new Promise(() => {}); }

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const log = { taken: new Date().toISOString(), errors: [], overflow: [], renderer: {} };

async function open(w, h, { query = '', reduced = false, dpr = 1 } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, isMobile: w < 800, hasTouch: w < 800, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') log.errors.push(`${w}${query}: ${m.text().slice(0, 300)}`); });
  page.on('pageerror', (e) => log.errors.push(`${w}${query}: ${e.message}`));
  page.on('response', (r) => { if (r.status() >= 400) log.errors.push(`${w}${query}: ${r.status()} ${r.url()}`); });
  await page.goto(BASE + query, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  if (query.includes('live')) await page.waitForFunction(() => document.documentElement.dataset.lens === 'live', null, { timeout: 45000 }).then(() => page.evaluate(() => window.faroLens.hold(0)));
  else await page.waitForTimeout(500);
  return page;
}
// A jump looks like a race to the page: it may cover the window (src/scenes/rush.ts), and no lamp strikes until it is over. So wait until it has settled, as a visitor who stops there does.
const to = async (page, y, wait = 1100) => { await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(wait); await page.waitForFunction(() => !document.querySelector('.lid.down')); };
const height = (page) => page.evaluate(() => document.documentElement.scrollHeight - innerHeight);

async function points(w) {
  const h = SIZES[w], page = await open(w, h), max = await height(page);
  const n = Math.max(1, Math.round(max / h));
  for (let i = 0; i <= n; i++) {
    await to(page, Math.round((max * i) / n));
    await page.screenshot({ path: `${out}/${w}-${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 82 });
  }
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (over > 0) log.overflow.push(`${w}: ${over}px`);
  log.renderer[w] = await page.evaluate(() => window.faroLens?.renderer);
  await page.context().close();
}

/** Twelve or more frames across a stretch of the page, forwards then backwards, on one sheet. */
async function strip(name, w, from, till, { query = '', frames = 12, back = false } = {}) {
  const h = SIZES[w], page = await open(w, h, { query }), shots = [];
  const [a, b] = await page.evaluate(([f, t]) => {
    const y = ([sel, k]) => { const r = document.querySelector(sel).getBoundingClientRect(); return r.top + scrollY + r.height * k; };
    return [y(f), y(t) - innerHeight];
  }, [from, till]);
  const at = Array.from({ length: frames }, (_, i) => a + ((b - a) * i) / (frames - 1));
  for (const y of back ? [...at, ...at.slice().reverse()] : at) { await to(page, y, query ? 60 : 160); shots.push(await page.screenshot({ type: 'jpeg', quality: 80 })); }
  await page.context().close();
  const tw = w < 800 ? 240 : 480, th = Math.round((tw * h) / w), cols = w < 800 ? 12 : 4;
  const tiles = await Promise.all(shots.map((s) => sharp(s).resize(tw, th).toBuffer()));
  await sharp({ create: { width: cols * tw, height: Math.ceil(tiles.length / cols) * th, channels: 3, background: '#777' } })
    .composite(tiles.map((input, i) => ({ input, left: (i % cols) * tw, top: Math.floor(i / cols) * th }))).jpeg({ quality: 82 }).toFile(`${out}/strip-${name}-${w}.jpg`);
}

const only = flag('only'), jobs = [];
if (!only || only === 'points') jobs.push(...widths.map((w) => () => points(w)));
if (!only || only === 'strips') {
  const scenes = await (async () => { const p = await open(1440, 900); const s = await p.$$eval('[data-scene]', (e) => e.map((x) => x.dataset.scene)); await p.context().close(); return s; })();
  for (const w of [1440, 390].filter((w) => widths.includes(w))) {
    for (const s of scenes) jobs.push(() => strip(s, w, [`[data-scene="${s}"]`, 0], [`[data-scene="${s}"]`, 1], { back: s !== 'day' }));
    jobs.push(() => strip('lens-live', w, ['[data-scene="lens"]', 0], ['[data-scene="lens"]', 1], { query: '?lens=live' }));
  }
}
let next = 0;
await Promise.all([0, 1, 2].map(async () => { while (next < jobs.length) await jobs[next++](); }));
await browser.close(); server.close();
writeFileSync(`${out}/capture.json`, JSON.stringify(log, null, 2));
console.log(JSON.stringify(log, null, 1));
