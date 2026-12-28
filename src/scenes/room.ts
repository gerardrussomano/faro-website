/**
 * The two pictures of the cheese shop's website have a fixed size. A visitor who sets wider letters or
 * lines needs more room than that, so then the photographs make way for the words.
 */
export function room() {
  for (const page of document.querySelectorAll<HTMLElement>('[data-page]')) {
    const words = [...page.querySelectorAll<HTMLElement>('p, h3, a')], goods = page.querySelector<HTMLElement>('.goods');
    const look = () => {
      page.classList.remove('tight');
      const edge = page.getBoundingClientRect(), floor = goods ? Math.min(edge.bottom, goods.getBoundingClientRect().top + goods.offsetHeight * 0.2) : edge.bottom;
      const out = words.some((w) => { const r = w.getBoundingClientRect(); return r.height > 0 && (r.bottom > floor + 1 || r.left + w.scrollWidth > edge.right + 1); });
      page.classList.toggle('tight', out);
    };
    const watch = new ResizeObserver(look);
    for (const w of words) watch.observe(w);
  }
}
