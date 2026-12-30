import { calm } from '../motion/time';

/**
 * The page goes from dark to light and back a few times. Read or skimmed, that is slow. But whoever races through
 * it could see more than three flashes in a second, and nobody should (WCAG 2.3.1).
 * So the faster the page goes by, the lower its light: at first a little, in a race down to a fifth. The page stays
 * visible, and what passes no longer flashes. When it slows down, the light comes back. Only for whoever shakes the
 * page up and down it goes out, until they stop.
 *
 * How much is needed was measured, not guessed. In eleven windows, how light the page is at every scroll position;
 * and with that some seven thousand rides, counted as the guideline does. See decision 99.
 */
type Curve = [screens: number, light: number][]; // so many screens in the last second, and so much of the light is taken away
const PHONE: Curve = [[1.8, 0], [2.4, 0.4], [3.2, 0.8]]; // a small window shows few things at once
const WIDE: Curve = [[1.1, 0], [1.4, 0.4], [2, 0.8]];
const CALM: Curve = [[0.9, 0], [1.2, 0.5], [1.6, 0.8]]; // the still version is shorter, so dark and light are closer together
const along = (curve: Curve, x: number) => { let [a, from] = curve[0]!; for (const [b, to] of curve) { if (x < b) return from + (to - from) * Math.max(0, (x - a) / (b - a || 1)); a = b; from = to; } return from; };

export function rush() {
  const lid = document.createElement('div'); lid.className = 'lid'; document.body.append(lid);
  const day = document.querySelector<HTMLElement>('[data-scene="counter"]')!;
  let steps: [at: number, screens: number][] = [], y = scrollY, way = 0, turned = y, turns: number[] = [], shut = false, taken = 0, closed = 0, last = 0, running = false;
  const since = (now: number, ms: number) => steps.reduce((sum, [at, d]) => (at > now - ms ? sum + d : sum), 0);
  /** Screens in the last second. At a great speed it does not wait for that second to pass. */
  const pace = (now: number) => since(now, 1000) + Math.max(0, since(now, 200) * 5 - 4.6) * 0.3;

  const frame = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now; now = performance.now();
    steps = steps.filter(([at]) => at > now - 1000); turns = turns.filter((at) => at > now - 1150);
    const p = pace(now), want = along(calm.matches ? CALM : Math.min(innerWidth, innerHeight) < 500 ? PHONE : WIDE, p);
    if (turns.length > 1) shut = true; else if (!turns.length && p < 1.5) shut = false;
    taken += (want - taken) * (1 - Math.exp(-dt / (want > taken ? 0.03 : 0.8)));
    closed = Math.min(1, Math.max(0, closed + (shut ? dt / 0.05 : -dt / 0.25)));
    if (closed < 0.5) lid.classList.toggle('light', day.getBoundingClientRect().top < innerHeight / 2); // over the night it is dark, over the day light
    const all = 1 - (1 - taken) * (1 - closed); running = all > 0.004 || p > 0;
    lid.style.visibility = all > 0.004 ? 'visible' : 'hidden'; lid.style.opacity = all.toFixed(3);
    if (running) requestAnimationFrame(frame); else taken = 0;
  };
  addEventListener('scroll', () => {
    const now = performance.now(), d = (scrollY - y) / innerHeight, go = Math.sign(d);
    if (go && go !== way) { if (Math.abs(y - turned) > innerHeight * 0.4 && pace(now) > 1.2) turns.push(now); way = go; turned = y; }
    y = scrollY; steps.push([now, Math.abs(d) > 0.8 ? 0.5 : Math.abs(d)]); // more than that in one go is a jump, not a race
    if (!running) { running = true; last = now; requestAnimationFrame(frame); }
  }, { passive: true });
}
