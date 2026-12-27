// How the lens turns, without a browser: node --test scripts/turn.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'vite';

const out = await build({ configFile: false, logLevel: 'silent', build: { write: false, minify: false, lib: { entry: 'src/lens/turn.ts', formats: ['es'] } } });
const code = [out].flat()[0].output[0].code;
const { Turn } = await import(`data:text/javascript,${encodeURIComponent(code)}`);
const DEG = 180 / Math.PI, DT = 1 / 60;
/** Runs the lens for some seconds; returns the largest speed seen, in degrees a second. */
const run = (l, s, each = () => {}) => { let top = 0; for (let i = 0; i < Math.round(s / DT); i++) { const a = l.angle; each(i); l.step(DT); top = Math.max(top, (Math.abs(l.angle - a) / DT) * DEG); } return top; };
/** A swipe of so many radians in s seconds, then the hand holds still for a while, then lets go. */
const swipe = (l, total, s = 0.12, still = 0) => { l.grab(); const n = Math.round(s / DT); run(l, s, () => l.move(total / n)); run(l, still); l.release(); };
/** Runs the lens and returns the furthest it turned, back and forth together, within any one second. In degrees. */
const busiest = (l, s, each = () => {}) => { const d = []; let top = 0; for (let i = 0; i < Math.round(s / DT); i++) { const a = l.angle; each(i); l.step(DT); d.push(Math.abs(l.angle - a) * DEG); top = Math.max(top, d.slice(-60).reduce((x, y) => x + y, 0)); } return top; };
const TOP = 40; // degrees in any second; more would hold more than three flashes, see scripts/flashes.mjs
const near = (a, b, deg, note = '') => assert.ok(Math.abs(a - b) * DEG < deg, `${note} ${(a * DEG).toFixed(1)} is not ${(b * DEG).toFixed(1)}`);

