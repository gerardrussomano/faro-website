import type { LensRenderer } from './renderer';
import { frameFor, HERO, heroShot, type FrameName } from './shots';
import { calm } from '../motion/time';

/**
 * Decides what the visitor sees behind the page: the live lens, or stills of it.
 *
 * Stills are used for reduced motion, for no WebGL, for data saving, and for machines that would
 * draw the glass on the processor. Everyone gets the still first; the live lens replaces it from
 * the same pose, so the change cannot be seen.
 *
 * For testing: ?lens=live forces the live lens, ?lens=still forces the stills.
 */
const params = new URLSearchParams(location.search);
const force = params.get('lens');
const SPIN = -0.055; // radians a second, one flash every fourteen seconds
const SOFTWARE = /swiftshader|llvmpipe|softpipe|software|basic render/i;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const $ = <T extends Element>(s: string) => document.querySelector<T>(s)!;

export class Stage {
  private canvas = $<HTMLCanvasElement>('[data-canvas]');
  private stillLit = $<HTMLElement>('[data-still="lit"]');
  private dark = $<HTMLElement>('[data-dark]');
  private night = $<HTMLElement>('[data-night]');
  private words = $<HTMLElement>('[data-words]');
  private lens: LensRenderer | null = null;
  private frame: FrameName = 'wide';
  private angle = 0; private speed = 0; private settle = 0;
  private dragging = false; private lastX = 0; private lastT = 0;
  private visible = true; private dirty = true; private raf = 0;
  private times: number[] = []; private level = 0; private software = false;
  hero = 0;
  readonly info: { mode: string; renderer: string; frames: number[] } = { mode: 'still', renderer: '', frames: [] };

  constructor() {
    this.frame = frameFor(innerWidth, innerHeight);
    this.angle = HERO[this.frame].angle;
    (window as unknown as { faroLens: unknown }).faroLens = this.info;
    document.documentElement.dataset.lens = 'still';
  }

