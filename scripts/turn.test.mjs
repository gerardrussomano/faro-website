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
const flick = (l, total, s = 0.12) => { l.grab(); const top = run(l, s, () => l.move(total / Math.round(s / DT))); l.release(); return top; };

test('left alone it turns slowly, one way', () => { const l = new Turn(0.02); run(l, 8); const a = l.angle; run(l, 2); assert.ok(l.angle < a && (a - l.angle) * DEG < 8); });
test('it stays under a hand that moves at a normal pace', () => { const l = new Turn(0); l.grab(); run(l, 0.5, () => l.move(0.01)); assert.ok(Math.abs(l.angle - 0.3) < 0.011, `${l.angle}`); });
test('no hand is fast enough to make it strobe', () => { for (const d of [0.65, -0.65, 5]) { const l = new Turn(0); const top = Math.max(flick(l, d), run(l, 3)); assert.ok(top <= 90, `${top}`); } });
test('a held key turns it steadily and never past the limit', () => { const l = new Turn(0); let v = []; l.key(1); run(l, 0.9, () => { l.key(1, true); v.push(l.speed); }); assert.ok(Math.max(...v) * DEG <= 60, `${Math.max(...v) * DEG}`); l.key(0); assert.ok(run(l, 3) <= 60); });
test('a tapped key turns it a little', () => { const l = new Turn(0); l.key(1); l.key(0); run(l, 1.2); assert.ok(l.angle * DEG > 4 && l.angle * DEG < 25, `${l.angle * DEG}`); });
test('held still and let go, it stays', () => { for (const pause of [0.1, 0.4]) { const l = new Turn(0); l.grab(); run(l, 0.2, () => l.move(0.015)); run(l, pause); l.release(); const a = l.angle; run(l, 0.5); assert.ok(Math.abs(l.angle - a) * DEG < 1, `${(l.angle - a) * DEG}`); } });
test('a scroll that began under a thumb leaves it alone', () => { const l = new Turn(0); run(l, 6); const v = l.speed; l.grab(); l.cancel(); assert.equal(l.speed, v); });
test('it can be turned until the headline leaves, and not after', () => {
  for (const t of [0.05, 0.1, 0.2, 0.3, 0.35]) { const l = new Turn(0.02); l.scroll(t); const a = l.angle; l.grab(); run(l, 0.5, () => l.move(0.01)); assert.ok(Math.abs(l.angle - a - 0.3) < 0.012, `at ${t}: ${l.angle - a}`); assert.ok(l.ours); }
  const l = new Turn(0.02); l.scroll(0.4); assert.ok(!l.ours); l.grab(); const a = l.angle; run(l, 0.5, () => l.move(0.01)); assert.equal(l.angle, a);
});
test('scrolling one way never turns it back, whatever the hand did before', () => {
  for (const d of [0, 0.65, -0.65, 0.2, -1.5]) for (const s of [0.6, 1.5, 4]) for (const pause of [0, 0.1, 0.5, 2]) {
    let up = 0, down = 0;
    const m = new Turn(0.02); if (d) flick(m, d); run(m, pause); let prev = m.angle, way = 0;
    for (let i = 0; i < (s + 1) / DT; i++) { m.scroll(Math.min(1, (i * DT) / s)); m.step(DT); const e = m.angle - prev; prev = m.angle; if (m.t < 0.06) continue; if (e > 0) up += e; else down -= e; }
    assert.ok(Math.min(up, down) * DEG < 1.5, `flick ${d}, pause ${pause}, scroll in ${s} s: up ${(up * DEG).toFixed(1)}, down ${(down * DEG).toFixed(1)}`);
    if (d > 0.5 && pause === 0) assert.ok(up > down, 'a flick carries on the way it went');
  }
});
test('dragging while the page scrolls never makes it jump', () => { const l = new Turn(0.02); l.grab(); const top = run(l, 1.2, (i) => { l.move(0.008); l.scroll(Math.min(0.6, i / 120)); }); assert.ok(top / 60 < 3, `${top / 60} degrees in one frame`); });
test('the panel faces you when the light is full, whatever came before', () => { for (const d of [0, 0.65, -0.65]) { const l = new Turn(0.02); if (d) flick(l, d); for (let i = 0; i <= 90; i++) { l.scroll((i / 90) * 0.68); l.step(DT); } run(l, 2); const off = ((l.angle % (Math.PI / 4)) + Math.PI / 4) % (Math.PI / 4); assert.ok(Math.min(off, Math.PI / 4 - off) < 0.005, `${off}`); } });
test('the same scroll position shows the same angle on the way back', () => { const l = new Turn(0.02); const seen = []; for (let i = 0; i <= 50; i++) { l.scroll(i / 50); l.step(DT); seen.push(l.angle); } for (let i = 50; i >= 4; i--) { l.scroll(i / 50); l.step(DT); assert.ok(Math.abs(l.angle - seen[i]) < 1e-6); } });
