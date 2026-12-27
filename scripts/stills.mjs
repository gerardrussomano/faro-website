/**
 * Renders the stills from the same scene the page draws live, at twice the size and with more
 * light samples, then scales them down. Run after changing the lens:  node scripts/stills.mjs [name-part]
 */
import { createServer } from 'vite';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const only = process.argv[2] ?? '';
mkdirSync('src/assets/stills', { recursive: true });
const server = await createServer({ root: process.cwd(), configFile: false, logLevel: 'error', server: { port: 5211 + (process.pid % 200), host: '127.0.0.1', hmr: false, watch: null } });
await server.listen();
const browser = await chromium.launch();
const page = await browser.newPage();
page.on('pageerror', (e) => { console.error(e); process.exitCode = 1; });
await page.goto(`${server.resolvedUrls.local[0]}scripts/lab/index.html`);
await page.waitForFunction('window.ready');
const list = await page.evaluate('stillList()');
for (const { name, frame, size, shot } of list) {
  const file = `${name}-${frame}`;
  if (!file.includes(only)) continue;
  const t = Date.now(), ss = 2;
  const url = await page.evaluate(([shot, w, h, r]) => shootRaw(w, h, r, shot, { samples: 12, detail: 1.5 }), [shot, size[0], size[1], ss]);
  await sharp(Buffer.from(url.split(',')[1], 'base64')).resize(size[0], size[1], { kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(`src/assets/stills/${file}.png`);
  console.log(file, size.join('x'), ((Date.now() - t) / 1000).toFixed(1) + 's');
}
await browser.close(); await server.close();
