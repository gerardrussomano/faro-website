import test from 'node:test';
import assert from 'node:assert/strict';
import { Till, weight } from '../src/scenes/till.ts';
const make = () => new Till([{ id: 'gouda', price: 7.4 }, { id: 'blue', price: 7.9 }], new Map([['gouda', 1000], ['blue', 500]]), [{ n: 12, lines: [['blue', 250]], cents: 790, state: 'ready' }], 12, 17190);
test('an order lowers the stock and raises the total by the same cheese', () => {
  const t = make(); t.add('gouda'); t.add('gouda'); t.add('blue'); assert.equal(t.sum, 2270);
  const o = t.place(); assert.equal(o.n, 13); assert.equal(o.cents, 2270); assert.equal(t.cents, 19460); assert.equal(t.count, 13);
  assert.equal(t.stock.get('gouda'), 500); assert.equal(t.stock.get('blue'), 250); assert.equal(t.basket.size, 0); assert.equal(t.orders[0], o);
  assert.deepEqual([...t.change.stock], [['gouda', -500], ['blue', -250]]);
});
test('nobody can order more than there is', () => {
  const t = make(); assert.ok(t.add('blue')); assert.ok(t.add('blue')); assert.equal(t.add('blue'), false); t.place(); assert.equal(t.add('blue'), false); assert.equal(t.stock.get('blue'), 0);
  t.restock('blue'); assert.equal(t.stock.get('blue'), 3000); assert.ok(t.add('blue'));
});
test('an empty basket is not an order', () => { const t = make(); assert.equal(t.place(), null); assert.equal(t.count, 12); t.add('gouda'); t.empty(); assert.equal(t.place(), null); });
test('only an order that is being cut becomes ready', () => { const t = make(); t.add('gouda'); const o = t.place(); t.ready(o.n); assert.equal(o.state, 'ready'); t.orders[1].state = 'collected'; t.ready(12); assert.equal(t.orders[1].state, 'collected'); });
test('money stays exact over many orders', () => { const t = make(); t.stock.set('gouda', 1e6); for (let i = 0; i < 333; i++) { t.add('gouda'); t.place(); } assert.equal(t.cents, 17190 + 333 * 740); });
test('weights read as people say them', () => { assert.equal(weight(750), '750\u00a0g'); assert.equal(weight(4500), '4.5\u00a0kg'); assert.equal(weight(3000), '3\u00a0kg'); });
