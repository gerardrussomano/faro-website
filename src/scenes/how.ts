import { calm, gsap, ScrollTrigger } from '../motion/time';

/** Where each step of scene 5 begins, in the page as it is now: for whoever turns their phone, see place.ts. */
let marks: ScrollTrigger[] = [];
export const stops = () => marks.map((m) => m.start);

/** Scene 5. The questions wait for their answers (-1). Each step puts the sheet in its next state. While the person checks, the scroll moves the pen. */
export function how(mm: gsap.MatchMedia) {
  const sheet = document.querySelector<HTMLElement>('[data-sheet]')!, steps = [...document.querySelectorAll<HTMLElement>('[data-step]')];
  const work = document.querySelector<HTMLElement>('[data-work]')!, upright = () => innerWidth / innerHeight <= 1.05, small = matchMedia('(max-aspect-ratio: 105/100) and (max-width: 599.98px), (max-aspect-ratio: 105/100) and (max-height: 799.98px), (max-height: 560px)'); // the small sheet has no room for both
  // On a phone the card and its caption stand still together. Checking gets the longest stretch of scroll, because there the pen has to be followed.
  // On a short phone a step is not shorter, or one swipe of the thumb would skip it.
  const begins = [0, 0.62, 1.24, 2.1], screen = () => (upright() ? Math.max(innerHeight, 844) : innerHeight), head = () => parseFloat(getComputedStyle(work.querySelector('[data-desk]')!).top) || 0;
  const from = (i: number) => (upright() ? { trigger: work, start: () => `top+=${begins[i]! * screen()} top+=${head()}` } : { trigger: steps[i]!, start: i ? 'top 45%' : 'top 70%' });
  // Between the answers alone and the answers with the draft, every word travels from its old place to its new one.
  const pieces = [...sheet.querySelectorAll<HTMLElement>('[data-piece]')], boxes = () => pieces.map((p) => { const r = p.getBoundingClientRect(); return { x: r.left, y: r.top, size: parseFloat(getComputedStyle(p).fontSize) * (r.height / (p.offsetHeight || 1)) }; });
  const travel = (change: () => void) => {
    const old = boxes(); for (const p of pieces) for (const a of p.getAnimations()) a.cancel();
    change(); const now = boxes();
    const heavy: KeyframeAnimationOptions = { duration: 750, easing: 'cubic-bezier(.33, 0, .12, 1)' };
    pieces.forEach((p, i) => {
      const a = old[i]!, b = now[i]!, size = p.tagName === 'S' ? 1 : a.size / b.size;
      const there = `translate(${a.x - b.x}px, ${a.y - b.y}px) scale(${size})`;
      if (!p.matches('i + i')) { p.animate({ transform: [there, 'none'] }, { ...heavy, delay: 120, fill: 'backwards' }); return; }
      // The second half of an answer stands under the first in one place and beside it in the other. On the way they would cross. So it is taken away here and written again there, never half transparent.
      // It stays away for a moment before and after the jump: the browser may show the new place one picture before it shows the new edge.
      const all = 'inset(-10% -2% -10% 0)', none = 'inset(-10% 100% -10% 0)';
      p.animate([{ transform: there, clipPath: all, offset: 0 }, { transform: there, clipPath: none, offset: 0.13 }, { transform: there, clipPath: none, offset: 0.2 }, { transform: 'none', clipPath: none, offset: 0.201 }, { transform: 'none', clipPath: none, offset: 0.76 }, { transform: 'none', clipPath: all, offset: 1 }], 1000);
    });
  };
  const goods = [...work.querySelectorAll('img')], answers = sheet.querySelector<HTMLElement>('.answers')!;
  const set = (n: number) => {
    if (n >= 0) for (const i of goods.splice(0)) i.loading = 'eager'; // the photographs of the finished site are there before it rises
    const was = Number(sheet.dataset.state), change = () => {
      // Drawn anew at the new place: the words travel there by themselves (travel), and a browser should not count that as a page that jumps.
      const fresh = !small.matches && was < 1 !== n < 1; if (fresh) { answers.style.display = 'none'; void answers.offsetHeight; }
      sheet.dataset.state = work.dataset.at = String(n); if (fresh) answers.style.display = '';
    };
    if (calm.matches || small.matches || was < 1 === n < 1) change(); else travel(change);
    if (calm.matches) sheet.style.setProperty('--p', n >= 2 ? '1' : '0');
  };
  // A correction written near the edge of the paper starts further left, as a hand would.
  const fit = () => { const edge = sheet.getBoundingClientRect().right - 14; for (const h of sheet.querySelectorAll<HTMLElement>('.struck .hand')) { h.style.setProperty('--back', '0px'); const over = h.parentElement!.getBoundingClientRect().left + h.offsetLeft + h.offsetWidth - edge; if (over > 0) h.style.setProperty('--back', `${-over}px`); } };
  new ResizeObserver(fit).observe(sheet); document.fonts.addEventListener('loadingdone', fit);
  mm.add({ upright: '(max-aspect-ratio: 105/100)', wide: 'not all and (max-aspect-ratio: 105/100)', moving: '(prefers-reduced-motion: no-preference)' }, (now) => {
    set(-1); marks = steps.map((_, i) => ScrollTrigger.create({ ...from(i), end: 99999999, onEnter: () => set(i), onLeaveBack: () => set(i - 1) }));
    if (!now.conditions!.moving) return;
    // The pen follows the scroll a little late. When the window changes shape it is at once where it belongs.
    const pen = { p: 0 }, draw = () => sheet.style.setProperty('--p', pen.p.toFixed(4)); draw();
    ScrollTrigger.create({ ...from(2), end: () => `+=${screen() * (upright() ? 0.58 : 0.62)}`,
      onUpdate: (s) => { gsap.to(pen, { p: s.progress, duration: 0.4, ease: 'power3', overwrite: true, onUpdate: draw }); },
      onRefresh: (s) => { gsap.killTweensOf(pen); pen.p = s.progress; draw(); } });
    return () => gsap.killTweensOf(pen);
  });
}
