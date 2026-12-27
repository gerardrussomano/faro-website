/**
 * Counts how often the turning lens flashes, for people who cannot stand flashing light (WCAG 2.3.1).
 * Turns the resting lens through one panel and follows the brightness of every area of 148 x 148 px,
 * then finds the most flashes that fit in a turn of so many degrees. Needs the lab: npx vite --port 5199
 *   node scripts/flashes.mjs wide 1440 900 [degrees,degrees]
 */
import { chromium } from 'playwright';
import sharp from 'sharp';
const [frame, w, h, spans = '30,35,40,45'] = process.argv.slice(2), W = +w, H = +h, STEP = 1.25, N = 45 / STEP, BOX = 148, HOP = 74;
const browser = await chromium.launch(), series = new Map();
await Promise.all([0, 1, 2].map(async (k) => {
  const page = await browser.newPage(); await page.goto('http://127.0.0.1:5199/scripts/lab/index.html'); await page.waitForFunction('window.ready');
  for (let i = k; i < N; i += 3) {
    const url = await page.evaluate(([f, a, w, h]) => window.hero(f, 0, a, w, h, 0.5, { samples: 6 }), [frame, (-i * STEP * Math.PI) / 180, W, H]);
    const { data, info } = await sharp(Buffer.from(url.split(',')[1], 'base64')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const s = info.width / W, lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    for (let y = 0; y + BOX <= H; y += HOP) for (let x = 0; x + BOX <= W; x += HOP) {
      let sum = 0, n = 0;
      for (let v = Math.round(y * s); v < (y + BOX) * s - 1; v += 2) for (let u = Math.round(x * s); u < (x + BOX) * s - 1; u += 2) { const p = (v * info.width + u) * 3; sum += 0.2126 * lin(data[p]) + 0.7152 * lin(data[p + 1]) + 0.0722 * lin(data[p + 2]); n++; }
      const key = `${x},${y}`; if (!series.has(key)) series.set(key, []); series.get(key)[i] = sum / n;
    }
  }
}));
await browser.close();
/** Flashes in a run of brightness: pairs of opposing changes of 0.10 or more. */
const flashes = (run) => { let lo = run[0], hi = run[0], dir = 0, turns = 0; for (const v of run) { if (dir >= 0) { hi = Math.max(hi, v); if (hi - v >= 0.1) { if (dir > 0 || hi - lo >= 0.1) turns++; dir = -1; lo = v; continue; } } if (dir <= 0) { lo = Math.min(lo, v); if (v - lo >= 0.1) { if (dir < 0) turns++; dir = 1; hi = v; } } } return Math.floor((turns + (dir ? 1 : 0)) / 2); };
for (const span of spans.split(',').map(Number)) {
  const k = Math.round(span / STEP); let worst = 0, where = '', over = 0;
  for (const [key, one] of series) { const two = [...one, ...one, ...one]; let m = 0; for (let i = 0; i < N; i++) m = Math.max(m, flashes(two.slice(i, i + k + 1))); if (m > worst) { worst = m; where = key; } if (m > 3) over++; }
  console.log(`${frame} ${w}x${h}: a turn of ${span} degrees holds at most ${worst} flashes (area ${where}); areas over three: ${over} of ${series.size}`);
}
