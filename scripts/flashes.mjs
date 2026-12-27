/**
 * Counts how often the lens flashes, for people who cannot stand flashing light (WCAG 2.3.1: at most three
 * in any second, over any area of 148 x 148 px). Needs the lab: npx vite --port 5199
 *
 *   node scripts/flashes.mjs rest wide 1440 900       the resting lens: how far may it turn in a second?
 *   node scripts/flashes.mjs map wide 1440 900 [k/n]  the brightness of every area at every scroll and angle,
 *                                                     in audit/flashes/ (not committed); k/n makes one part of n
 * scripts/gestures.mjs then plays gestures over those maps.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
export const BOX = 148, HOP = 37, TURN = 1.25, PANEL = 45, RATIO = +(process.env.RATIO ?? 0.5);
export const SCROLLS = [0, .04, .08, .12, .16, .2, .24, .28, .32, .36, .44, .52, .6, .66, .71, .76, .8, .84, .88, .92, 1];

/** Flashes in a run of brightness: pairs of opposing changes of 0.10 or more, the darker side below 0.80. Counted from 0.09, for a margin. */
const SWING = +(process.env.SWING ?? 0.09);
export const flashes = (run) => {
  let lo = run[0], hi = run[0], dir = 0, changes = 0;
  for (let v of run) {
    v = Math.min(v, 0.9);
    if (dir >= 0) { hi = Math.max(hi, v); if (hi - v >= SWING) { if (dir === 0) changes++; changes++; dir = -1; lo = v; continue; } }
    if (dir <= 0) { lo = Math.min(lo, v); if (v - lo >= SWING) { if (dir === 0) changes++; changes++; dir = 1; hi = v; } }
  }
  return Math.floor((dir ? changes - 1 : 0) / 2);
};

async function measure(frame, w, h, states, pages = 3) {
  const browser = await chromium.launch(), out = [];
  await Promise.all(Array.from({ length: pages }, async (_, k) => {
    const page = await browser.newPage(); await page.goto('http://127.0.0.1:5199/scripts/lab/index.html'); await page.waitForFunction('window.ready');
    for (let i = k; i < states.length; i += pages) out[i] = await page.evaluate((a) => window.areas(...a), [frame, states[i][0], (-states[i][1] * Math.PI) / 180, w, h, RATIO, BOX, HOP]);
  }));
  await browser.close(); return out;
}

if (process.argv[1]?.endsWith('flashes.mjs')) {
  const [what, frame, w, h, part = '0/1'] = process.argv.slice(2), W = +w, H = +h, angles = Array.from({ length: PANEL / TURN }, (_, i) => i * TURN);
  if (what === 'rest') {
    const rows = await measure(frame, W, H, angles.map((a) => [0, a])), areas = rows[0].length; let line = '';
    for (const span of [15, 20, 22.5, 25, 27.5, 30, 35, 40, 45]) {
      const k = Math.round(span / TURN); let worst = 0, over = 0;
      for (let a = 0; a < areas; a++) { const one = rows.map((r) => r[a]), three = [...one, ...one, ...one]; let m = 0; for (let i = 0; i < one.length; i++) m = Math.max(m, flashes(three.slice(i, i + k + 1))); worst = Math.max(worst, m); if (m > 3) over++; }
      line += `  ${span}°: ${worst}${over ? ` (${over} of ${areas} areas over)` : ''}`;
    }
    console.log(`${frame} ${w}x${h}, most flashes in a turn of` + line);
  } else {
    const [k, n] = part.split('/').map(Number), scrolls = SCROLLS.filter((_, i) => i % n === k), states = scrolls.flatMap((t) => angles.map((a) => [t, a]));
    const rows = await measure(frame, W, H, states, 1); mkdirSync('audit/flashes', { recursive: true });
    writeFileSync(`audit/flashes/${frame}-${w}x${h}-${k}of${n}.json`, JSON.stringify(Object.fromEntries(scrolls.map((t, i) => [t, rows.slice(i * angles.length, (i + 1) * angles.length)]))));
    console.log(`${frame} ${w}x${h} part ${part}: ${rows.length} states, ${rows[0].length} areas`);
  }
}
