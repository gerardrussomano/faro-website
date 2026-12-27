/**
 * Plays gestures over the brightness maps of scripts/flashes.mjs, with the page's own turning code, and counts
 * the flashes in every second of them. Hand and scroll together, from many starting angles.
 *   node scripts/gestures.mjs wide-1920x950 [...more maps]
 */
import { readdirSync, readFileSync } from 'node:fs';
import { build } from 'vite';
import { flashes, PANEL, TURN } from './flashes.mjs';
const out = await build({ configFile: false, logLevel: 'silent', build: { write: false, minify: false, lib: { entry: process.env.MODEL ?? 'src/lens/turn.ts', formats: ['es'] } } });
const { Turn } = await import(`data:text/javascript,${encodeURIComponent([out].flat()[0].output[0].code)}`);
const FPS = 60, DEG = 180 / Math.PI;

for (const name of process.argv.slice(2)) {
  const map = Object.assign({}, ...readdirSync('audit/flashes').filter((f) => f.startsWith(`${name}-`)).map((f) => JSON.parse(readFileSync(`audit/flashes/${f}`))));
  const scrolls = Object.keys(map).map(Number).sort((a, b) => a - b), rows = scrolls.map((t) => map[t]), areas = rows[0][0].length, [w, h] = name.split('-')[1].split('x').map(Number);
  /** The brightness of every area at a scroll and an angle, between the measured ones. */
  const at = (t, angle) => {
    let i = scrolls.findIndex((s) => s >= t); if (i < 1) i = 1; const u = (t - scrolls[i - 1]) / (scrolls[i] - scrolls[i - 1]);
    const a = ((((-angle * DEG) % PANEL) + PANEL) % PANEL) / TURN, k = Math.floor(a), v = a - k, n = rows[0].length, A = rows[i - 1][k % n], B = rows[i - 1][(k + 1) % n], C = rows[i][k % n], D = rows[i][(k + 1) % n], r = new Float32Array(areas);
    for (let j = 0; j < areas; j++) r[j] = (A[j] * (1 - v) + B[j] * v) * (1 - u) + (C[j] * (1 - v) + D[j] * v) * u;
    return r;
  };
  /** push: degrees a second, for `long` seconds. The scroll starts `wait` seconds after the hand and crosses the scene in `cross`. */
  const play = ({ from, push = 0, long = 0, wait = 0, cross = 0, to = 1, back = false, up = false, grab = 0 }) => {
    const l = new Turn(from / DEG); l.resize(w, h); const film = [], turned = [], total = Math.min(4, Math.max(grab + long, cross ? wait + cross * (back ? 2 : 1) : 0) + 0.8); let t = 0, held = false;
    if (up) { for (let i = 1; i <= 60; i++) l.scroll((t = (to * i) / 60)); for (let i = 0; i < 2 * FPS; i++) l.step(1 / FPS); } // it was down there for a while
    for (let i = 0; i < total * FPS; i++) {
      const s = i / FPS, a = l.angle;
      if (push && s >= grab && s < grab + long) { if (!held) { l.grab(); held = true; } l.move(push / DEG / FPS); } else if (push && s >= grab) l.release();
      if (cross) { const q = Math.max(0, (s - wait) / cross), n = up ? to * Math.max(0, 1 - q) : to * (back && q > 1 ? Math.max(0, 2 - q) : Math.min(1, q)); if (n !== t) { t = n; l.scroll(t); } }
      l.step(1 / FPS); film.push(at(t, l.angle)); turned.push(Math.abs(l.angle - a) * DEG);
    }
    let most = 0, over = 0, far = 0;
    for (let i = 0; i < film.length - 1; i += 6) far = Math.max(far, turned.slice(i, i + FPS).reduce((x, y) => x + y, 0));
    for (let j = 0; j < areas; j++) { let m = 0; for (let i = 0; i === 0 || i + FPS / 2 < film.length; i += 10) m = Math.max(m, flashes(film.slice(i, i + FPS).map((f) => f[j]))); most = Math.max(most, m); if (m > 3) over++; }
    return { most, over, far };
  };
  const report = (title, list) => {
    let worst = { most: 0, over: 0, far: 0 }, bad = 0, which = {};
    for (const g of list) { const r = play(g); if (r.most > 3) { bad++; if (process.env.LIST) console.log('   ', r.most, r.over, 'areas', r.far.toFixed(0) + '°', JSON.stringify(g).replaceAll('"', '')); } if (r.most > worst.most || (r.most === worst.most && r.over > worst.over)) { worst = r; which = g; } }
    console.log(`${name}  ${title}: at most ${worst.most} flashes${bad ? `, more than three in ${bad} of ${list.length} gestures, up to ${worst.over} of ${areas} areas` : ` in ${list.length} gestures`}  (worst ${JSON.stringify(which).replaceAll('"', '')}, ${worst.far.toFixed(0)}° in a second)`);
  };
  const FROM = [0, 9, 18, 27, 36], CROSS = [0.4, 0.7, 1, 1.5, 2.5], cross = (...lists) => lists.reduce((a, b) => a.flatMap((x) => b.map((y) => ({ ...x, ...y }))), [{}]);
  /** The same random gestures every time. to: how far down it scrolls, back: and up again. */
  let seed = 7; const any = (a, b) => { seed = (seed * 16807) % 2147483647; return +(a + (b - a) * (seed / 2147483647)).toFixed(2); };
  const random = (n, scroll, back = false) => Array.from({ length: n }, () => ({ from: any(0, 45), push: any(20, 220) * (any(0, 1) < 0.5 ? -1 : 1), long: any(0.08, 1.6), ...(scroll && { cross: any(0.25, 3), wait: any(0, 1.3), to: any(0, 1) < 0.5 ? 1 : any(0.1, 1), back: any(0, 1) < 0.3 && back }) }));
  const N = +(process.env.N ?? 1500);
  if (!process.env.LIST) report('hand alone', cross(FROM.map((from) => ({ from })), [-200, -60, 60, 200].map((push) => ({ push })), [{ long: 0.3 }, { long: 2 }]));
  // Known and left as it is: racing down the whole scene and up again within about a second. The page follows the visitor's own scrolling.
  report('scroll alone, down and up', cross(FROM.map((from) => ({ from, back: true })), [0.25, 0.4, 0.6, 0.9, 1.4].map((c) => ({ cross: c }))));
  report('scroll alone', cross(FROM.map((from) => ({ from })), CROSS.map((c) => ({ cross: c }))));
  report('hand and scroll', cross(FROM.map((from) => ({ from })), [-120, 120].map((push) => ({ push })), [{ long: 0.25 }, { long: 1.2 }], CROSS.map((c) => ({ cross: c })), [0, 0.2, 0.45, 0.8].map((wait) => ({ wait }))));
  report('back at the top, then the hand', cross(FROM.map((from) => ({ from, up: true })), [-120, 120].map((push) => ({ push, long: 0.6 })), [0.3, 0.6, 1.2].flatMap((c) => [0.7, 1, 1.2].map((k) => ({ cross: c, grab: +(c * k).toFixed(2) }))), [{ to: 1 }, { to: 0.5 }]));
  report('random, hand alone', random(N / 5, false));
  report('random, hand and scroll', random(N, true));
}
