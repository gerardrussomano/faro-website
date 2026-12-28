/**
 * A name's own flash. Lighthouses are told apart by a pattern of long and short flashes that repeats;
 * the letters of a name pick one here. The same name always gives the same pattern.
 */
export const SHORT = 0.5, LONG = 1.8, GAP = 0.9; // seconds. So never more than one flash in 1.4 seconds.
export interface Rhythm { flashes: boolean[]; rest: number; length: number } // true is a long one; the rest is the dark at the end

/** Every pattern of two to five flashes that can be said in one breath. */
const PATTERNS: boolean[][] = [];
for (let n = 2; n <= 5; n++) for (let bits = 0; bits < 1 << n; bits++) {
  const p = Array.from({ length: n }, (_, i) => !!(bits & (1 << i)));
  if (runs(p).length <= 3 && p.filter(Boolean).length <= 2) PATTERNS.push(p);
}
/** Neighbouring flashes of the same length, counted: two short, one long. */
export function runs(p: boolean[]) {
  const out: { long: boolean; n: number }[] = [];
  for (const long of p) { const last = out.at(-1); if (last?.long === long) last.n++; else out.push({ long, n: 1 }); }
  return out;
}
export const tidy = (name: string) => name.normalize('NFKC').replace(/\s+/g, ' ').trim();
/** The flash of Faro stands on the page before anybody types. A visitor whose name would get the same one gets it the other way round, so that something changes. */
const HOUSE = 'faro';
export function rhythmOf(name: string): Rhythm {
  const own = pick(name), same = tidy(name).toLowerCase() !== HOUSE && String(own.flashes) === String(pick(HOUSE).flashes);
  return same ? { ...own, flashes: [...own.flashes].reverse() } : own;
}
function pick(name: string): Rhythm {
  let h = 0x811c9dc5;
  for (const c of tidy(name).toLowerCase()) { h ^= c.codePointAt(0)!; h = Math.imul(h, 0x01000193) >>> 0; }
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d) >>> 0; h = (h ^ (h >>> 12)) >>> 0;
  const flashes = PATTERNS[h % PATTERNS.length], busy = flashes.reduce((t, long) => t + (long ? LONG : SHORT) + GAP, -GAP);
  const rest = busy > 7 ? 3 : 3 + (Math.floor(h / PATTERNS.length) % 3); // whole seconds of dark, so it can be said
  return { flashes, rest, length: busy + rest };
}
/** The parts in order, each with its length in seconds, starting with the first flash. */
export const partsOf = (r: Rhythm) => r.flashes.flatMap((long, i) => [{ lit: true, s: long ? LONG : SHORT }, { lit: false, s: i < r.flashes.length - 1 ? GAP : r.rest }]);
/** How bright the lamp is at a moment. A lamp takes a moment to catch and longer to cool. */
export function lampAt(r: Rhythm, time: number) {
  let t = time % r.length;
  for (const { lit, s } of partsOf(r)) {
    if (t < s) return lit ? Math.min(1, t / 0.12) : Math.max(0, 1 - t / 0.42) ** 1.6;
    t -= s;
  }
  return 0;
}