test('left alone it turns slowly, one way', () => { const l = new Turn(0.02); run(l, 8); const a = l.angle; run(l, 2); assert.ok(l.angle < a && (a - l.angle) * DEG < 8); });
test('it stays under a hand, also a quick one', () => { for (const s of [0.5, 0.2, 0.1]) { const l = new Turn(0); l.grab(); run(l, s, () => l.move((0.4 / s) * DT)); run(l, 0.06); near(l.angle, 0.4, 3, `${s} s`); } });
test('nothing the visitor does makes it flash more than three times a second', () => {
  const tries = {
    'long swipe': (l) => (i) => { if (i === 0) l.grab(); if (i < 20) l.move(0.15); if (i === 20) l.release(); },
    'swipe after swipe': (l) => (i) => { const k = i % 20; if (k === 0) l.grab(); if (k < 10) l.move(0.08); if (k === 10) l.release(); },
    'shaking it': (l) => (i) => { if (i === 0) l.grab(); l.move(Math.sin(i / 4) * 0.2); },
    'held key': (l) => (i) => l.key(1, i > 0),
    'hammered key': (l) => (i) => l.key(i % 6 < 3 ? 1 : 0),
    'keys left and right': (l) => (i) => l.key(i % 12 < 6 ? 1 : -1, i % 6 !== 0),
    'swipe, then key': (l) => (i) => { if (i === 0) l.grab(); if (i < 8) l.move(0.08); if (i === 8) l.release(); if (i > 8) l.key(1, i > 9); },
  };
  for (const [name, make] of Object.entries(tries)) { const l = new Turn(0.02); const top = busiest(l, 4, make(l)); assert.ok(top <= TOP, `${name}: ${top.toFixed(1)}`); }
});
test('on a very large window the limit is lower', () => { const l = new Turn(0.02); l.resize(2560, 1440); l.grab(); const top = busiest(l, 3, () => l.move(0.1)); assert.ok(top <= 30, `${top}`); });
test('a held key turns it steadily', () => { const l = new Turn(0); const v = []; run(l, 2.5, (i) => { l.key(1, i > 0); if (i > 60) v.push(l.speed); }); assert.ok(Math.min(...v) > 0.35 && Math.max(...v) - Math.min(...v) < 0.12, `${Math.min(...v)} ${Math.max(...v)}`); });
test('a tapped key turns it a little', () => { const l = new Turn(0); l.key(1); l.key(0); run(l, 1.2); assert.ok(l.angle * DEG > 4 && l.angle * DEG < 25, `${l.angle * DEG}`); });
test('a flick carries on after the hand has gone', () => { const l = new Turn(0); swipe(l, 0.3, 0.12); const a = l.angle; run(l, 1); assert.ok((l.angle - a) * DEG > 5, `${(l.angle - a) * DEG}`); });
test('swipe, hold still, let go: it ends where the hand left it', () => {
  for (const [turn, s] of [[0.83, 0.4], [0.59, 0.2], [0.44, 0.25], [0.76, 0.3], [-0.83, 0.4], [0.2, 0.1]]) for (const still of [0.1, 0.2, 0.4]) { const l = new Turn(0); swipe(l, turn, s, still); run(l, 1); near(l.angle, turn, 5, `${turn} in ${s} s, still for ${still} s`); }
});
test('when the hand turns back, so does the glass, at once', () => { const l = new Turn(0); l.grab(); run(l, 0.3, () => l.move(0.06)); const a = l.angle; run(l, 0.1, () => l.move(-0.02)); assert.ok(l.angle < a, `${a} ${l.angle}`); });
test('a scroll that began under a thumb leaves it alone', () => { const l = new Turn(0); run(l, 6); const v = l.speed; l.grab(); l.cancel(); assert.equal(l.speed, v); });
test('it can be turned until the headline leaves, and not after', () => {
  for (const t of [0.05, 0.1, 0.2, 0.3, 0.35]) { const l = new Turn(0.02); l.scroll(t); const a = l.angle; l.grab(); run(l, 0.5, () => l.move(0.01)); near(l.angle - a, 0.3, 2, `at ${t}`); assert.ok(l.ours); }
  const l = new Turn(0.02); l.scroll(0.4); assert.ok(!l.ours); l.grab(); const a = l.angle; run(l, 0.5, () => l.move(0.01)); assert.equal(l.angle, a);
});
test('scrolling one way never turns it back, whatever the hand did before', () => {
  for (const d of [0, 0.65, -0.65, 0.2, -1.5]) for (const s of [0.6, 1.5, 4]) for (const pause of [0, 0.1, 0.5, 2]) {
    const l = new Turn(0.02); if (d) swipe(l, d); run(l, pause);
    let up = 0, down = 0, prev = l.angle;
    for (let i = 0; i < (s + 1) / DT; i++) { l.scroll(Math.min(1, (i * DT) / s)); l.step(DT); const e = l.angle - prev; prev = l.angle; if (l.t < 0.06) continue; if (e > 0) up += e; else down -= e; }
    assert.ok(Math.min(up, down) * DEG < 1.5, `flick ${d}, pause ${pause}, scroll in ${s} s: up ${(up * DEG).toFixed(1)}, down ${(down * DEG).toFixed(1)}`);
    if (d > 0.5 && pause === 0) assert.ok(up > down, 'a flick carries on the way it went');
  }
});
test('dragging while the page scrolls never makes it jump', () => { const l = new Turn(0.02); l.grab(); const top = run(l, 1.2, (i) => { l.move(0.008); l.scroll(Math.min(0.6, i / 120)); }); assert.ok(top / 60 < 3, `${top / 60} degrees in one frame`); });
test('turned by hand halfway, scrolling back up does not whirl it round', () => { for (const d of [0.3, -0.5]) { const l = new Turn(0.02); l.scroll(0.35); swipe(l, d, 0.2, 0.2); run(l, 1); const a = l.angle; for (let i = 35; i >= 0; i--) l.scroll(i / 100); assert.ok(Math.abs(l.angle - a) * DEG < 40, `${(l.angle - a) * DEG}`); } });
test('the panel faces you when the light is full, whatever came before', () => { for (const d of [0, 0.65, -0.65]) for (const at of [0, 0.3]) { const l = new Turn(0.02); l.scroll(at); if (d) swipe(l, d); for (let i = 0; i <= 90; i++) { l.scroll(at + (i / 90) * (0.68 - at)); l.step(DT); } run(l, 2); const off = ((l.angle % (Math.PI / 4)) + Math.PI / 4) % (Math.PI / 4); assert.ok(Math.min(off, Math.PI / 4 - off) < 0.005, `${off}`); } });
test('the same scroll position shows the same angle on the way back', () => { const l = new Turn(0.02); const seen = []; for (let i = 0; i <= 50; i++) { l.scroll(i / 50); l.step(DT); seen.push(l.angle); } for (let i = 50; i >= 4; i--) { l.scroll(i / 50); l.step(DT); assert.ok(Math.abs(l.angle - seen[i]) < 1e-6); } });
