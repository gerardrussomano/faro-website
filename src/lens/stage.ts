import type { LensRenderer } from './renderer';
import { frameFor, HERO, heroShot, nightfall, reach, type FrameName } from './shots';
import { Turn } from './turn';
import { calm } from '../motion/time';
import { racing } from '../scenes/pace';

/**
 * Decides what the visitor sees behind the page: the live lens, or stills of it. How it turns is in turn.ts.
 *
 * Stills are used for reduced motion, for no WebGL, for data saving, and for machines that would
 * draw the glass on the processor. Everyone gets the still first; the live lens replaces it from
 * the same pose, so the change cannot be seen.
 *
 * For testing: ?lens=live forces the live lens, ?lens=still forces the stills.
 */
const params = new URLSearchParams(location.search);
const force = params.get('lens');
const SOFTWARE = /swiftshader|llvmpipe|softpipe|software|basic render/i;

const $ = <T extends Element>(s: string) => document.querySelector<T>(s)!;

export class Stage {
  private canvas = $<HTMLCanvasElement>('[data-canvas]');
  private pad = $<HTMLElement>('[data-turn]');
  private ember = $<HTMLElement>('[data-still="ember"]');
  private lit = $<HTMLElement>('[data-still="lit"]');
  private seam = $<HTMLElement>('[data-seam]');
  private dark = $<HTMLElement>('[data-dark]');
  private lens: LensRenderer | null = null;
  private frame: FrameName = 'wide';
  private turn: Turn; private offered = false; private over = false;
  private lastX = 0; private first: number | null = null; private lastT = 0;
  private visible = true; private dirty = true; private raf = 0;
  private times: number[] = []; private level = 0; private skip = 1; private software = false;
  private before = 0; private capped = 0; // the frame time before anything was lowered, and the pace of a device that holds itself back
  hero = 0;
  /** For tests: what is running, the last frame times, the angle, and a way to stop the lens at a given angle. */
  readonly info = {
    mode: 'still', renderer: '', frames: [] as number[],
    angle: () => this.turn.angle,
    lamp: () => this.heat ** 3,
    hold: (angle: number) => { this.turn.hold(angle); this.dirty = true; this.wake(); },
  };

  constructor() {
    this.frame = frameFor(innerWidth, innerHeight);
    this.turn = new Turn(HERO[this.frame].angle);
    (window as unknown as { faroLens: unknown }).faroLens = this.info;
    document.documentElement.dataset.lens = 'still';
  }

