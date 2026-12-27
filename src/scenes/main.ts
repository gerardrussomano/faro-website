import { calm, ScrollTrigger } from '../motion/time';
import { Stage } from '../lens/stage';

const stage = new Stage();
const top = document.querySelector('[data-top]')!;

if (!calm.matches) {
  ScrollTrigger.create({
    trigger: '[data-scene="lens"]', start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: (s) => stage.setHero(s.progress),
    onRefresh: (s) => stage.setHero(s.progress),
  });
}
// The name steps aside while the opening text scrolls past it, then returns with the intake link.
ScrollTrigger.create({ start: () => innerHeight * 0.1, end: () => innerHeight * 0.95, toggleClass: { targets: top, className: 'away' } });
ScrollTrigger.create({ start: () => innerHeight * 0.95, end: 99999999, toggleClass: { targets: top, className: 'past-open' } });
stage.start();
