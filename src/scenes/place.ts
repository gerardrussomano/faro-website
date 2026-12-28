import { calm, ScrollTrigger } from '../motion/time';

/**
 * Keeps the visitor's place when the window changes shape. Every scene gets another height then, so the same
 * scroll position would be another scene. What is remembered is the scene and how far into it they were.
 * After a reload the sketch of scene 3 is gone and the page is shorter, so the same is remembered for that.
 */
const KEY = 'faro-place';
export function place() {
  const spots = [...document.querySelectorAll<HTMLElement>('[data-scene], [data-hold], [data-night], [data-field], [data-dawn], [data-box], [data-work], [data-words]')];
  let el: HTMLElement | null = null, at = 0, off = 0, was = false, px = 0, near = false, held = false, wide = innerWidth, tall = innerHeight, free = 0;
  const long = (h: number) => h > innerHeight * 1.2;
  const note = () => {
    if (held) return;
    const line = innerHeight * 0.3; let best: DOMRect | null = null; el = null;
    for (const s of spots) { const r = s.getBoundingClientRect(); if (r.height && r.top <= line && r.bottom > line && (!best || r.height <= best.height)) { el = s; best = r; } }
    if (best) { was = long(best.height); off = best.top / innerHeight; if (was) at = -best.top / (best.height - innerHeight); px = best.top; near = px >= 0 && off < 0.16; } // right under the header it stays there
  };
  const back = () => {
    if (!held) return;
    if (el && scrollY > 0) { const r = el.getBoundingClientRect(), top = r.top + scrollY; scrollTo({ top: was && long(r.height) ? top + at * (r.height - innerHeight) : top - (near ? px : Math.max(was ? 0 : -1, off) * innerHeight), behavior: 'instant' }); ScrollTrigger.update(); }
    clearTimeout(free); free = window.setTimeout(() => { held = false; note(); }, 60);
  };
  const hold = () => { held = true; };
  addEventListener('scroll', note, { passive: true }); note();
  // On a phone the browser's own bars come and go while scrolling. That is no new shape.
  addEventListener('resize', () => { const turned = innerWidth !== wide || Math.abs(innerHeight - tall) > tall * 0.25; if (!turned) return; wide = innerWidth; tall = innerHeight; hold(); });
  calm.addEventListener('change', () => { hold(); requestAnimationFrame(() => ScrollTrigger.refresh()); });
  ScrollTrigger.addEventListener('refresh', back);
  const size = () => [document.documentElement.scrollHeight, innerWidth, innerHeight];
  addEventListener('pagehide', () => { try { sessionStorage.setItem(KEY, JSON.stringify({ size: size(), spot: el ? spots.indexOf(el) : -1, at, off, was, px, near })); } catch { /* then the browser's own memory has to do */ } });
  if ((performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type !== 'reload') return;
  addEventListener('load', () => requestAnimationFrame(() => {
    let old; try { old = JSON.parse(sessionStorage.getItem(KEY) ?? 'null'); } catch { return; }
    const now = size(); if (!old || old.spot < 0 || Math.abs(old.size[0] - now[0]!) < 5 || old.size[1] !== now[1] || old.size[2] !== now[2]) return;
    ({ at, off, was, px, near } = old); el = spots[old.spot] ?? null;
    if (el && !el.getBoundingClientRect().height) { el = el.closest<HTMLElement>('[data-scene]'); was = false; px = 0; near = true; } // the sketch itself
    held = true; back();
  }));
}
