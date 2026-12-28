import { ScrollTrigger } from '../motion/time';

/**
 * Scene 2. The scroll turns the beam and nothing else moves: the page is lit, and rebuilt behind the
 * light, by the angle alone (see Pass.astro). Without this script the beam stands still halfway.
 */
const hold = document.querySelector<HTMLElement>('[data-hold]')!;
const site = document.querySelector<HTMLElement>('[data-site]')!;
const lit = document.querySelectorAll<HTMLElement>('[data-beam]');
const REST = 0.1, DONE = 0.82; // time to look at the old page first, and at the new one after
const BEFORE = 14, AFTER = 11; // degrees the beam needs to be clear of the page

/** The first and last angle of the beam, from where the lamp stands and the shape of the page. */
function sweep() {
  const w = site.clientWidth, h = site.clientHeight, up = matchMedia('(max-aspect-ratio: 105/100)').matches;
  const css = getComputedStyle(site), of = (v: string, size: number) => (parseFloat(css.getPropertyValue(v)) / 100) * size;
  const lx = of('--lx', w), ly = of('--ly', h); // where the lamp stands
  const to = (x: number, y: number) => 90 + (Math.atan2(y - ly, x - lx) * 180) / Math.PI;
  return up ? [to(w, 0) - BEFORE, to(0, h) + AFTER] : [to(0, h) + BEFORE, to(w, 0) - AFTER];
}

export function pass(mm: gsap.MatchMedia) {
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    let from = 0, to = 0;
    const turn = (p: number) => {
      const t = Math.min(1, Math.max(0, (p - REST) / (DONE - REST))), a = `${(from + (to - from) * t).toFixed(3)}deg`;
      for (const e of lit) e.style.setProperty('--a', a);
    };
    ScrollTrigger.create({
      trigger: hold, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (s) => turn(s.progress), onRefresh: (s) => { [from, to] = sweep(); turn(s.progress); },
    });
    return () => { for (const e of lit) e.style.removeProperty('--a'); };
  });
  // The shop's own typeface is fetched when the shop comes near.
  new IntersectionObserver((seen, me) => { if (seen.some((e) => e.isIntersecting)) { document.documentElement.classList.add('shop-near'); me.disconnect(); } }, { rootMargin: '250% 0%' }).observe(hold);
}
