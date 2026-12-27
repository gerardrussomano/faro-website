import { gsap, ScrollTrigger } from '../motion/time';
import { Stage } from '../lens/stage';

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

// The name steps aside while the opening text scrolls past it, then returns with the intake link.
ScrollTrigger.create({ start: () => innerHeight * 0.16, end: () => innerHeight * 0.95, toggleClass: { targets: top, className: 'away' } });
ScrollTrigger.create({ start: () => innerHeight * 0.95, end: 99999999, toggleClass: { targets: top, className: 'past-open' } });
stage.start();
