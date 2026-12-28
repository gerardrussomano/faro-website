import { calm, gsap, ScrollTrigger } from '../motion/time';

/** Scene 5. Each step puts the sheet in its next state. While the person checks, the scroll moves the pen. */
export function how(mm: gsap.MatchMedia) {
  const sheet = document.querySelector<HTMLElement>('[data-sheet]')!, steps = [...document.querySelectorAll<HTMLElement>('[data-step]')];
  const work = document.querySelector<HTMLElement>('[data-work]')!, upright = () => innerWidth / innerHeight <= 1.05;
  // On a phone the card and its caption stand still together. Checking gets the longest stretch of scroll, because there the pen has to be followed.
  const begins = [0, 0.48, 0.96, 1.82], head = () => parseFloat(getComputedStyle(work.querySelector('[data-desk]')!).top) || 0;
  const from = (i: number) => (upright() ? { trigger: work, start: () => `top+=${begins[i]! * innerHeight} top+=${head()}` } : { trigger: steps[i]!, start: 'top 45%' });
  const set = (n: number) => { sheet.dataset.state = work.dataset.at = String(n); if (calm.matches) sheet.style.setProperty('--p', n >= 2 ? '1' : '0'); };
  // A correction written near the edge of the paper starts further left, as a hand would.
  const fit = () => { const edge = sheet.getBoundingClientRect().right - 14; for (const h of sheet.querySelectorAll<HTMLElement>('.struck .hand')) { h.style.setProperty('--back', '0px'); const over = h.parentElement!.getBoundingClientRect().left + h.offsetLeft + h.offsetWidth - edge; if (over > 0) h.style.setProperty('--back', `${-over}px`); } };
  new ResizeObserver(fit).observe(sheet); document.fonts.addEventListener('loadingdone', fit);
  mm.add({ upright: '(max-aspect-ratio: 105/100)', wide: 'not all and (max-aspect-ratio: 105/100)', moving: '(prefers-reduced-motion: no-preference)' }, (now) => {
    set(0); steps.forEach((_, i) => { if (i) ScrollTrigger.create({ ...from(i), end: 99999999, onEnter: () => set(i), onLeaveBack: () => set(i - 1) }); });
    if (!now.conditions!.moving) return;
    const pen = { p: 0 }, draw = () => sheet.style.setProperty('--p', pen.p.toFixed(4)); draw();
    gsap.to(pen, { p: 1, ease: 'none', onUpdate: draw, scrollTrigger: { ...from(2), end: () => `+=${innerHeight * (upright() ? 0.58 : 0.62)}`, scrub: 0.4, invalidateOnRefresh: true } });
  });
}
