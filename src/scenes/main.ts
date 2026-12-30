import { calm, gsap, ScrollTrigger } from '../motion/time';
import { Stage } from '../lens/stage';
import { pass } from './pass';
import { yours } from './yours';
import { dawn } from './dawn';
import { counter } from './counter';
import { how } from './how';
import { place } from './place';
import { rush } from './rush';
import { room } from './room';
import { intake } from './intake';

const stage = new Stage();
const top = document.querySelector<HTMLElement>('[data-top]')!;
const mm = gsap.matchMedia();

// Everything inside is undone by itself if the visitor asks for less motion while here.
mm.add('(prefers-reduced-motion: no-preference)', () => {
  ScrollTrigger.create({
    trigger: '[data-scene="lens"]', start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: (s) => stage.setHero(s.progress),
    onRefresh: (s) => stage.setHero(s.progress),
  });
  return () => { stage.setHero(0); stage.giveUp('less motion'); };
});

pass(mm);
yours();
dawn(mm);
counter();
how(mm);
room();
intake();
place();
rush();

// The fixed name and intake link appear once the opening's own have left the screen. On an upright screen the lens fills the width, so there they wait until the lamp is out.
const upright = matchMedia('(max-aspect-ratio: 105/100)');
ScrollTrigger.create({ trigger: '.open', start: () => (upright.matches && !calm.matches ? `bottom top-=${innerHeight * 0.5}` : 'bottom 5%'), end: 99999999, toggleClass: { targets: top, className: 'past-open' } });
// While a website slides away under them, they keep the night behind them.
ScrollTrigger.create({ trigger: '[data-hold]', start: 'top top', end: 'bottom top', toggleClass: { targets: top, className: 'over-page' } });
// Day begins where the counter reaches them. While its edge passes under them they stay on the last of the night, so they can be read at every point.
const high = () => top.getBoundingClientRect().height;
ScrollTrigger.create({ trigger: '[data-scene="counter"]', start: () => `top top+=${high()}`, end: () => 'top top', toggleClass: { targets: top, className: 'between' } });
ScrollTrigger.create({ trigger: '[data-scene="counter"]', start: 'top top', end: 99999999, toggleClass: { targets: top, className: 'on-day' } });
ScrollTrigger.create({ trigger: '.pass h2', start: () => `top top+=${high() * 1.6}`, end: 99999999, toggleClass: { targets: top, className: 'on-night' } });
ScrollTrigger.create({ trigger: '[data-morning]', start: 'top top', end: 99999999, toggleClass: { targets: top, className: 'on-glass' } });
// In the morning they stand on the sky itself. On a wide screen it comes through as the grey of first light rises with scene 5, on a phone it scrolls in.
ScrollTrigger.create({ trigger: '[data-morning]', start: () => `top top${upright.matches ? `+=${high()}` : `-=${innerHeight * 0.3}`}`, end: 99999999, toggleClass: { targets: top, className: 'in-sky' } });
ScrollTrigger.create({ trigger: '[data-scene="how"]', start: 'bottom bottom', end: 'bottom top', onUpdate: (s) => top.style.setProperty('--risen', s.progress.toFixed(4)), onRefresh: (s) => top.style.setProperty('--risen', s.progress.toFixed(4)) });
ScrollTrigger.create({ trigger: '[data-words]', start: () => `top top+=${high() * 0.9}`, end: 99999999, toggleClass: { targets: top, className: 'on-form' } });
ScrollTrigger.create({ trigger: '[data-words] h2', start: () => `top top+=${high() + 8}`, end: 99999999, toggleClass: { targets: top, className: 'at-form' } });
ScrollTrigger.create({ trigger: '[data-field]', start: () => `top top+=${high() + 2}`, end: 'bottom top', toggleClass: { targets: top, className: 'over-page' } });
// At the form the way to the form is done.
ScrollTrigger.create({ trigger: '#intake', start: () => `top top+=${high()}`, end: 99999999, toggleClass: { targets: top, className: 'arrived' } });
// The browser's own bar on a phone follows the hour too.
const bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!, hours: [string, string][] = [['[data-scene="pass"]', '#04080d'], ['[data-scene="counter"]', '#d7d9d5'], ['[data-morning]', '#c0d2db']];
hours.forEach(([trigger, colour], i) => { const before = hours[i - 1]?.[1] ?? bar.content; ScrollTrigger.create({ trigger, start: 'top top', end: 99999999, onEnter: () => { bar.content = colour; }, onLeaveBack: () => { bar.content = before; } }); });
// With the Tab key a field may stop half below the window. Bring it in whole.
addEventListener('keyup', (e) => { if (e.key === 'Tab') document.activeElement?.closest('main')?.contains(document.activeElement) && document.activeElement!.scrollIntoView({ block: 'nearest' }); });
// Links to another part of the page, and the Home and End keys. Scrolling there would run every scene past, with more flashes in a second than anyone should see.
function jump(there: () => void, between: string) {
  const go = () => { there(); ScrollTrigger.update(); };
  document.documentElement.style.setProperty('--between', between);
  if (calm.matches || !document.startViewTransition) return go();
  const page = document.documentElement, change = document.startViewTransition(go); page.classList.add('changing'); // no words get selected by a hand that is too early
  void change.finished.finally(() => page.classList.remove('changing'));
}
const NIGHT = '#04080d', DAY = '#d2dde1', INDOORS = '#d7d9d5';
addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]'), to = a && document.querySelector<HTMLElement>(a.hash);
  if (!to || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); if (location.hash !== a.hash) history.pushState(null, '', a.hash);
  jump(() => { to.scrollIntoView({ block: 'start', behavior: 'instant' }); to.tabIndex = -1; to.focus({ preventScroll: true }); }, to.id === 'intake' ? DAY : to.id === 'shop-counter' ? INDOORS : NIGHT);
});
addEventListener('keydown', (e) => {
  if ((e.key !== 'Home' && e.key !== 'End') || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.target as Element).closest?.('input, textarea, select, [role="slider"]')) return;
  e.preventDefault(); if (e.repeat) return;
  const end = e.key === 'End'; jump(() => scrollTo({ top: end ? document.documentElement.scrollHeight : 0, behavior: 'instant' }), end ? DAY : NIGHT);
});
// After Back and Forward the browser puts the page elsewhere, and says so only one frame later. Until then the header would wear the day over the night.
addEventListener('popstate', () => { let left = 20, at = scrollY; const look = () => { if (scrollY !== at) { at = scrollY; ScrollTrigger.update(); } if (left--) requestAnimationFrame(look); }; requestAnimationFrame(look); });
stage.start();
// From here on the page answers for itself; see the script in the head of the page.
const root = document.documentElement as HTMLElement & { started?: boolean; early?: HTMLFormElement };
root.started = true; root.early?.requestSubmit();
