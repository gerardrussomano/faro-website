import { calm } from '../motion/time';

/**
 * The page goes from dark to light and back a few times. Read or skimmed, that is slow. But whoever races through
 * it could see more than three flashes in a second, and nobody should (WCAG 2.3.1).
 * Below a certain speed that cannot happen, so there nothing happens here. Above it the light goes down in two steps:
 * first so far that all words stay readable, and in a real race further. It is always a shadow, never a pale cover:
 * a shadow takes as much from the paper as from the ink. Once the page stands still, it is gone.
 * Only for whoever shakes the page up and down it goes out, until they stop.
 *
 * Where each step lies was measured: how light the page is at every scroll position, in eleven windows, with
 * thousands of rides over it, counted as the guideline does. See decision 102.
 */
type Curve = [screens: number, dark: number][]; // so many screens in the last second, and so dark is the shadow
const PHONE: Curve = [[2.4, 0], [2.8, 0.38], [3.1, 0.38], [3.6, 0.8]]; // a small window shows few things at once
const WIDE: Curve = [[1.6, 0], [1.9, 0.38], [2.3, 0.38], [2.8, 0.8]];
const CALM: Curve = [[1.1, 0], [1.3, 0.38], [1.75, 0.38], [2.15, 0.8]]; // the still version is shorter, so dark and light are closer together
const along = (curve: Curve, x: number) => { let [a, from] = curve[0]!; for (const [b, to] of curve) { if (x < b) return from + (to - from) * Math.max(0, (x - a) / (b - a || 1)); a = b; from = to; } return from; };

export function rush() {
  const lid = document.createElement('div'); lid.className = 'lid'; document.body.append(lid);
  let steps: [at: number, screens: number][] = [], y = scrollY, way = 0, turned = y, turns: number[] = [], shut = false, taken = 0, closed = 0, last = 0, tab = 0, running = false;
  const since = (now: number, ms: number) => steps.reduce((sum, [at, d]) => (at > now - ms ? sum + d : sum), 0);
  /** Screens in the last second. At a great speed it does not wait for that second to pass. */
  const pace = (now: number) => since(now, 1000) + Math.max(0, since(now, 200) * 5 - 4.6) * 0.3;

  const frame = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now; now = performance.now();
    steps = steps.filter(([at]) => at > now - 1000); turns = turns.filter((at) => at > now - 1150);
    const p = pace(now), slow = since(now, 350) / 0.35 < 1.2; let want = along(calm.matches ? CALM : Math.min(innerWidth, innerHeight) < 500 ? PHONE : WIDE, p); if (slow) want = Math.min(want, 0.3); // whoever slows down is about to read
    const still = since(now, 200) < 0.03; // longer than the lull between two quick keys, or the shadow would flicker itself
    if (still) { shut = false; turns = []; } else if (turns.length > 1) shut = true; else if (!turns.length && p < 1.5) shut = false;
    taken += ((still ? 0 : want) - taken) * (1 - Math.exp(-dt / (still ? 0.09 : want > taken ? 0.03 : slow ? 0.12 : 0.8)));
    closed = Math.min(1, Math.max(0, closed + (shut ? dt / 0.05 : -dt / 0.25)));
    const all = 1 - (1 - taken) * (1 - closed); running = all > 0.004 || p > 0;
    lid.style.visibility = all > 0.004 ? 'visible' : 'hidden'; lid.style.opacity = all.toFixed(3);
    if (running) requestAnimationFrame(frame); else taken = 0;
  };
  addEventListener('focusin', () => { tab = performance.now(); });
  addEventListener('scroll', () => {
    const now = performance.now(), d = (scrollY - y) / innerHeight, go = Math.sign(d);
    if (go && go !== way) { if (Math.abs(y - turned) > innerHeight * 0.4 && pace(now) > 2) turns.push(now); way = go; turned = y; }
    y = scrollY; steps.push([now, now - tab < 120 ? 0 : Math.abs(d) > 1 ? 0.5 : Math.abs(d)]); // more than that in one go is a jump, and going to the next button is no race either
    if (!running) { running = true; last = now; requestAnimationFrame(frame); }
  }, { passive: true });
}
