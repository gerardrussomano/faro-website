/**
 * Measures text contrast on the pixels really behind the letters, for the opening scene.
 *   node scripts/contrast.mjs http://127.0.0.1:4390/ 1440x900,390x844 [--live] [--scroll] [--step=0.05] [--from=0] [--to=0.95]
 * --live turns the live lens through a whole panel in ten steps; --scroll follows the text out of the page.
 */
import { chromium } from 'playwright';
import sharp from 'sharp';
const [base, sizes] = process.argv.slice(2), live = process.argv.includes('--live'), scroll = process.argv.includes('--scroll');
const num = (k, d) => Number(process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d), step = num('step', 0.1), from = num('from', 0), to = num('to', 0.95);
const lum = (r, g, b) => [r, g, b].map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const browser = await chromium.launch();
async function run(size) {
  const [w, h] = size.split('x').map(Number);
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(base + (live ? '?lens=live&ratio=0.6' : '')); await page.evaluate(() => document.fonts.ready);
  if (live) await page.waitForFunction(() => document.documentElement.dataset.lens === 'live', null, { timeout: 50000 });
  if (live) await page.evaluate(() => window.faroLens.hold(0));
  await page.waitForTimeout(700);
  const raw = async () => (await sharp(await page.screenshot()).removeAlpha().raw().toBuffer());
  const look = async (label) => {
    const only = async (css) => { const t = await page.addStyleTag({ content: css }); await page.waitForTimeout(60); const b = await raw(); await t.evaluate((e) => e.remove()); return b; };
    const hide = '.stage,.first,.press{visibility:hidden!important} html,body{background:#000!important}';
    const parts = {};
    for (const [name, sel] of [['headline', '.words h1'], ['sentence', '.words p'], ['name', '.open .name']])
      parts[name] = await only(`${hide} .words h1,.words p,.top,.open .name{visibility:hidden} ${sel}{visibility:visible!important;color:#fff!important}`);
    const bg = await only('.words h1,.words p,.top,.open .name{visibility:hidden!important}');
    const out = [];
    for (const [name, mask] of Object.entries(parts)) {
      const need = name === 'sentence' ? 4.5 : 3; let n = 0, bad = 0, min = 99, at = 0;
      for (let i = 0; i < mask.length; i += 3) if (mask[i] > 150) { n++; const c = (0.89 + 0.05) / (lum(bg[i], bg[i + 1], bg[i + 2]) + 0.05); if (c < min) { min = c; at = i / 3; } if (c < need) bad++; }
      if (n) out.push(`${name} min ${min.toFixed(2)}${bad ? ` UNDER ${need} on ${((bad / n) * 100).toFixed(1)}% at ${at % w},${Math.floor(at / w)}` : ''}`);
    }
    console.log(`${size} ${label}: ${out.join(' | ')}`);
  };
  if (scroll) for (let k = from; k <= to + 1e-6; k += step) { await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), k * h); await page.waitForTimeout(live ? 900 : 120); await look(`scroll ${Math.round(k * 100)}svh`); }
  else if (live) for (let i = 0; i < 10; i++) {
    await page.evaluate((a) => window.faroLens.hold(a), -0.0785 * i); await page.waitForTimeout(700);
    await look(`turned ${(4.5 * i).toFixed(1)}°`);
  } else await look('rest');
  await page.close();
}
await Promise.all(sizes.split(',').map(run));
await browser.close();
