import { gsap, ScrollTrigger } from '../motion/time';
import { Stage } from '../lens/stage';
import { pass } from './pass';
import { yours } from './yours';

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

// The fixed name and intake link appear once the opening's own have left the screen.
ScrollTrigger.create({ trigger: '.open', start: 'bottom 5%', end: 99999999, toggleClass: { targets: top, className: 'past-open' } });
// While a website slides away under them, they keep the night behind them.
ScrollTrigger.create({ trigger: '[data-hold]', start: 'bottom bottom-=1', end: 'bottom top', toggleClass: { targets: top, className: 'over-page' } });
ScrollTrigger.create({ trigger: '[data-field]', start: 'top top', end: 'bottom top', toggleClass: { targets: top, className: 'over-page' } });
stage.start();