  /** Wait until the page is up and quiet, then fetch three.js. */
  start() {
    if (!this.wanted()) return;
    const go = () => void (this.over || this.load().catch(() => this.giveUp('failed')));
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
    if (this.over) return; // given up while waiting, here and below: the photographs stay
    const lens = new LensRenderer(this.canvas, { samples: 6 });
    this.info.renderer = lens.rendererName;
    this.software = SOFTWARE.test(lens.rendererName);
    this.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.giveUp('lost'); }, { once: true });
    await lens.warm();
    if (this.over) return lens.dispose();
    this.lens = lens; // not before it can draw
    this.resize();
    this.draw(); // unseen, so that the first frame that is seen comes easily
    const beat = await this.beat(); if (beat > 21 && beat < 36) this.capped = beat;
    await this.moment();
    if (this.over) return;
    this.resize();
    this.bind();
    this.draw();
    this.canvas.classList.add('on');
    this.info.mode = 'live'; this.heat = 1; this.cold = 0;
    document.documentElement.dataset.lens = 'live';
    this.paint(); this.offer();
    this.lastT = performance.now();
    this.wake();
  }

  /** The time between two frames while nothing is being drawn: how often this device refreshes at all. */
  private beat() {
    return new Promise<number>((ok) => {
      const gaps: number[] = []; let last = 0;
      const next = (now: number) => { if (last) gaps.push(now - last); last = now; if (gaps.length < 9) requestAnimationFrame(next); else ok(gaps.sort((a, b) => a - b)[4]); };
      requestAnimationFrame(next);
    });
  }

  /** The two only match at the top of the page, or when neither is in sight. Wait for one of those. */
  private moment() {
    const fits = () => this.over || this.hero < 0.004 || this.hero >= 1;
    return new Promise<void>((ok) => { if (fits()) ok(); else { const t = setInterval(() => { if (fits()) { clearInterval(t); ok(); } }, 100); } });
  }

  /**
   * Back to the photographs, for good. They fade in over a lens that stays put until they are there;
   * a lost graphics context leaves nothing worth fading from, so that one is a cut.
   */
  giveUp(why: string) {
    if (this.over) return;
    if (why !== 'lost' && this.info.mode === 'live' && this.hero < 0.004) this.keep();
    this.over = true; cancelAnimationFrame(this.raf); this.raf = 0;
    const lens = this.lens; if (lens) setTimeout(() => lens.dispose(), 1500);
    this.lens = null; this.turn.cancel(); this.offer();
    this.info.mode = `still (${why})`; document.documentElement.dataset.lens = why === 'lost' ? 'lost' : 'still';
    this.canvas.classList.remove('on');
    this.paint();
  }

  /** Someone has turned the lens, so the photograph no longer matches it. Its last picture takes the photograph's place. */
  private keep() {
    const off = Math.abs(((((this.turn.angle - HERO[this.frame].angle) / (Math.PI / 4) + 0.5) % 1) + 1) % 1 - 0.5) * 45;
    if (off < 0.5) return;
    this.draw();
    const c = document.createElement('canvas'); c.width = this.canvas.width; c.height = this.canvas.height;
    c.getContext('2d')?.drawImage(this.canvas, 0, 0);
    c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:1'; c.dataset.kept = '';
    $('[data-still="rest"]').after(c);
    const w = innerWidth; const gone = () => { if (innerWidth !== w) { c.remove(); removeEventListener('resize', gone); } };
    addEventListener('resize', gone);
  }

  /** The lens says it can be turned only while it can. */
  private offer() {
    const on = !!this.lens && this.info.mode === 'live' && this.turn.ours;
    if (on === this.offered) return;
    this.offered = on; const pad = this.pad;
    pad.classList.toggle('free', on);
    const set = { tabindex: '0', role: 'slider', 'aria-label': pad.dataset.label!, 'aria-valuemin': '0', 'aria-valuemax': '359' };
    for (const [k, v] of Object.entries(set)) if (on) pad.setAttribute(k, v); else pad.removeAttribute(k);
    if (on) this.say(); else for (const k of ['aria-valuenow', 'aria-valuetext']) pad.removeAttribute(k);
  }
  private say = () => {
    if (!this.offered) return;
    const d = ((Math.round((this.turn.angle * 180) / Math.PI) % 360) + 360) % 360;
    this.pad.setAttribute('aria-valuenow', String(d)); this.pad.setAttribute('aria-valuetext', `${d}°`);
  };

  private ratio() {
    const best = Math.min(Math.max(devicePixelRatio, 1.6), 2, Math.sqrt(3.4e6 / (innerWidth * this.canvas.clientHeight)));
    return this.software ? Number(params.get('ratio') ?? 0.75) : best * [1, 0.78, 0.6][this.level];
  }
  private resize() {
    const frame = frameFor(innerWidth, this.canvas.clientHeight);
    if (frame !== this.frame) { this.frame = frame; }
    const ratio = this.ratio();
    this.turn.resize(innerWidth, this.canvas.clientHeight);
    this.lens?.resize(this.canvas.clientWidth, this.canvas.clientHeight, ratio, Math.min(ratio, devicePixelRatio));
    this.dirty = true;
  }

  private bind() {
    let w = innerWidth, h = this.canvas.clientHeight;
    addEventListener('resize', () => {
      if (innerWidth === w && this.canvas.clientHeight === h) return; // an address bar sliding away
      w = innerWidth; h = this.canvas.clientHeight; this.resize(); this.draw(); this.wake();
    });
    document.addEventListener('visibilitychange', () => { this.lastT = performance.now(); this.times = []; this.skip = 2; this.wake(); });
    const pad = this.pad, turn = this.turn;
    const push = (dx: number) => turn.move(dx * reach(this.frame, innerWidth, this.canvas.clientHeight, this.hero)); // the glass stays under the hand
    pad.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary) { turn.cancel(); return; } // a second finger: that is a pinch
      if (e.button || !this.offered) return;
      getSelection()?.removeAllRanges(); // or the browser drags the selected words instead
      turn.grab(); this.lastX = e.clientX; this.first = e.pointerType === 'mouse' ? null : 0; pad.setPointerCapture(e.pointerId); this.wake();
    });
    pad.addEventListener('pointermove', (e) => {
      if (!e.isPrimary) return;
      const dx = e.clientX - this.lastX; this.lastX = e.clientX;
      // A thumb's first move may turn out to be the start of a scroll. It counts once a second one follows.
      if (this.first === 0) { this.first = dx; return; }
      if (this.first) { push(this.first); this.first = null; }
      push(dx);
    });
    pad.addEventListener('pointerup', (e) => { if (e.isPrimary) { turn.release(); this.say(); } });
    pad.addEventListener('pointercancel', () => turn.cancel());
    pad.addEventListener('keydown', (e) => {
      if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || !this.offered || e.altKey || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); turn.key(e.key === 'ArrowLeft' ? -1 : 1, e.repeat); this.wake();
    });
    const up = () => { turn.key(0); setTimeout(this.say, 700); };
    pad.addEventListener('keyup', up); pad.addEventListener('blur', up);
  }

  /** Called by the scroll timeline. */
  setHero(p: number) {
    if (p === this.hero) return;
    this.hero = p; this.dirty = true;
    this.turn.scroll(p); this.offer();
    const was = this.visible; this.visible = p < 1;
    if (this.visible && !was) { this.lastT = performance.now(); this.times = []; this.skip = 2; }
    this.paint(); this.wake();
  }

  /**
   * Without the live lens the first photograph scrolls away with the words. Under it is the same lens
   * at night: the lamp just struck, then burning. Both were taken from one spot, so one becomes the other.
   */
  private paint = () => {
    const s = (a: number, b: number) => { const t = Math.min(1, Math.max(0, (this.hero - a) / (b - a))); return String(t * t * (3 - 2 * t)); };
    const live = !!this.lens && this.info.mode === 'live', stays = 1 - Number(s(0.72, 0.84)), burns = this.warm(Number(live ? s(0.5, 0.62) : s(0.02, 0.27)), stays, live);
    this.glow = burns * stays;
    this.dark.style.opacity = s(0.86, 1);
    if (live) return;
    this.seam.style.transform = `scaleY(${Math.min(1, this.hero * 12)})`; // night is on the edge before the edge is in sight
    this.ember.style.opacity = this.hero < 0.66 ? String(Math.min(Number(s(0, 0.13)), 1 - this.cold)) : String(Math.min(1 - this.cold, 1 - Number(s(0.72, 0.84))));
    this.lit.style.opacity = burns.toFixed(3);
    this.lit.style.setProperty('--go', `${(12 + 76 * Number(s(0.72, 0.93))).toFixed(2)}%`); // the light leaves to the right, as it does live
  };

  /** How brightly the lamp of the opening burns now, 0 to 1. The guard against flicker looks at it; see scenes/rush.ts. */
  glow = 0;
  private heat = 0; private cold = 0; private paintedAt = 0; private warming = 0;
  /**
   * The scroll says how brightly the lamp should burn, but a filament needs about half a second to get there.
   * Whoever races past sees the night: the lamp goes out while it is out of sight, and only strikes once they
   * slow down. The live lens is lit by its own turning, so there the lamp simply burns unless someone races.
   */
  private warm(want: number, stays: number, live: boolean) {
    const now = performance.now(), dt = Math.min((now - this.paintedAt) / 1000, 0.1), fast = racing(), was = this.heat; this.paintedAt = now;
    if (calm.matches) this.heat = 1;
    else if (fast && want * stays < 0.02) this.heat = live ? Math.max(0, this.heat - dt / 0.2) : 0;
    else this.heat = Math.min(live ? 1 : Math.cbrt(want), this.heat + (this.cold && !fast ? dt / 0.65 : 0));
    const v = live ? want * this.heat ** 3 : Math.min(want, this.heat ** 3), left = live ? 1 - this.heat ** 3 : want - v; this.cold = left > 0.004 ? left : 0;
    if (live && this.heat !== was) { this.dirty = true; this.wake(); }
    if (this.cold && !this.warming) this.warming = requestAnimationFrame(() => { this.warming = 0; this.paint(); });
    return v;
  }

  /** The lens neither turns nor draws until it is on screen, so it starts from the pose of the photograph. */
  private wake() { if (!this.raf && this.lens && this.info.mode === 'live' && this.visible && !document.hidden) this.raf = requestAnimationFrame(this.tick); }

  private tick = (now: number) => {
    this.raf = 0;
    if (!this.lens) return;
    const raw = now - this.lastT; this.lastT = now;
    const dt = Math.min(raw / 1000, 0.05);
    if (this.turn.step(dt, Math.min(Math.max(raw, 1) / 1000, 0.25))) this.dirty = true;
    if (this.dirty) { this.draw(); this.judge(raw); }
    this.wake();
  };

  /**
   * Is this machine keeping up? Looks at the middle frame time of every 20 frames or 0.6 seconds,
   * whichever comes first, but of four at least, so that a hiccup or two never decide. A little slow: draw
   * fewer pixels, twice. Still slow, or very slow: photographs. If a quarter of the work makes no difference,
   * it is not the lens: a phone saving power, or a browser, holds the pace at 30. Then it all goes back.
   */
  private judge(ms: number) {
    if (this.software) return;
    this.info.frames.push(ms); if (this.info.frames.length > 1200) this.info.frames.shift();
    if (this.skip > 0) { this.skip--; return; } // the first frames after a change are never typical
    this.times.push(ms);
    if (this.times.length < 20 && (this.times.length < 4 || this.times.reduce((a, b) => a + b) < 600)) return;
    const mid = this.times.sort((a, b) => a - b)[(this.times.length - 1) >> 1]; this.times = [];
    if (mid < 21 || mid < this.capped * 1.2) return;
    if (mid <= 90 && this.level < 2) { if (!this.level) this.before = mid; this.lower(this.level + 1); }
    else if (mid < 36 && mid > this.before * 0.85) { this.capped = mid; this.lower(0); }
    else if (mid > 30 && !this.turn.held) this.giveUp('too slow'); // never out of someone's hand
  }
  private lower(level: number) { this.level = level; this.lens!.setSamples(level === 2 ? 4 : 6); this.resize(); this.skip = 2; }

  private draw() {
    if (!this.lens) return;
    this.dirty = false;
    this.lens.render({ ...heroShot(this.frame, this.hero, this.turn.angle, nightfall(this.frame, innerHeight)), lamp: this.info.mode === 'live' ? this.heat ** 3 : 1 });
  }
}
