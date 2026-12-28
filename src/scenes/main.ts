import { gsap, ScrollTrigger } from '../motion/time';
import { Stage } from '../lens/stage';
import { pass } from './pass';
import { yours } from './yours';
import { dawn } from './dawn';
import { counter } from './counter';
import { how } from './how';
import { intake } from './intake';

const stage = new Stage();
const top = document.querySelector('[data-top]')!;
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
intake();

// The fixed name and intake link appear once the opening's own have left the screen.
ScrollTrigger.create({ trigger: '.open', start: 'bottom 5%', end: 99999999, toggleClass: { targets: top, className: 'past-open' } });
// While a website slides away under them, they keep the night behind them.
ScrollTrigger.create({ trigger: '[data-hold]', start: 'bottom bottom-=1', end: 'bottom top', toggleClass: { targets: top, className: 'over-page' } });
// Day begins where the counter reaches them: they step aside while its edge passes, and return in ink.
const high = () => top.getBoundingClientRect().height;
ScrollTrigger.create({ trigger: '[data-scene="counter"]', start: () => `top top+=${high()}`, end: () => 'top top', toggleClass: { targets: top, className: 'between' } });
ScrollTrigger.create({ trigger: '[data-scene="counter"]', start: () => `top top+=${high() / 2}`, end: 99999999, toggleClass: { targets: top, className: 'on-day' } });
ScrollTrigger.create({ trigger: '.pass h2', start: () => `top top+=${high() * 1.6}`, end: 99999999, toggleClass: { targets: top, className: 'on-night' } });
ScrollTrigger.create({ trigger: '[data-morning]', start: 'top top', end: 99999999, toggleClass: { targets: top, className: 'on-glass' } });
// In the morning they stand on the sky itself, and take its colour once the form slides under them.
ScrollTrigger.create({ trigger: '[data-clear]', start: () => `top top+=${high()}`, end: 99999999, toggleClass: { targets: top, className: 'in-sky' } });
ScrollTrigger.create({ trigger: '[data-words] h2', start: () => `top top+=${high() + 8}`, end: 99999999, toggleClass: { targets: top, className: 'at-form' } });
ScrollTrigger.create({ trigger: '[data-field]', start: 'top top', end: 'bottom top', toggleClass: { targets: top, className: 'over-page' } });
// The browser's own bar on a phone follows the hour too.
const bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!, hours: [string, string][] = [['[data-scene="pass"]', '#04080d'], ['[data-scene="counter"]', '#d7d9d5'], ['[data-morning]', '#c0d2db']];
hours.forEach(([trigger, colour], i) => { const before = hours[i - 1]?.[1] ?? bar.content; ScrollTrigger.create({ trigger, start: 'top top', end: 99999999, onEnter: () => { bar.content = colour; }, onLeaveBack: () => { bar.content = before; } }); });
// With the Tab key a field may stop half below the window. Bring it in whole.
addEventListener('keyup', (e) => { if (e.key === 'Tab') document.activeElement?.closest('main')?.contains(document.activeElement) && document.activeElement!.scrollIntoView({ block: 'nearest' }); });
stage.start();
