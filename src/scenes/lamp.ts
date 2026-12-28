import { calm } from '../motion/time';
import { racing } from './pace';
import { lampAt, partsOf, type Rhythm } from './rhythm';

/** Plays a rhythm on the pictures of the lens, on the line under the name and on the far light of the dawn. It only runs while it can be seen. */
export class Lamp {
  private ember: HTMLElement; private on: HTMLElement; private mark = document.createElement('b'); private parts: HTMLElement[] = [];
  private rhythm!: Rhythm; private start = 0; private seen = false; private paused = false; private steady = false; private frame = 0;
  private level = 0; private tail = 0; private cut = 0; // how bright it is, and what is left of the light it had when it was switched off
  constructor(private night: HTMLElement, private strip: HTMLElement, private far: HTMLElement) {
    this.ember = night.querySelector('[data-lamp="ember"]')!; this.on = night.querySelector('[data-lamp="on"]')!;
    const inView = new Set<Element>(), eye = new IntersectionObserver((all) => { for (const e of all) inView[e.isIntersecting ? 'add' : 'delete'](e.target); const before = this.seen; this.seen = inView.size > 0; if (this.seen !== before) this.rest(); this.run(); });
    eye.observe(night); eye.observe(far);
    document.addEventListener('visibilitychange', () => this.run());
    calm.addEventListener('change', () => this.run());
  }
  play(rhythm: Rhythm) {
    this.cool(); this.rhythm = rhythm; this.start = performance.now() + 500; // a breath of dark, then the first flash
    this.parts = partsOf(rhythm).map(({ lit, s }) => { const i = document.createElement('i'); i.style.flex = `${s} 0 0`; if (lit) i.className = 'lit'; return i; });
    this.strip.replaceChildren(...this.parts, ...(calm.matches ? [] : [this.mark]));
    this.run();
  }
  /** Stops or starts it for the visitor. */
  pause(stop: boolean) { this.cool(); this.paused = stop; if (!stop) this.start = performance.now() + 200; this.run(); }
  /** The lamp burns without a break while its beam draws. */
  hold(steady: boolean) { if (!steady) this.cool(); this.steady = steady; if (!steady) this.start = performance.now() + 900; this.run(); }

  /** Out of sight it is dark, so that it never comes into view in the middle of a flash. */
  private rest() { if (calm.matches || this.steady || !this.rhythm) return; this.tail = 0; this.start = Math.max(this.start, performance.now() + 200); this.show(0, 0); }
  private run() {
    cancelAnimationFrame(this.frame);
    this.night.classList.toggle('playing', !calm.matches);
    if (calm.matches) return this.show(1, 0);
    if (this.seen && !document.hidden) this.frame = requestAnimationFrame(this.tick);
  }
  private tick = (now: number) => {
    if (!this.steady && !this.paused && now > this.start && racing()) { this.cool(); this.start = now + 260; } // it begins its rhythm again when the page has slowed down
    const t = this.paused ? 0 : Math.max(0, (now - this.start) / 1000), warm = this.tail * Math.max(0, 1 - (now - this.cut) / 420) ** 1.6;
    this.show(Math.max(warm, this.steady ? 1 : this.paused || now < this.start ? 0 : lampAt(this.rhythm, t)), t);
    if (this.paused && !warm) return;
    this.frame = requestAnimationFrame(this.tick);
  };
  /** A lamp that is switched off takes the same moment to go dark as one that ends its flash. */
  private cool() { this.tail = this.level; this.cut = performance.now(); }
  private show(v: number, t: number) {
    this.level = v;
    // A cooling lamp turns orange before it goes dark.
    this.ember.style.opacity = Math.min(1, v * 2.2).toFixed(3); this.on.style.opacity = Math.max(0, (v - 0.2) / 0.8).toFixed(3);
    this.far.style.opacity = v.toFixed(3); // the same light, seen from across the water in the next scene
    this.mark.style.setProperty('--at', `${(((t % this.rhythm.length) / this.rhythm.length) * 100).toFixed(2)}%`);
  }
}
