import { calm } from '../motion/time';

/**
 * The page goes from dark to light and back a few times. Read or skimmed, that is slow. But whoever races through
 * it could see more than three flashes in a second, and nobody should (WCAG 2.3.1).
 *
 * So whoever races sees the night fall. It belongs to the night part of the page and ends where the day begins. The day stays clear at any speed:
 * - under two screens a second nothing happens at all;
 * - above it the night gets darker once, so far that all words stay readable, and stays so until the race is over;
 * - only who keeps racing sees it go nearly dark. A flick is no race, however
 *   hard: it dies out from the start. And as soon as the race slows down, the words are readable again;
 * - for whoever shakes the page up and down the light goes out everywhere, until they stop.
 *
 * The numbers were measured: how light the page is at every scroll position, in eleven windows, with thousands of
 * rides over it, counted as the guideline does. See decision 110.
 */
const READABLE = 0.36, DARK = 0.85;
type Limits = { dusk: number; dark: number; held: number; pushes: number }; // screens in the last second, how many seconds it may not slow down, and how many pushes make a race
const MOVING: Limits = { dusk: 2, dark: 2.9, held: 0.45, pushes: 5 };
const STILL: Limits = { dusk: 2, dark: 2.3, held: 0.45, pushes: 4 }; // the still version is shorter, so dark and light are closer together

export function rush() {
  const lid = document.createElement('div'); lid.className = 'lid'; document.body.append(lid);
  const day = document.querySelector<HTMLElement>('#shop-counter')!;
  let steps: [at: number, screens: number][] = [], y = scrollY, way = 0, turned = y, turns: number[] = [], shut = false, night = 0, closed = 0, last = 0, tab = 0, running = false;
  let goal = 0, race = 0, pushes: number[] = [];
  /** Screens a second, between so many and so many milliseconds ago. */
  const speed = (now: number, from: number, to = 0) => steps.reduce((sum, [at, d]) => (at > now - from && at <= now - to ? sum + d : sum), 0) / ((from - to) / 1000);
  /** Screens in the last second, just under it, or a key pressed every half second would count three times. At a great speed it does not wait for that second to pass. */
  const pace = (now: number) => speed(now, 960) * 0.96 + Math.max(0, speed(now, 200) - 7) * 0.3;

  const frame = (at: number) => {
    const dt = Math.min(0.1, (at - last) / 1000), now = performance.now(), limits = calm.matches ? STILL : MOVING; last = at;
    steps = steps.filter(([t]) => t > now - 1000); turns = turns.filter((t) => t > now - 1150); pushes = pushes.filter((t) => t > now - 1100);
    const p = pace(now), quick = speed(now, 300);
    if (turns.length > 1) shut = true; else if (!turns.length && p < 1.5) shut = false;
    if (speed(now, 500) < 1 || speed(now, 320) < 0.4) { // longer than the rest between two quick keys, or the night would flicker itself
      race = 0; goal = 0; }
    else if (pushes.length >= limits.pushes) race = Infinity;
    else if (race < Infinity) race = speed(now, 200) >= speed(now, 400, 200) * 0.8 ? race + dt : 0; // how long it has not slowed down
    if (goal === DARK && quick < 2) { goal = READABLE; if (race < Infinity) race = 0; }
    if (!goal && p > limits.dusk && quick >= 1.2) goal = READABLE;
    if (p > limits.dark && race >= limits.held && quick >= 2) goal = DARK;
    const ease = (from: number, to: number, down: number) => from + (to - from) * (1 - Math.exp(-dt / (to > from ? down : 0.14)));
    night = ease(night, goal, 0.03);
    closed = Math.min(1, Math.max(0, closed + (shut ? dt / 0.05 : -dt / 0.25)));
    const all = (x: number) => 1 - (1 - x) * (1 - closed), seen = all(night) > 0.004; running = seen || p > 0;
    lid.style.visibility = seen ? 'visible' : 'hidden';
    if (seen) for (const [name, value] of [['--night', all(night).toFixed(3)], ['--all', closed.toFixed(3)], ['--dawn', `${Math.round(day.getBoundingClientRect().top)}px`]] as const) lid.style.setProperty(name, value);
    if (running) requestAnimationFrame(frame); else night = 0;
  };
  // Real keys and fingers are counted. Told from the speed alone, the last tremble of a flick looked like a hammered key.
  for (const push of ['keydown', 'touchstart'] as const) addEventListener(push, () => { pushes.push(performance.now()); }, { passive: true });
  addEventListener('focusin', () => { tab = performance.now(); });
  addEventListener('scroll', () => {
    const now = performance.now(), d = (scrollY - y) / innerHeight, go = Math.sign(d);
    if (go && go !== way) { if (Math.abs(y - turned) > innerHeight * 0.4 && pace(now) > 2) turns.push(now); way = go; turned = y; }
    y = scrollY; steps.push([now, now - tab < 120 ? 0 : Math.abs(d) > 1 ? 0.5 : Math.abs(d)]); // more than that in one go is a jump, and going to the next button is no race either
    if (!running) { running = true; last = now; requestAnimationFrame(frame); }
  }, { passive: true });
}
