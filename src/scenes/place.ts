import { calm, ScrollTrigger } from '../motion/time';

/**
 * Keeps the visitor's place when the window changes shape. Every scene gets another height then, so the same
 * scroll position would be another scene. What is remembered is the scene and how far into it they were.
 */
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
}
