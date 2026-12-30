import { calm, onCalm, ScrollTrigger } from '../motion/time';
import { stops } from './how';

/**
 * Keeps the visitor's place when the window changes shape. Every scene gets another height then, so the same
 * scroll position would be another scene. What is remembered is the scene and how far into it they were.
 * In scene 5 the steps lie elsewhere on a phone than on a wide screen, so there the step is remembered.
 * After a reload the sketch of scene 3 is gone and the page is shorter, so the same is remembered for that.
 */
const KEY = 'faro-place';
export function place() {
  const spots = [...document.querySelectorAll<HTMLElement>('[data-scene], [data-hold], [data-night], [data-field], [data-dawn], [data-box], [data-words]')];
  let el: HTMLElement | null = null, at = 0, off = 0, was = false, px = 0, near = false, held = false, wide = innerWidth, free = 0, late = 0, field: Element | null = null, fieldAt = 0;
  const night = document.querySelector<HTMLElement>('[data-night]')!; let tall = night.offsetHeight;
  const steps = document.querySelector<HTMLElement>('[data-scene=how]')!;
  const points = () => { const r = steps.getBoundingClientRect(); return [r.top + scrollY, ...stops(), r.bottom + scrollY - innerHeight]; };
  const step = () => { const p = points(), i = Math.max(0, p.findLastIndex((y) => y <= scrollY)), next = p[i + 1]; return next ? i + (scrollY - p[i]!) / (next - p[i]!) : i + (scrollY - p[i]!) / innerHeight; };
  const stepAt = (n: number) => { const p = points(), i = Math.max(0, Math.min(p.length - 1, Math.floor(n))), next = p[i + 1]; return p[i]! + (n - i) * (next ? next - p[i]! : innerHeight); };
  const long = (h: number) => h > innerHeight * 1.2;
  let mode = calm.matches;
  const note = () => {
    if (held || calm.matches !== mode) return; // the page has already changed shape, and is about to be put back
    field = document.activeElement?.matches('input:not([type=radio]), select, textarea') ? document.activeElement : null; if (field) { fieldAt = field.getBoundingClientRect().top; if (fieldAt < 0 || fieldAt > innerHeight) field = null; } // whoever is typing keeps that line in view
    const line = innerHeight * 0.3; let best: DOMRect | null = null; el = null;
    for (const s of spots) { const r = s.getBoundingClientRect(); if (r.height && r.top <= line && r.bottom > line && (!best || r.height <= best.height)) { el = s; best = r; } }
    if (el?.dataset.scene === 'intake') { const r = steps.getBoundingClientRect(); if (r.bottom > line) { el = steps; best = r; } } // the form already lies under the end of scene 5
    if (best) { was = long(best.height); off = best.top / innerHeight; if (was) at = -best.top / (best.height - innerHeight); px = best.top; near = px >= 0 && off < 0.16; if (el === steps) at = step(); } // right under the header it stays there
  };
  const back = () => {
    if (!held) return;
    if (el && scrollY > 0) { const r = el.getBoundingClientRect(), top = r.top + scrollY; scrollTo({ top: el === steps && was ? stepAt(at) : was && long(r.height) ? top + at * (r.height - innerHeight) : top - (near ? px : Math.max(was ? 0 : -1, off) * innerHeight), behavior: 'instant' }); ScrollTrigger.update(); }
    if (field && field === document.activeElement) scrollBy({ top: field.getBoundingClientRect().top - Math.min(fieldAt, innerHeight * 0.75), behavior: 'instant' });
    clearTimeout(free); free = window.setTimeout(() => { held = false; note(); }, 60);
  };
  const hold = () => { held = true; };
  addEventListener('scroll', note, { passive: true }); note();
  // On a phone the browser's own bars come and go while scrolling. The scenes keep their height then (svh), so that is no new shape. A full screen or another bar on a computer is.
  addEventListener('resize', () => { if (innerWidth === wide && night.offsetHeight === tall) return; wide = innerWidth; tall = night.offsetHeight; hold(); clearTimeout(late); late = window.setTimeout(() => { if (held) ScrollTrigger.refresh(); }, 450); });
  addEventListener('focusin', note);
  onCalm(() => { mode = calm.matches; hold(); requestAnimationFrame(() => ScrollTrigger.refresh()); });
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
