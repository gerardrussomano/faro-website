import { calm, ScrollTrigger } from '../motion/time';
import { aim, spread } from './beam';

/**
 * Scene 2. The scroll turns the beam and nothing else moves: the page is lit, and rebuilt behind the
 * light, by the angle alone (see styles/beam.css). Without this script the beam stands still halfway.
 */
const hold = document.querySelector<HTMLElement>('[data-hold]')!;
const site = document.querySelector<HTMLElement>('[data-site]')!;
const lit = document.querySelectorAll<HTMLElement>('[data-beam]');
const REST = 0.1, DONE = 0.82; // time to look at the old page first, and at the new one after
const BEFORE = 14, AFTER = 11; // degrees the beam needs to be clear of the page

/** The first and last angle of the beam. On upright screens it comes down the page, turning the other way. */
function sweep() {
  if (!matchMedia('(max-aspect-ratio: 105/100)').matches) return spread(site, BEFORE, AFTER);
  const [most, least] = spread(site, AFTER, BEFORE);
  return [least, most];
}

export function pass(mm: gsap.MatchMedia) {
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    let from = 0, to = 0;
    const turn = (p: number) => {
      aim(lit, from + (to - from) * Math.min(1, Math.max(0, (p - REST) / (DONE - REST))));
    };
    ScrollTrigger.create({
      trigger: hold, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (s) => turn(s.progress), onRefresh: (s) => { [from, to] = sweep(); turn(s.progress); },
    });
    return () => { for (const e of lit) e.style.removeProperty('--a'); };
  });
  // The order button of the new shop. With the Tab key it is reached before the light has shown it, so the light comes first.
  const order = site.querySelector<HTMLElement>('[data-order]')!;
  order.addEventListener('focus', () => { if (order.matches(':focus-visible') && !calm.matches) { hold.scrollIntoView({ block: 'end', behavior: 'instant' }); ScrollTrigger.update(); } });
  // The shop's own typeface is fetched when one of its three scenes comes near.
  const near = new IntersectionObserver((seen, me) => { if (seen.some((e) => e.isIntersecting)) { document.documentElement.classList.add('shop-near'); me.disconnect(); } }, { rootMargin: '150% 0%' });
  for (const e of [hold, ...document.querySelectorAll('[data-scene="counter"], [data-scene="how"]')]) near.observe(e);
}
