import { calm, gsap, heavy } from '../motion/time';
import { en } from '../content/en';
import { day, euro, shop } from '../content/example';
import { LOW, Till, weight, type Order } from './till';

/** Scene 4. The visitor orders at the front, and the owner's side changes by itself. The till decides, this draws. */
export function counter() {
  const t = en.counter, box = document.querySelector<HTMLElement>('[data-box]')!, $ = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!;
  const till = new Till([...shop.cheeses], new Map(Object.entries(day.stock)), day.orders.map((o) => ({ ...o, lines: o.lines.map(([id, g]) => [id, g] as [string, number]) })), day.count, day.cents);
  const name = (id: string) => shop.cheeses.find((c) => c.id === id)!.name, list = (o: [string, number][]) => o.map(([id, g]) => `${weight(g)} ${name(id)}`.replace(/ /g, '\u00a0')).join(', ');
  const owner = $('.back'), room = $('.room'), above = () => box.style.setProperty('--above', `${room.offsetTop}px`); new ResizeObserver(above).observe(owner);
  // On a phone the owner's side is held by its foot. Whoever tabs back into it from below would find the button under the header.
  owner.addEventListener('focusin', (e) => requestAnimationFrame(() => {
    const b = e.target as HTMLElement; if (!b.matches(':focus-visible')) return;
    const head = document.querySelector('[data-top]')!.getBoundingClientRect().bottom + 10, r = b.getBoundingClientRect(), side = owner.getBoundingClientRect(), rests = box.querySelector('.front')!.getBoundingClientRect().bottom;
    if (r.top < head) scrollBy({ top: (getComputedStyle(box).display === 'block' ? rests - side.top : 0) + r.top - head, behavior: 'instant' });
  }));
  const says = $('[data-says]'), place = $<HTMLButtonElement>('[data-place]'), empty = $<HTMLButtonElement>('[data-empty]'), orders = $('[data-orders]'), news = document.querySelector<HTMLElement>('[data-news]')!;
  let mine: Order | null = null, onItsWay: gsap.core.Tween | null = null; // the visitor's last order, and the slip that is still crossing

  const inAll = () => t.inBasket.replace('{w}', weight([...till.basket.values()].reduce((a, b) => a + b, 0))).replace('{sum}', euro(till.sum / 100));
  /** The customer's side. */
  const front = () => {
    for (const c of shop.cheeses) {
      const b = $<HTMLButtonElement>(`[data-add="${c.id}"]`), had = till.basket.get(c.id) ?? 0, gone = till.left(c.id) < 250;
      b.classList.toggle('has', had > 0); b.setAttribute('aria-disabled', String(gone)); b.querySelector<HTMLElement>('[data-more]')!.hidden = gone;
      b.querySelector('[data-price]')!.textContent = had ? t.added.replace('{w}', weight(had)) : gone ? t.soldOut : `${shop.weight}, ${euro(c.price)}`;
    }
    const some = till.basket.size > 0, done = !some && mine;
    says.textContent = some ? inAll() : done ? (mine!.state === 'cutting' ? t.placed : t.isReady).replace('{n}', String(mine!.n)) : t.hint;
    place.disabled = !some; empty.hidden = !some;
  };
  /** The owner's side. */
  const back = () => {
    $('[data-total]').textContent = euro(till.cents / 100); $('[data-total]').classList.toggle('moved', till.change.cents > 0); const open = till.orders.filter((o) => o.state === 'cutting');
    $('[data-count]').textContent = t.orders.replace('{n}', String(till.count)) + (open.length ? t.cutting.replace('{n}', String(open.length)) : '');
    // What still has to be cut stays in sight.
    orders.replaceChildren(...[...open, ...till.orders.filter((o) => o.state !== 'cutting')].slice(0, 3).map((o) => {
      const li = $<HTMLTemplateElement>('[data-row]').content.firstElementChild!.cloneNode(true) as HTMLElement, state = li.querySelector('.state')!; li.dataset.n = String(o.n); li.toggleAttribute('data-open', o.state === 'cutting');
      li.querySelector('b')!.textContent = t.order.replace('{n}', String(o.n)); const what = li.querySelector('p span')!, all = document.createElement('span'); all.textContent = list(o.lines); if (o.lines.length > 2) { const short = all.cloneNode() as HTMLElement; short.textContent = t.many.replace('{names}', o.lines.map(([id]) => name(id).replace(/ /g, '\u00a0')).join(', ')).replace('{w}', weight(o.lines.reduce((a, [, g]) => a + g, 0))); short.dataset.short = all.dataset.all = ''; what.append(all, short); } else what.append(all); // on a phone there is no room for every weight
      li.querySelector('.cents')!.textContent = euro(o.cents / 100);
      if (o.state === 'cutting') { const b = document.createElement('button'); b.type = 'button'; b.dataset.ready = String(o.n); b.textContent = t.ready; b.setAttribute('aria-label', `${t.ready}: ${t.order.replace('{n}', String(o.n))}`); state.append(b); } else state.textContent = t.states[o.state];
      return li;
    }));
    for (const c of shop.cheeses) {
      const li = $(`[data-stock="${c.id}"]`), g = till.stock.get(c.id)!, moved = till.change.stock.has(c.id);
      li.querySelector('[data-left]')!.textContent = g ? weight(g) : t.none; li.classList.toggle('moved', moved); li.classList.toggle('low', g < LOW);
      li.querySelector<HTMLElement>('.bar i')!.style.transform = `scaleX(${Math.min(1, g / 6000)})`; li.querySelector<HTMLElement>('[data-fetch]')!.hidden = g >= LOW;
    }
  };
  /** Carries the order across the counter, then lets the owner's side know. */
  const send = (o: Order) => {
    const arrive = () => { onItsWay = null; back(); news.textContent = t.arrived.replace('{n}', String(o.n)).replace('{stock}', o.lines.map(([id]) => `${till.stock.get(id) ? weight(till.stock.get(id)!) : t.no} ${name(id)}`).join(', ')).replace('{total}', euro(till.cents / 100)); };
    if (calm.matches) return arrive();
    const slip = document.createElement('p'); slip.className = 'docket'; slip.textContent = `${t.order.replace('{n}', String(o.n))}: ${euro(o.cents / 100)}`; slip.setAttribute('aria-hidden', 'true'); box.append(slip);
    const at = box.getBoundingClientRect(), from = place.getBoundingClientRect(), to = orders.getBoundingClientRect();
    onItsWay = gsap.fromTo(slip, { x: from.left - at.left, y: from.top - at.top }, { x: to.left - at.left, y: to.top - at.top + 6, duration: 0.95, ease: heavy, onComplete: () => { slip.remove(); arrive(); } });
  };

  box.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button'); if (!b) return;
    if (b.dataset.add) { if (till.add(b.dataset.add)) front(); else if (till.basket.has(b.dataset.add)) says.textContent = `${t.last}. ${inAll()}`; }
    else if (b === empty) { till.empty(); front(); place.focus(); $('[data-add]').focus({ preventScroll: true }); }
    else if (b === place) { onItsWay?.progress(1); const o = till.place(); if (o) { mine = o; front(); send(o); $('[data-add]').focus({ preventScroll: true }); } }
    else if (b.dataset.ready) { const n = Number(b.dataset.ready); till.ready(n); till.change = { stock: new Map(), cents: 0 }; back(); front(); news.textContent = t.isReady.replace('{n}', String(n)); (orders.querySelector<HTMLElement>('button') ?? orders).focus({ preventScroll: true }); }
    else if ('fetch' in b.dataset) { const row = b.closest<HTMLElement>('[data-stock]')!; till.restock(row.dataset.stock!); back(); front(); row.focus({ preventScroll: true }); news.textContent = t.fetched.replace('{cheese}', name(row.dataset.stock!)).replace('{w}', weight(till.stock.get(row.dataset.stock!)!)); }
  });
  front(); back();
}
