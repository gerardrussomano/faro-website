import { calm, gsap, ScrollTrigger } from '../motion/time';

/** Where each step of scene 5 begins, in the page as it is now: for whoever turns their phone, see place.ts. */
let marks: ScrollTrigger[] = [];
export const stops = () => marks.map((m) => m.start);

/** Scene 5. The questions wait for their answers (-1). Each step puts the sheet in its next state. While the person checks, the scroll moves the pen. */
export function how(mm: gsap.MatchMedia) {
  const sheet = document.querySelector<HTMLElement>('[data-sheet]')!, steps = [...document.querySelectorAll<HTMLElement>('[data-step]')];
  const work = document.querySelector<HTMLElement>('[data-work]')!, upright = () => innerWidth / innerHeight <= 1.05, small = matchMedia('(max-aspect-ratio: 105/100), (max-height: 560px)'); // the small sheet has no room for both
  // On a phone the card and its caption stand still together. Checking gets the longest stretch of scroll, because there the pen has to be followed.
  // On a short phone a step is not shorter, or one swipe of the thumb would skip it.
  const begins = [0, 0.62, 1.24, 2.1], screen = () => (upright() ? Math.max(innerHeight, 844) : innerHeight), head = () => parseFloat(getComputedStyle(work.querySelector('[data-desk]')!).top) || 0;
  const from = (i: number) => (upright() ? { trigger: work, start: () => `top+=${begins[i]! * screen()} top+=${head()}` } : { trigger: steps[i]!, start: i ? 'top 45%' : 'top 70%' });
  // Between the answers alone and the answers with the draft, every word travels from its old place to its new one.
  const pieces = [...sheet.querySelectorAll<HTMLElement>('[data-piece]')], boxes = () => pieces.map((p) => { const r = p.getBoundingClientRect(); return { x: r.left, y: r.top, size: parseFloat(getComputedStyle(p).fontSize) * (r.height / (p.offsetHeight || 1)) }; });
  const travel = (change: () => void) => {
    const old = boxes(); for (const p of pieces) for (const a of p.getAnimations()) a.cancel();
    change(); const now = boxes();
    const heavy = { duration: 750, easing: 'cubic-bezier(.33, 0, .12, 1)' }, late = { duration: 800, easing: 'cubic-bezier(.6, 0, .2, 1)' }, early = { ...heavy, duration: 500 }, shrinks = now[1]!.size < old[1]!.size;
    const up = (i: number) => old[i]!.y - now[i]!.y;
    pieces.forEach((p, i) => {
      const a = old[i]!, b = now[i]!, size = p.tagName === 'S' ? 1 : a.size / b.size, second = p.matches('i + i'), lead = second ? i - 1 : i;
      p.animate({ translate: [`0 ${up(lead)}px`, '0 0'] }, heavy);
      // The second half of an answer goes round the first: aside before it goes up, and down before it goes back.
      if (second) p.animate({ translate: [`0 ${up(i) - up(lead)}px`, '0 0'] }, { ...(shrinks ? late : early), composite: 'add' });
      p.animate({ transform: [`translateX(${a.x - b.x}px) scale(${size})`, 'none'] }, second ? (shrinks ? early : late) : heavy);
    });
  };
  const set = (n: number) => {
    const was = Number(sheet.dataset.state), change = () => { sheet.dataset.state = work.dataset.at = String(n); };
    if (calm.matches || small.matches || was < 1 === n < 1) change(); else travel(change);
    if (calm.matches) sheet.style.setProperty('--p', n >= 2 ? '1' : '0');
  };
  // A correction written near the edge of the paper starts further left, as a hand would.
  const fit = () => { const edge = sheet.getBoundingClientRect().right - 14; for (const h of sheet.querySelectorAll<HTMLElement>('.struck .hand')) { h.style.setProperty('--back', '0px'); const over = h.parentElement!.getBoundingClientRect().left + h.offsetLeft + h.offsetWidth - edge; if (over > 0) h.style.setProperty('--back', `${-over}px`); } };
  new ResizeObserver(fit).observe(sheet); document.fonts.addEventListener('loadingdone', fit);
  mm.add({ upright: '(max-aspect-ratio: 105/100)', wide: 'not all and (max-aspect-ratio: 105/100)', moving: '(prefers-reduced-motion: no-preference)' }, (now) => {
    set(-1); marks = steps.map((_, i) => ScrollTrigger.create({ ...from(i), end: 99999999, onEnter: () => set(i), onLeaveBack: () => set(i - 1) }));
    if (!now.conditions!.moving) return;
    const pen = { p: 0 }, draw = () => sheet.style.setProperty('--p', pen.p.toFixed(4)); draw();
    gsap.to(pen, { p: 1, ease: 'none', onUpdate: draw, scrollTrigger: { ...from(2), end: () => `+=${screen() * (upright() ? 0.58 : 0.62)}`, scrub: 0.4, invalidateOnRefresh: true } });
  });
}
