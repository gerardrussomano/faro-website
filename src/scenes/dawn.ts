import { ScrollTrigger } from '../motion/time';

/** The scroll turns night into first light. The far light pales with it, as every lamp does by day. */
export function dawn(mm: gsap.MatchMedia) {
  const box = document.querySelector<HTMLElement>('[data-dawn]')!, sky = (s: string) => box.querySelector<HTMLElement>(`[data-sky="${s}"]`)!, before = sky('before'), first = sky('first'), light = box.querySelector<HTMLElement>('[data-light]')!;
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const show = (p: number) => { const t = Math.min(1, Math.max(0, (p - 0.08) / 0.76)), part = (a: number, b: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); }; before.style.opacity = part(0, 0.55).toFixed(3); first.style.opacity = part(0.45, 1).toFixed(3); light.style.opacity = (1 - 0.8 * part(0.4, 1)).toFixed(3); };
    // The sky begins to change while it is still coming in, and is done when the counter begins to cover it.
    ScrollTrigger.create({ trigger: box, start: 'top 65%', end: () => `+=${innerHeight * 0.95}`, scrub: true, onUpdate: (s) => show(s.progress), onRefresh: (s) => show(s.progress) });
    return () => { before.style.opacity = first.style.opacity = light.style.opacity = ''; };
  });
}
