/**
 * The two pictures of the cheese shop's website have a fixed size. In a window of an odd shape, or for a visitor
 * who sets wider letters or lines, the words may need more room than that. Then the photographs get smaller, step
 * by step, until every word fits, and only when that is not enough they go. The large answers on the sheet of
 * scene 5 get smaller for the same reason.
 */
const SIZES = [1, 0.93, 0.86, 0.79, 0.72, 0.65, 0.58];
export function room() {
  for (const page of document.querySelectorAll<HTMLElement>('[data-page]')) {
    const words = [...page.querySelectorAll<HTMLElement>('p, h3, a')], goods = page.querySelector<HTMLElement>('.goods');
    const out = () => {
      const edge = page.getBoundingClientRect(), floor = goods ? Math.min(edge.bottom, goods.getBoundingClientRect().top + goods.offsetHeight * 0.2) : edge.bottom;
      return words.some((w) => { const r = w.getBoundingClientRect(); return r.height > 0 && (r.bottom > floor + 1 || r.left + w.scrollWidth > edge.right + 1); });
    };
    const look = () => {
      page.classList.remove('tight');
      const fits = page.querySelector('picture') ? SIZES.some((k) => { page.style.setProperty('--k', String(k)); return !out(); }) : !out();
      if (!fits) page.classList.add('tight');
    };
    const watch = new ResizeObserver(look);
    for (const w of words) watch.observe(w);
  }
}
