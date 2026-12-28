import { calm } from '../motion/time';
import { speed, streams } from './pace';

/**
 * The page goes from dark to light and back a few times. Read or skimmed, that is slow. But whoever drags the
 * scrollbar to and fro could see more than three flashes in a second, and nobody should (WCAG 2.3.1).
 * So this follows what the window really shows, at eight places: how light is it there, and how often did it turn
 * from lighter to darker or back in the last second? As in the guideline, a turn is a change of a tenth of full
 * light, and two turns are one flash. After the sixth turn, before there can be a fourth flash, or after going back
 * and forth twice, the window keeps one colour until the scroll is calm again. When the page flies by it does so
 * at the first turn or the first time it goes back. Skimming seldom gets that far.
 */
const PLACES = [0.13, 0.38, 0.62, 0.87].flatMap((y) => [0.2, 0.75].map((x) => ({ x, y }))), SECOND = 1150, TURNS = 6; // a second, and a little to be sure
const flying = (at = 7) => speed() > at * Math.max(1, 700 / innerHeight); // in screens a second; on a phone on its side a screen is soon passed
// How light things are, as measured in pictures of the page: 0 is black, 1 is white. A small thing counts for less, and a button in the night not at all.
const NIGHT = 0.02, OLD = 0.13, LAMP = 0.35, FIELD = 0.45, SITE = 0.5, DAY = 0.65, WHITE = 0.88, BAR = 0.3, SEND = 0.45, TURN = 0.1;

export function rush(glow: () => number) {
  const lid = document.createElement('div'); lid.className = 'lid'; document.body.append(lid);
  const $ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)], [lens, hold, site, day, pass, dawn, sheet] = ['[data-scene="lens"]', '[data-hold]', '[data-site]', '[data-scene="counter"]', '[data-scene="pass"]', '[data-dawn]', '[data-sheet]'].map((s) => $(s)[0]);
  const things: [HTMLElement, number][] = [['[data-field]', FIELD], ['.front', SITE], ['.back', WHITE], ['[data-basket]', BAR], ['[data-sheet]', WHITE], ['[data-send]', SEND]].flatMap(([s, v]) => $(s as string).map((e): [HTMLElement, number] => [e, v as number])); // what lies on top comes last
  const turns: number[][] = PLACES.map(() => []), high = PLACES.map(() => -1), low = PLACES.map(() => 2), way = PLACES.map(() => 0); let watch = 0, y = scrollY, turned = y, down = 0, flew = false; const rounds: number[] = [];

  /** How far the scroll is through a scene that stays in the window, or -1 where it does not stay. */
  const through = (r: DOMRect) => (r.height - innerHeight > 1 ? -r.top / (r.height - innerHeight) : -1);
  /** Where everything is now: the top, bottom, left and right of each thing in the window, and how far two scenes are. */
  const where = () => {
    const box = (e: HTMLElement) => { const r = e.getBoundingClientRect(); return [r.top, r.bottom, r.left, r.right]; };
    return { boxes: [site, lens, dawn, day, pass, ...things.map(([e]) => e)].map(box), swept: through(hold.getBoundingClientRect()), morning: through(dawn.getBoundingClientRect()) };
  };
  type Where = ReturnType<typeof where>;
  const between = (a: Where, b: Where, part: number): Where => { const mix = (x: number, y: number) => x + (y - x) * part; return { boxes: b.boxes.map((r, i) => r.map((v, k) => mix(a.boxes[i][k], v))), swept: mix(a.swept, b.swept), morning: mix(a.morning, b.morning) }; };
  /** How light it is at the eight places when everything is there. */
  const look = ({ boxes: [P, L, M, D, W, ...rest], swept, morning }: Where) => {
    const burns = glow() > 0.18, tall = innerWidth / innerHeight < 1.05, live = sheet.dataset.state === '3';
    return PLACES.map(({ x, y }) => {
      const at = y * innerHeight, over = (r: number[], x = 0.5) => r[1] > r[0] && r[0] <= at && r[1] > at && r[2] <= x * innerWidth && r[3] > x * innerWidth;
      const top = rest.findLastIndex((r) => over(r, x)), thing = top < 0 ? undefined : live && things[top][0] === sheet ? SITE : things[top][1];
      if (D[0] <= at) return thing ?? DAY;
      if (over(P)) { const beam = tall ? 0.27 + 0.42 * y : 0.29 + 0.45 * x; return calm.matches || swept > beam + 0.09 ? SITE : swept > beam - 0.09 ? WHITE : OLD; } // the old page is dim, the beam is bright, the new page is light
      if (over(L) && W[0] > at && burns && y > 0.3 && y < 0.7) return LAMP;
      if (over(M) && y > 0.2) return Math.min(0.55, Math.max(NIGHT, y < 0.5 ? 0.15 + morning * 0.8 : morning * 1.4 - 0.1)); // the sky, and the sea after it
      return thing ?? NIGHT;
    });
  };
  const see = (shown: number[]) => shown.forEach((now, i) => {
    if (way[i] >= 0) high[i] = Math.max(high[i], now); if (way[i] <= 0) low[i] = Math.min(low[i], now);
    const to = way[i] >= 0 && high[i] - now >= TURN ? -1 : way[i] <= 0 && now - low[i] >= TURN ? 1 : 0; if (!to) return;
    turns[i].push(performance.now()); way[i] = to; high[i] = low[i] = now;
  });
  const count = (list: number[]) => { const since = performance.now() - SECOND; while (list[0] < since) list.shift(); return list.length; };
  const most = () => Math.max(...turns.map(count));

  /** The night, or from the counter on the day. The colour is set before the lid closes, and only fades to the other one if a race crosses from one to the other. */
  const colour = () => { const light = day.getBoundingClientRect().top < innerHeight / 2; lid.classList.toggle('light', light); return light ? DAY : NIGHT; };
  const lift = () => { const tone = colour(); see(PLACES.map(() => tone)); if (speed() > 2 || most() > 3 || count(rounds) > 1) return; lid.classList.remove('down'); clearInterval(watch); watch = 0; see(look(last = where())); };
  let last = where(); see(look(last));
  addEventListener('scroll', () => {
    const far = Math.abs(scrollY - y) / innerHeight, go = Math.sign(scrollY - y); y = scrollY;
    if (far > 0.8) { down = 0; turned = y; } // a jump, not a race
    else if (go && go !== down) { if (Math.abs(y - turned) > innerHeight * 0.5 && speed() > 2) { rounds.push(performance.now()); if (flew) rounds.push(performance.now()); } down = go; turned = y; flew = false; }
    if (watch) return;
    const now = where(), steps = far > 0.8 ? 1 : Math.max(1, Math.ceil(far / 0.05)); // a narrow thing can pass a place between two frames
    for (let step = 1; step <= steps; step++) see(look(between(last, now, step / steps)));
    last = now; const fast = flying(); flew ||= flying(5); if (!streams() || (count(rounds) < 2 && most() < (fast ? 1 : TURNS))) return;
    const tone = colour(); lid.getBoundingClientRect(); lid.classList.add('down'); see(PLACES.map(() => tone)); watch = window.setInterval(lift, 50);
  }, { passive: true });
}
