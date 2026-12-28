import { calm, gsap, ScrollTrigger } from '../motion/time';

/** Scene 5. Each step puts the sheet in its next state. While the person checks, the scroll moves the pen. */
export function how(mm: gsap.MatchMedia) {
  const sheet = document.querySelector<HTMLElement>('[data-sheet]')!, steps = [...document.querySelectorAll<HTMLElement>('[data-step]')];
  const upright = () => innerWidth / innerHeight <= 1.05, line = () => (upright() ? 'top 88%' : 'top 45%');
  const set = (n: number) => { sheet.dataset.state = String(n); if (calm.matches) sheet.style.setProperty('--p', n >= 2 ? '1' : '0'); };
  // A correction written near the edge of the paper starts further left, as a hand would.
  const fit = () => { const edge = sheet.getBoundingClientRect().right - 14; for (const h of sheet.querySelectorAll<HTMLElement>('.struck .hand')) { h.style.setProperty('--back', '0px'); const over = h.parentElement!.getBoundingClientRect().left + h.offsetLeft + h.offsetWidth - edge; if (over > 0) h.style.setProperty('--back', `${-over}px`); } };
  new ResizeObserver(fit).observe(sheet); document.fonts.addEventListener('loadingdone', fit);
  set(0);
  steps.forEach((li, i) => { if (i) ScrollTrigger.create({ trigger: li, start: line, end: 99999999, onEnter: () => set(i), onLeaveBack: () => set(i - 1) }); });
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const pen = { p: 0 }, draw = () => sheet.style.setProperty('--p', pen.p.toFixed(4)); draw();
    gsap.to(pen, { p: 1, ease: 'none', onUpdate: draw, scrollTrigger: { trigger: steps[2], start: line, end: () => `+=${innerHeight * (upright() ? 0.3 : 0.62)}`, scrub: 0.4, invalidateOnRefresh: true } });
    return () => { set(Number(sheet.dataset.state)); };
  });
}
