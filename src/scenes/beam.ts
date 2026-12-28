/** How far the beam must turn to cross a whole page: the largest and the smallest angle, seen from the lamp. See styles/beam.css. */
export function spread(page: HTMLElement, before: number, after: number): [number, number] {
  const w = page.clientWidth, h = page.clientHeight, css = getComputedStyle(page);
  const of = (v: string, size: number) => (parseFloat(css.getPropertyValue(v)) / 100) * size;
  const x = of('--lx', w), y = of('--ly', h); // where the lamp stands
  const to = [[0, 0], [w, 0], [0, h], [w, h]].map(([a, b]) => 90 + (Math.atan2(b - y, a - x) * 180) / Math.PI);
  return [Math.max(...to) + before, Math.min(...to) - after];
}
export const aim = (lit: Iterable<HTMLElement>, angle: number) => { for (const e of lit) e.style.setProperty('--a', `${angle.toFixed(3)}deg`); };
