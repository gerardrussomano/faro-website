import { calm } from '../motion/time';
import { lampAt, partsOf, type Rhythm } from './rhythm';

/** Plays a rhythm on the pictures of the lens and on the line under the name. It only runs while it can be seen. */
export class Lamp {
  private ember: HTMLElement; private on: HTMLElement; private mark = document.createElement('b'); private parts: HTMLElement[] = [];
  private rhythm!: Rhythm; private start = 0; private seen = false; private paused = false; private steady = false; private frame = 0;
  constructor(private night: HTMLElement, private strip: HTMLElement) {
    this.ember = night.querySelector('[data-lamp="ember"]')!; this.on = night.querySelector('[data-lamp="on"]')!;
    new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; this.run(); }).observe(night);
    document.addEventListener('visibilitychange', () => this.run());
    calm.addEventListener('change', () => this.run());
  }
  play(rhythm: Rhythm) {
    this.rhythm = rhythm; this.start = performance.now() + 500; // a breath of dark, then the first flash
    this.parts = partsOf(rhythm).map(({ lit, s }) => { const i = document.createElement('i'); i.style.flex = `${s} 0 0`; if (lit) i.className = 'lit'; return i; });
    this.strip.replaceChildren(...this.parts, ...(calm.matches ? [] : [this.mark]));
    this.run();
  }
  /** Stops or starts it for the visitor. */
  pause(stop: boolean) { this.paused = stop; if (!stop) this.start = performance.now() + 200; this.run(); }
  /** The lamp burns without a break while its beam draws. */
  hold(steady: boolean) { this.steady = steady; if (!steady) this.start = performance.now() + 900; this.run(); }

  private run() {
    cancelAnimationFrame(this.frame);
    const moves = !calm.matches && !this.paused;
    this.night.classList.toggle('playing', !calm.matches);
    if (!moves) return this.show(calm.matches ? 1 : 0, 0);
    if (this.seen && !document.hidden) this.frame = requestAnimationFrame(this.tick);
  }
  private tick = (now: number) => {
    const t = Math.max(0, (now - this.start) / 1000);
    this.show(this.steady ? 1 : now < this.start ? 0 : lampAt(this.rhythm, t), t);
    this.frame = requestAnimationFrame(this.tick);
  };
  private show(v: number, t: number) {
    // A cooling lamp turns orange before it goes dark.
    this.ember.style.opacity = Math.min(1, v * 2.2).toFixed(3); this.on.style.opacity = Math.max(0, (v - 0.2) / 0.8).toFixed(3);
    this.mark.style.setProperty('--at', `${(((t % this.rhythm.length) / this.rhythm.length) * 100).toFixed(2)}%`);
  }
}
