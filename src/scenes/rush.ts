import { calm } from '../motion/time';
import { speed, streams } from './pace';

/**
 * The page goes from dark to light and back a few times. Read or skimmed, that is slow. But whoever drags the
 * scrollbar to and fro could see more than three flashes in a second, and nobody should (WCAG 2.3.1).
 * So this follows what the window really shows, at eight places: how light is it there, and how often did it turn
 * from lighter to darker or back in the last second? Two turns are one flash. The window keeps one colour, until
 * the scroll is calm again, after the fifth turn or after going back and forth twice, and when the page flies by
 * at the first turn or the first time it goes back. Skimming never gets that far.
 */
const PLACES = [0.13, 0.38, 0.62, 0.87].flatMap((y) => [0.2, 0.75].map((x) => ({ x, y }))), SECOND = 1000, TURNS = 5;
const flying = (at = 7) => speed() > at * Math.max(1, 700 / innerHeight); // in screens a second; on a phone on its side a screen is soon passed
const LIGHT = '[data-field], [data-go]', DARK = '[data-basket], [data-send]'; // light things in the night, dark things in the day
const NIGHT = 0, LIT = 1, BRIGHT = 2;

export function rush(glow: () => number) {
  const lid = document.createElement('div'); lid.className = 'lid'; document.body.append(lid);
  const $ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)], [lens, hold, site, day] = ['[data-scene="lens"]', '[data-hold]', '[data-site]', '[data-scene="counter"]'].map((s) => $(s)[0]), light = $(LIGHT), dark = $(DARK);
  const turns: number[][] = PLACES.map(() => []), was = PLACES.map(() => -1), way = PLACES.map(() => 0); let watch = 0, y = scrollY, turned = y, down = 0, flew = false; const rounds: number[] = [];

  /** How far the scroll is through a scene that stays in the window, or -1 where it does not stay. */
  const through = (r: DOMRect) => (r.height - innerHeight > 1 ? -r.top / (r.height - innerHeight) : -1);
  const over = (r: DOMRect, at: number) => r.height > 0 && r.top <= at && r.bottom > at;
  const look = () => {
    const box = (e: HTMLElement) => e.getBoundingClientRect(), L = box(lens), P = box(site), p = through(box(hold)), burns = glow() > 0.18, tall = innerWidth / innerHeight < 1.05, D = box(day).top, lights = light.map(box), darks = dark.map(box);
    return PLACES.map(({ x, y }) => {
      const at = y * innerHeight;
      if (D <= at) return darks.some((r) => over(r, at)) ? NIGHT : LIT;
      if (over(P, at)) { const beam = tall ? 0.27 + 0.42 * y : 0.29 + 0.45 * x; return calm.matches || p > beam + 0.09 ? LIT : p > beam - 0.09 ? BRIGHT : NIGHT; } // the old page is dim, the beam is bright, the new page is light
      if (over(L, at) && burns && y > 0.3 && y < 0.7) return LIT;
      return lights.some((r) => over(r, at)) ? LIT : NIGHT;
    });
  };
  const see = (shown: number[]) => shown.forEach((now, i) => { const to = Math.sign(now - was[i]); if (was[i] >= 0 && to && to !== way[i]) { turns[i].push(performance.now()); way[i] = to; } was[i] = now; });
  const count = (list: number[]) => { const since = performance.now() - SECOND; while (list[0] < since) list.shift(); return list.length; };
  const most = () => Math.max(...turns.map(count));

  /** The night, or from the counter on the day. The colour is set before the lid closes, and only fades to the other one if a race crosses from one to the other. */
  const colour = () => { const light = day.getBoundingClientRect().top < innerHeight / 2; lid.classList.toggle('light', light); return light ? LIT : NIGHT; };
  const lift = () => { const tone = colour(); see(PLACES.map(() => tone)); if (speed() > 2 || most() > 3 || count(rounds) > 1) return; lid.classList.remove('down'); clearInterval(watch); watch = 0; see(look()); };
  see(look());
  addEventListener('scroll', () => {
    const far = Math.abs(scrollY - y) / innerHeight, go = Math.sign(scrollY - y); y = scrollY;
    if (far > 0.8) { down = 0; turned = y; } // a jump, not a race
    else if (go && go !== down) { if (Math.abs(y - turned) > innerHeight * 0.5 && speed() > 2) { rounds.push(performance.now()); if (flew) rounds.push(performance.now()); } down = go; turned = y; flew = false; }
    if (watch) return;
    see(look()); const fast = flying(); flew ||= flying(5); if (!streams() || (count(rounds) < 2 && most() < (fast ? 1 : TURNS))) return;
    const tone = colour(); lid.getBoundingClientRect(); lid.classList.add('down'); see(PLACES.map(() => tone)); watch = window.setInterval(lift, 50);
  }, { passive: true });
}
