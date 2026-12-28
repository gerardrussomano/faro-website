/**
 * The till of the example shop: what is in the basket, what was ordered, what is left.
 * No page in here, so it can be tested: node --test scripts/till.test.mjs
 */
export const PIECE = 250; // grams, the smallest piece the shop cuts
export const LOW = 500; // grams; below this the owner is told
export const WHEEL = 3000; // grams in a new wheel
export type State = 'cutting' | 'ready' | 'collected';
export interface Order { n: number; lines: [id: string, grams: number][]; cents: number; state: State }
export interface Goods { id: string; price: number } // euros for one piece

export class Till {
  basket = new Map<string, number>(); // grams
  /** What the last thing that happened did to the stock, in grams, and to the total, in cents. */
  change = { stock: new Map<string, number>(), cents: 0 };
  goods: Goods[]; stock: Map<string, number>; orders: Order[]; count: number; cents: number;
  constructor(goods: Goods[], stock: Map<string, number>, orders: Order[], count: number, cents: number) { this.goods = goods; this.stock = stock; this.orders = orders; this.count = count; this.cents = cents; }

  private price(id: string) { return Math.round(this.goods.find((g) => g.id === id)!.price * 100); }
  left(id: string) { return this.stock.get(id)! - (this.basket.get(id) ?? 0); }
  get sum() { return [...this.basket].reduce((s, [id, g]) => s + (g / PIECE) * this.price(id), 0); }

  /** Puts one more piece in the basket. False when there is none left. */
  add(id: string) {
    if (this.left(id) < PIECE) return false;
    this.basket.set(id, (this.basket.get(id) ?? 0) + PIECE); return true;
  }
  empty() { this.basket.clear(); }
  /** The customer orders: everything on the owner's side follows from this. */
  place(): Order | null {
    if (!this.basket.size) return null;
    const order: Order = { n: Math.max(0, ...this.orders.map((o) => o.n)) + 1, lines: [...this.basket], cents: this.sum, state: 'cutting' };
    this.change = { stock: new Map(order.lines.map(([id, g]) => [id, -g])), cents: order.cents };
    for (const [id, g] of order.lines) this.stock.set(id, this.stock.get(id)! - g);
    this.orders.unshift(order); this.count++; this.cents += order.cents; this.basket.clear();
    return order;
  }
  ready(n: number) { const o = this.orders.find((x) => x.n === n); if (o?.state === 'cutting') o.state = 'ready'; }
  restock(id: string) { this.stock.set(id, this.stock.get(id)! + WHEEL); this.change = { stock: new Map([[id, WHEEL]]), cents: 0 }; }
}
export const weight = (g: number) => (g < 1000 ? `${g}\u00a0g` : `${g / 1000}\u00a0kg`); // the space never breaks
