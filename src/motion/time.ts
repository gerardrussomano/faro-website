import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/** The page's one clock. Seconds. */
export const TAP = 0.18;
export const TURN = 1.8;
/** A heavy lens on a mercury bath: quick to take, long to settle. The same curve as --heavy in tokens.css. */
export const heavy = (t: number) => {
  let a = 0, b = 1; // solve the bezier for x by halving
  for (let i = 0; i < 22; i++) {
    const m = (a + b) / 2, n = 1 - m;
    if (3 * n * n * m * 0.33 + 3 * n * m * m * 0.12 + m ** 3 < t) a = m; else b = m;
  }
  const m = (a + b) / 2, n = 1 - m;
  return 3 * n * m * m + m ** 3;
};
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
/** Chromium does not announce a change on an object whose `matches` was read just before. So listening is done on one that nobody reads. */
const ear = matchMedia('(prefers-reduced-motion: reduce)');
export const onCalm = (then: () => void) => ear.addEventListener('change', then);
export { gsap, ScrollTrigger };
