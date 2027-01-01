/**
 * The two pictures of the cheese shop's website have a fixed size. In a window of an odd shape, or for a visitor
 * who sets wider letters or lines, the words may need more room than that. Then the photographs get smaller, step
 * by step, until every word fits, and only when that is not enough they go. The large answers on the sheet of
 * scene 5 get smaller for the same reason.
 */
/** How much air there is above each of the six cheeses in its own photograph, as a part of its height. */
const AIR = [0.2, 0.03, 0.3, 0.19, 0.35, 0.2];
const SIZES = [1, 0.93, 0.86, 0.79, 0.72, 0.65, 0.58, 0.5, 0.42];
export function room() {
  for (const page of document.querySelectorAll<HTMLElement>('[data-page]')) {
    const words = [...page.querySelectorAll<HTMLElement>('p, h3, a')], goods = page.querySelector<HTMLElement>('.goods');
    const shown = [...page.querySelectorAll<HTMLElement>('li img')], above = [...page.querySelectorAll<HTMLElement>('h3 span, .info a')];
    // A cheese may stand beside the headline, but not in front of its letters.
    const hides = () => {
      const text = document.createRange(), lines = above.flatMap((e) => { if (e.matches('a')) return [e.getBoundingClientRect()]; text.selectNodeContents(e); return [...text.getClientRects()]; });
      return shown.some((img, i) => { const r = img.getBoundingClientRect(), top = r.top + r.height * AIR[i]! , left = r.left + r.width * 0.2, right = r.right - r.width * 0.1; return r.height > 0 && lines.some((l) => l.right > left && l.left < right && l.bottom - l.height * 0.16 > top); });
    };
    const out = () => {
      const edge = page.getBoundingClientRect(), floor = goods ? Math.min(edge.bottom, goods.getBoundingClientRect().top + goods.offsetHeight * 0.2) : edge.bottom;
      return words.some((w) => { const r = w.getBoundingClientRect(); return r.height > 0 && (r.bottom > floor + 1 || r.left + w.scrollWidth > edge.right + 1); });
    };
    const look = () => {
      page.classList.remove('tight');
      const fits = page.querySelector('picture') ? SIZES.some((k) => { page.style.setProperty('--k', String(k)); return !out() && !hides(); }) : !out();
      if (!fits && out()) page.classList.add('tight'); // a cheese in front of a letter is no reason to take them all away
    };
    const watch = new ResizeObserver(look);
    for (const w of words) watch.observe(w);
  }
}
