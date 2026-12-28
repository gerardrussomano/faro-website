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
/** The most it may turn in any second, in degrees. More could flash more than three times, see scripts/flashes.mjs. */
const SHAPES = [['wide', 1440, 900, 26], ['upright', 390, 844, 40], ['large', 2560, 1440, 19], ['large upright', 1080, 1800, 26]];
const lens = (shape, angle = 0) => { const l = new Turn(angle); l.resize(shape[1], shape[2]); return l; };
/** The speed in every frame, in degrees a second. */
const speeds = (l, s, each = () => {}) => { const v = []; for (let i = 0; i < Math.round(s / DT); i++) { const a = l.angle; each(i); l.step(DT); v.push(((l.angle - a) / DT) * DEG); } return v; };
const near = (a, b, deg, note = '') => assert.ok(Math.abs(a - b) * DEG < deg, `${note} ${(a * DEG).toFixed(1)} is not ${(b * DEG).toFixed(1)}`);

test('left alone it turns slowly, one way', () => { const l = new Turn(0.02); run(l, 8); const a = l.angle; run(l, 2); assert.ok(l.angle < a && (a - l.angle) * DEG < 8); });
test('once a visitor has turned it, it stays where they left it', () => { for (const by of [(l) => swipe(l, 0.4, 0.4, 0.2), (l) => swipe(l, 0.4), (l) => { l.key(1); run(l, 0.3); l.key(0); }]) { const l = new Turn(0); run(l, 4); by(l); run(l, 6); const a = l.angle; run(l, 10); near(l.angle, a, 0.05); } const l = new Turn(0); run(l, 4); l.grab(); l.cancel(); const a = l.angle; run(l, 2); assert.ok(l.angle < a - 0.05, 'a scroll under a thumb is not a turn'); });
test('it stays under a hand, also a quick one', () => { for (const shape of SHAPES) for (const s of [0.5, 0.2, 0.1]) { const l = lens(shape), far = shape[3] / DEG / 4; l.grab(); run(l, s, () => l.move((far / s) * DT)); near(l.angle, far, 0.5, `${shape[0]}, ${s} s`); } });
test('under a long push it grows heavier, and never stops or starts again', () => {
  for (const shape of SHAPES) for (const push of [40, 90, 200]) {
    const l = lens(shape); l.grab(); const v = speeds(l, 2.5, () => l.move((push / DEG) * DT));
    for (let i = 1; i < v.length; i++) assert.ok(v[i] < v[i - 1] + 0.5, `${shape[0]} at ${push}: ${v[i - 1].toFixed(1)} then ${v[i].toFixed(1)} in frame ${i}`);
    assert.ok(v.at(-1) > shape[3] * 0.45, `${v.at(-1)}`);
    for (let i = 1; i < v.length; i++) assert.ok(v[i] > v[i - 1] * 0.8 - 1, `${shape[0]} at ${push}: a jolt, ${v[i - 1].toFixed(1)} then ${v[i].toFixed(1)}`);
  }
});
test('nothing the visitor does turns it further in a second than is safe', () => {
  const tries = {
    'long swipe': (l) => (i) => { if (i === 0) l.grab(); if (i < 20) l.move(0.15); if (i === 20) l.release(); },
    'swipe after swipe': (l) => (i) => { const k = i % 20; if (k === 0) l.grab(); if (k < 10) l.move(0.08); if (k === 10) l.release(); },
    'shaking it': (l) => (i) => { if (i === 0) l.grab(); l.move(Math.sin(i / 4) * 0.2); },
    'held key': (l) => (i) => l.key(1, i > 0),
    'hammered key': (l) => (i) => l.key(i % 6 < 3 ? 1 : 0),
    'keys left and right': (l) => (i) => l.key(i % 12 < 6 ? 1 : -1, i % 6 !== 0),
    'swipe, then key': (l) => (i) => { if (i === 0) l.grab(); if (i < 8) l.move(0.08); if (i === 8) l.release(); if (i > 8) l.key(1, i > 9); },
    'a pause, then a swipe': (l) => (i) => { if (i === 90) l.grab(); if (i > 90 && i < 110) l.move(0.15); if (i === 110) l.release(); },
  };
  for (const shape of SHAPES) for (const [name, make] of Object.entries(tries)) { const l = lens(shape, 0.02); const top = busiest(l, 4, make(l)); assert.ok(top <= shape[3] + 0.1, `${shape[0]}, ${name}: ${top.toFixed(1)}`); }
});
test('a held key turns it steadily', () => { for (const shape of SHAPES) { const l = lens(shape), v = speeds(l, 4, (i) => l.key(1, i > 0)).slice(60); assert.ok(Math.min(...v) > shape[3] * 0.4 && Math.max(...v) - Math.min(...v) < 2, `${Math.min(...v)} ${Math.max(...v)}`); } });
test('a tapped key turns it a little', () => { const l = new Turn(0); l.key(1); l.key(0); run(l, 1.2); assert.ok(l.angle * DEG > 4 && l.angle * DEG < 25, `${l.angle * DEG}`); });
test('a flick carries on after the hand has gone, and only slows down', () => { for (const shape of SHAPES) for (const far of [0.1, 0.3, 0.8]) { const l = lens(shape); swipe(l, far, 0.12); const v = speeds(l, 1.5); assert.ok(v.slice(0, 60).reduce((a, b) => a + b, 0) * DT > 3, `${shape[0]} ${far}`); for (let i = 1; i < v.length; i++) assert.ok(v[i] < v[i - 1] + 0.01, `${shape[0]} ${far}: ${v[i - 1]} then ${v[i]}`); } });
test('swipe, hold still, let go: nothing moves any more', () => {
  // degrees asked, in seconds, still for so long: among them the swipes of the motion audit, up to 900 px
  for (const shape of SHAPES) for (const [far, s] of [[51, 0.5], [51, 0.3], [66, 0.7], [48, 0.4], [34, 0.2], [25, 0.25], [-51, 0.5], [12, 0.1]]) for (const still of [0.1, 0.15, 0.2, 0.3, 0.5]) {
    const l = lens(shape); swipe(l, far / DEG, s, still); const a = l.angle, v = speeds(l, 0.25), b = l.angle, note = `${shape[0]}, ${far} in ${s} s, still ${still} s`;
    near(b, a, 3.1, note); for (const w of v.slice(12)) assert.ok(Math.abs(w) < 3, `${note}: still ${w.toFixed(1)} a second after 0.2 s`);
    const later = speeds(l, 2); for (const w of later) assert.ok(Math.abs(w) < 3.3, `${note}: later ${w.toFixed(1)} a second`);
  }
});
test('while the hand holds still, so does the glass', () => { for (const shape of SHAPES) { const l = lens(shape); l.grab(); run(l, 0.4, () => l.move(0.04)); run(l, 0.25); const a = l.angle; run(l, 2); near(l.angle, a, 0.2); } });
test('when the hand turns back, so does the glass, at once', () => { const l = new Turn(0); l.grab(); run(l, 0.3, () => l.move(0.06)); const a = l.angle; run(l, 0.1, () => l.move(-0.02)); assert.ok(l.angle < a, `${a} ${l.angle}`); });
test('a scroll that began under a thumb leaves it alone', () => { const l = new Turn(0); run(l, 6); const v = l.speed; l.grab(); l.cancel(); assert.equal(l.speed, v); });
test('it can be turned until the headline leaves, and not after', () => {
  for (const shape of SHAPES) for (const t of [0.05, 0.1, 0.2, 0.3, 0.35]) { const l = lens(shape, 0.02); l.scroll(t); run(l, 1.5); const a = l.angle; l.grab(); run(l, 0.4, () => l.move(0.15 / 24)); near(l.angle - a, 0.15, 2, `${shape[0]} at ${t}`); assert.ok(l.ours); }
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
test('whatever was scrolled before, it answers a hand or a key at once', () => {
  for (const shape of SHAPES) for (const s of [0.05, 0.3, 0.6, 1.2]) for (const wait of [0, 0.15, 0.4]) for (const by of ['hand', 'key']) {
    const l = lens(shape, 0.02), note = `${shape[0]}, back at the top in ${s} s, ${by} after ${wait} s`;
    for (let i = 0; i <= 60; i++) l.scroll(i / 60); run(l, 2);
    const n = Math.round(s / DT); for (let i = 1; i <= n; i++) { l.scroll(1 - i / n); l.step(DT); } run(l, wait);
    const a = l.angle; if (by === 'hand') l.grab(); const go = (i) => (by === 'hand' ? l.move((60 / DEG) * DT) : l.key(1, i > 0));
    run(l, 0.05, go); if (by === 'hand') assert.ok((l.angle - a) * DEG > 0.3, `${note}: ${((l.angle - a) * DEG).toFixed(2)} in 50 ms`);
    run(l, 0.45, go); assert.ok((l.angle - a) * DEG > shape[3] * (by === 'hand' ? 0.24 : 0.12), `${note}: ${((l.angle - a) * DEG).toFixed(1)} in half a second`);
  }
});
test('while a hand turns it one way, the scroll never turns it the other way', () => {
  for (const shape of SHAPES) for (const way of [1, -1]) for (const speed of [4, 12, 40]) for (const to of [0.35, 0.2]) for (const s of [0.6, 1.2, 3]) for (const wheel of [1, 6]) {
    const l = lens(shape, 0.02); run(l, 0.5); l.grab(); let worst = 0; const n = Math.round(s / DT);
    for (let i = 1; i <= n; i++) {
      const was = l.angle; l.move(way * (speed / DEG) * DT); if (i % wheel === 0) l.scroll((to * i) / n); l.step(DT);
      worst = Math.max(worst, -(l.angle - was) * way * DEG);
    }
    assert.ok(worst < 0.02, `${shape[0]}, hand ${way * speed} degrees a second, scroll to ${to} in ${s} s, wheel every ${wheel}: ${worst.toFixed(2)} back in one frame`);
  }
});
test('dragging while the page scrolls never makes it jump', () => { const l = new Turn(0.02); l.grab(); const top = run(l, 1.2, (i) => { l.move(0.008); l.scroll(Math.min(0.6, i / 120)); }); assert.ok(top / 60 < 3, `${top / 60} degrees in one frame`); });
test('turned by hand halfway, scrolling back up does not whirl it round', () => { for (const d of [0.3, -0.5]) { const l = new Turn(0.02); l.scroll(0.35); swipe(l, d, 0.2, 0.2); run(l, 1); const a = l.angle; for (let i = 35; i >= 0; i--) l.scroll(i / 100); assert.ok(Math.abs(l.angle - a) * DEG < 40, `${(l.angle - a) * DEG}`); } });
test('the panel faces you when the light is full, whatever came before', () => { for (const d of [0, 0.65, -0.65]) for (const at of [0, 0.3]) { const l = new Turn(0.02); l.scroll(at); if (d) swipe(l, d); for (let i = 0; i <= 90; i++) { l.scroll(at + (i / 90) * (0.68 - at)); l.step(DT); } run(l, 2); const off = ((l.angle % (Math.PI / 4)) + Math.PI / 4) % (Math.PI / 4); assert.ok(Math.min(off, Math.PI / 4 - off) < 0.005, `${off}`); } });
test('the same scroll position shows the same angle on the way back', () => { const l = new Turn(0.02); const seen = []; for (let i = 0; i <= 50; i++) { l.scroll(i / 50); l.step(DT); seen.push(l.angle); } for (let i = 50; i >= 4; i--) { l.scroll(i / 50); l.step(DT); assert.ok(Math.abs(l.angle - seen[i]) < 1e-6); } });
