/**
 * Sets a name as large as its box allows. Tries every way to break it over at most data-fit lines and
 * keeps the largest. With data-fit-each, every line gets its own size, so all of them fill the width.
 * With data-deep, a line with a tail (g, j, p) gets that much more room, all of it below the line. Lines of one
 * size then all get it, so that they stay evenly spaced.
 * With data-foot the last line does too, for a name that stands on something.
 * With data-fit-snug the box then closes around the name.
 */
const SMALL = /^(.{1,2}|and|the|und|der|die|das|den|von|van|het|een|les|los|las|del|dal)$/iu;
export function fit(box: HTMLElement, text: string) {
  box.style.height = ''; const W = box.clientWidth, H = box.clientHeight, most = Number(box.dataset.fit) || 1, lead = Number(box.dataset.lead) || 1, each = 'fitEach' in box.dataset, deep = Number(box.dataset.deep) || 0, foot = 'foot' in box.dataset;
  if (!W || !H) return;
  const words = text.split(' ').reduce<string[]>((all, w) => { // "&", "de" and "the" stay with the word after them
    const last = all.at(-1); if (last !== undefined && SMALL.test(last.split(' ').at(-1)!)) all[all.length - 1] = `${last} ${w}`; else all.push(w); return all;
  }, []);
  const probe = document.createElement('span'); probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-size:100px;line-height:1';
  box.replaceChildren(probe);
  const known = new Map<string, number>();
  const TAIL = /[gjpqyQşţç,;]/, below = (lines: string[], i: number) => (deep && (i < lines.length - 1 || foot) && (each ? TAIL.test(lines[i]!) : (i < lines.length - 1 ? lines.slice(0, -1) : [lines[i]!]).some((l) => TAIL.test(l))) ? deep : 0), high = (lines: string[], i: number) => lead + below(lines, i);
  const width = (line: string) => { let w = known.get(line); if (w === undefined) { probe.textContent = line; known.set(line, (w = Math.max(1, probe.getBoundingClientRect().width))); } return w; };
  let best: { lines: string[]; sizes: number[]; score: number } | null = null;
  const weigh = (lines: string[]) => {
    let sizes = lines.map((l) => (W / width(l)) * 100);
    if (!each) sizes = sizes.map(() => Math.min(...sizes));
    const tall = sizes.reduce((s, z, i) => s + z * high(lines, i), 0); if (tall > H) sizes = sizes.map((z) => (z * H) / tall);
    const score = each ? sizes.reduce((s, z) => s + z, 0) * (Math.min(...sizes) / Math.max(...sizes)) ** 0.8 : sizes[0] * (1 - 0.02 * lines.length);
    if (!best || score > best.score * 1.001) best = { lines, sizes, score };
  };
  const split = (from: number, lines: string[]) => { // every way to break the words into lines
    if (from === words.length) return weigh(lines);
    if (lines.length === most) return;
    const last = lines.length === most - 1;
    for (let to = last ? words.length : from + 1; to <= words.length; to++) split(to, [...lines, words.slice(from, to).join(' ')]);
  };
  split(0, []);
  if ('fitSnug' in box.dataset) box.style.height = `${best!.sizes.reduce((s, z, i) => s + z * high(best!.lines, i), 0)}px`;
  box.replaceChildren(...best!.lines.map((l, i) => { const s = document.createElement('span'); s.textContent = l; s.style.cssText = `display:block;white-space:nowrap;font-size:${(best!.sizes[i] * 0.995).toFixed(2)}px;line-height:${lead};padding-bottom:${below(best!.lines, i)}em`; return s; }));
}
