import test from 'node:test';
import assert from 'node:assert/strict';
import { rhythmOf, partsOf, lampAt, runs } from '../src/scenes/rhythm.ts';
const names = Array.from({ length: 4000 }, (_, i) => `Business ${i} ${String.fromCodePoint(97 + (i % 26))}`);
test('the same name always gives the same rhythm, however it is typed', () => {
  assert.deepEqual(rhythmOf('Bakery Jansen'), rhythmOf('  bakery   JANSEN '));
  assert.deepEqual(rhythmOf('Café Olé'), rhythmOf('Cafe\u0301 Ole\u0301'));
});
test('it never flashes more than once in 1.4 seconds, also where the pattern starts again', () => {
  for (const n of names) {
    const r = rhythmOf(n), starts = []; let t = 0;
    for (let k = 0; k < 2; k++) for (const p of partsOf(r)) { if (p.lit) starts.push(t); t += p.s; }
    for (let i = 1; i < starts.length; i++) assert.ok(starts[i] - starts[i - 1] >= 1.399, n);
    assert.ok(Math.abs(t / 2 - r.length) < 1e-9);
  }
});
test('the parts can be said in one breath and the whole lasts 4 to 12 seconds', () => {
  for (const n of names) { const r = rhythmOf(n); assert.ok(runs(r.flashes).length <= 3); assert.ok(r.length >= 4 && r.length <= 12, `${n} ${r.length}`); }
});
test('names spread over many rhythms', () => {
  const seen = new Map(); for (const n of names) { const k = JSON.stringify(rhythmOf(n)); seen.set(k, (seen.get(k) ?? 0) + 1); }
  assert.ok(seen.size > 60, `${seen.size} rhythms`); assert.ok(Math.max(...seen.values()) < 4000 * 0.04, 'more than one name in 25 shares a rhythm');
  console.log(seen.size, 'rhythms');
});
test('no other name gets the flash of Faro, which is on the page before the visitor types', () => {
  const house = JSON.stringify(rhythmOf('Faro').flashes); assert.notEqual(JSON.stringify(rhythmOf('De Vries').flashes), house);
  for (const n of names) assert.notEqual(JSON.stringify(rhythmOf(n).flashes), house, n);
  assert.equal(JSON.stringify(rhythmOf(' FARO ').flashes), house);
});
test('the lamp starts dark, burns in a flash and is dark in the rest', () => {
  const r = rhythmOf('Faro'); assert.equal(lampAt(r, 0), 0); assert.equal(lampAt(r, 0.3), 1); assert.equal(lampAt(r, r.length - 0.1), 0);
});
