import test from 'node:test';
import assert from 'node:assert/strict';
import { letter } from '../src/scenes/letter.ts';
const read = (href) => { const u = new URL(href); return { to: u.pathname, subject: u.searchParams.get('subject'), body: u.searchParams.get('body'), keys: [...u.searchParams.keys()] }; };
test('the email carries every answer, and leaves out what was not filled in', () => {
  const l = letter('a@b.nl', 'Intake for Zoë', [['Name', ' Zoë '], ['Open', '  '], ['Sells', 'bread\nand cake']]);
  assert.equal(l.text, 'Name\nZoë\n\nSells\nbread\nand cake');
  assert.deepEqual(read(l.href), { to: 'a@b.nl', subject: 'Intake for Zoë', body: 'Name\r\nZoë\r\n\r\nSells\r\nbread\r\nand cake', keys: ['subject', 'body'] });
});
test('nothing typed can add a reader, a heading or another field to the email', () => {
  const l = letter('a@b.nl', 'Intake for x&cc=evil@x.nl\r\nBcc: evil@x.nl', [['Name', '&bcc=evil@x.nl#?subject=other']]), m = read(l.href);
  assert.deepEqual(m.keys, ['subject', 'body']); assert.equal(m.to, 'a@b.nl'); assert.ok(!/[\r\n]/.test(m.subject)); assert.equal(m.body, 'Name\r\n&bcc=evil@x.nl#?subject=other');
});
test('plus signs, percent signs, emoji and half an emoji survive', () => {
  assert.equal(new URLSearchParams(letter('a@b.nl', 's', [['q', '1+1 100% 🧀\ud83e']]).href.split('?')[1]).get('body'), 'q\r\n1+1 100% 🧀');
});