  /** Wait until the page is up and quiet, then fetch three.js. */
  start() {
    if (!this.wanted()) return;
    const go = () => void this.load().catch(() => this.giveUp('failed'));
    const soon = () => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 300));
    if (document.readyState === 'complete') soon(); else addEventListener('load', soon, { once: true });
  }

  private wanted() {
    if (force === 'still' || calm.matches) return false;
    if (force === 'live') return true;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (nav.connection?.saveData || (nav.deviceMemory ?? 8) <= 2) return false;
    // A throwaway context answers whether there is a real graphics chip, before any 3D code is fetched.
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    this.info.renderer = String(gl.getParameter(dbg ? dbg.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !SOFTWARE.test(this.info.renderer);
  }

  private async load() {
    const { LensRenderer } = await import('./renderer');
    const lens = new LensRenderer(this.canvas, { samples: 6 });
    this.info.renderer = lens.rendererName;
    this.software = SOFTWARE.test(lens.rendererName);
    this.lens = lens;
    this.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.giveUp('lost'); }, { once: true });
    await lens.warm();
    this.resize();
    this.bind();
    this.draw();
    this.canvas.classList.add('on');
    this.info.mode = 'live';
    document.documentElement.dataset.lens = 'live';
    this.lastT = performance.now();
    this.wake();
  }

  private giveUp(why: string) {
    cancelAnimationFrame(this.raf); this.raf = 0;
    this.lens = null; this.canvas.classList.remove('on');
    this.info.mode = `still (${why})`; document.documentElement.dataset.lens = 'still';
    this.paint();
  }

  private ratio() {
    const cap = this.software ? Number(params.get('ratio') ?? 0.75) : [2, 1.5, 1.25, 1, 0.8][this.level];
    return Math.min(devicePixelRatio, cap, Math.sqrt(3.4e6 / (innerWidth * this.canvas.clientHeight)));
  }
  private resize() {
    const frame = frameFor(innerWidth, this.canvas.clientHeight);
    if (frame !== this.frame) { this.frame = frame; }
    this.lens?.resize(this.canvas.clientWidth, this.canvas.clientHeight, this.ratio());
    this.dirty = true;
  }

  private bind() {
    let w = innerWidth, h = this.canvas.clientHeight;
    addEventListener('resize', () => {
      if (innerWidth === w && this.canvas.clientHeight === h) return; // an address bar sliding away
      w = innerWidth; h = this.canvas.clientHeight; this.resize(); this.draw(); this.wake();
    });
    document.addEventListener('visibilitychange', () => { this.lastT = performance.now(); this.wake(); });
    const pad = $<HTMLElement>('[data-turn]');
    pad.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      this.dragging = true; this.lastX = e.clientX; this.speed = 0; pad.setPointerCapture(e.pointerId);
    });
    pad.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastX; this.lastX = e.clientX;
      const turn = (dx / Math.min(innerWidth, 1100)) * 2.1;
      this.angle += turn; this.speed = this.speed * 0.6 + turn * 60 * 0.4; this.dirty = true;
    });
    const end = () => { this.dragging = false; };
    pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end);
    pad.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault(); this.speed += e.key === 'ArrowLeft' ? -0.5 : 0.5; this.wake();
    });
  }

  /** Called by the scroll timeline. */
  setHero(p: number) {
    if (p === this.hero) return;
    this.hero = p; this.dirty = true;
    const was = this.visible; this.visible = p < 1;
    if (this.visible && !was) this.lastT = performance.now();
    this.paint(); this.wake();
  }

  /**
   * The stills tell the same story with two pictures. Dusk falls on the first and the second comes up
   * out of the last of it; then the lamp lights and dims through amber. Both are done by multiplying
   * the picture with a shade: blue for dusk, warm for the lamp.
   */
  private paint() {
    const s = (a: number, b: number) => { const t = Math.min(1, Math.max(0, (this.hero - a) / (b - a))); return t * t * (3 - 2 * t); };
    const shade = (k: number, warmth: number) => {
      const curve = [1.25 - 0.25 * warmth, 1 + 0.6 * warmth, 0.8 + 1.6 * warmth];
      this.dark.style.backgroundColor = `rgb(${curve.map((e) => Math.round(255 * k ** e)).join(' ')})`;
    };
    this.words.style.opacity = String(1 - s(0.05, 0.24));
    this.night.style.opacity = String(s(0.84, 1));
    if (this.lens) { this.stillLit.style.opacity = '0'; shade(1, 1); return; }
    const swap = s(0.24, 0.4);
    this.stillLit.style.opacity = String(swap);
    shade(this.hero < 0.4 ? mix(1, 0.14, s(0.08, 0.3)) : mix(0.14, 1, s(0.4, 0.62)) * (1 - 0.9 * s(0.76, 1)), swap);
  }

  private wake() { if (!this.raf && this.lens && this.visible && !document.hidden) this.raf = requestAnimationFrame(this.tick); }

  private tick = (now: number) => {
    this.raf = 0;
    if (!this.lens) return;
    const raw = now - this.lastT; this.lastT = now;
    const dt = Math.min(raw / 1000, 0.05);
    this.settle = Math.min(1, this.settle + dt / 3); // the lens takes up its turn gently
    if (!this.dragging && this.hero < 0.08) {
      const target = SPIN * this.settle;
      this.speed += (target - this.speed) * (1 - Math.exp(-dt * 1.4));
      this.angle += this.speed * dt; this.dirty = true;
    }
    if (this.dirty) { this.draw(); this.judge(raw); }
    this.wake();
  };

  /** If this machine cannot keep up, draw fewer pixels; if even that is too much, go back to the still. */
  private judge(ms: number) {
    if (this.software || ms > 400) return;
    this.info.frames.push(ms); if (this.info.frames.length > 1200) this.info.frames.shift();
    this.times.push(ms);
    if (this.times.length < 45) return;
    const p = this.times.sort((a, b) => a - b)[33]; this.times = [];
    if (p < 21) return;
    if (this.level < 4) { this.level++; if (this.level === 3) this.lens!.setSamples(4); this.resize(); }
    else if (p > 40) this.giveUp('too slow');
  }

  private draw() {
    if (!this.lens) return;
    this.dirty = false;
    this.lens.render(heroShot(this.frame, this.hero, this.angle));
  }
}
