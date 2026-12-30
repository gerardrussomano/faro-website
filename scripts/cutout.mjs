/**
 * Cuts the lens out of the two wide morning photographs, so that the drawn sky and sea can run right up to it.
 * The backdrop differs only from top to bottom. In each row the lens is everything between the first and the last
 * pixel that is not backdrop. Run after scripts/stills.mjs:  node scripts/cutout.mjs
 */
import sharp from 'sharp';
const dir = new URL('../src/assets/stills/', import.meta.url).pathname, names = ['noon-off-wide', 'noon-on-wide'];
const shots = await Promise.all(names.map((n) => sharp(`${dir}${n}.png`).removeAlpha().raw().toBuffer({ resolveWithObject: true })));
const { width: W, height: H } = shots[0].info, from = Math.round(W * 0.6), to = Math.round(W * 0.93), LIMIT = 9;
const mask = Buffer.alloc(W * H);
let edges = [];
for (let y = 0; y < H; y++) {
  let a = Infinity, b = -1;
  for (const { data } of shots.slice(0, 1)) {
    const at = (x, c) => data[(y * W + x) * 3 + c], ground = (x) => [0, 1, 2].map((c) => { const l = at(from, c), r = at(to, c); return l + ((r - l) * (x - from)) / (to - from); });
    const other = (x) => { const g = ground(x); return g.some((v, c) => Math.abs(at(x, c) - v) > LIMIT); };
    for (let x = from; x < to; x++) if (other(x) && other(x + 1)) { a = Math.min(a, x); break; }
    for (let x = to; x > from; x--) if (other(x) && other(x - 1)) { b = Math.max(b, x); break; }
  }
  edges.push(b > a ? [a, b] : null);
}
for (let y = 0; y < H; y++) if (edges[y]) mask.fill(255, y * W + edges[y][0], y * W + edges[y][1] + 1);
const soft = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).blur(0.6).extractChannel(0).raw().toBuffer();
for (const [i, n] of names.entries()) await sharp(shots[i].data, { raw: { width: W, height: H, channels: 3 } }).joinChannel(soft, { raw: { width: W, height: H, channels: 1 } }).png({ compressionLevel: 9 }).toFile(`${dir}${n.replace('wide', 'cut')}.png`);
const rows = edges.map((e, y) => [y, e]).filter(([, e]) => e); console.log(`${W}x${H}, lens from row ${rows[0][0]} to ${rows.at(-1)[0]}, between ${Math.min(...rows.map(([, e]) => e[0]))} and ${Math.max(...rows.map(([, e]) => e[1]))}, rows without: ${edges.slice(rows[0][0]).filter((e) => !e).length}`);
