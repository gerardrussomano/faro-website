import { ScrollTrigger } from '../motion/time';

/** The scroll turns night into first light. The far light pales with it, as every lamp does by day. */
export function dawn(mm: gsap.MatchMedia) {
  const box = document.querySelector<HTMLElement>('[data-dawn]')!, sky = (s: string) => box.querySelector<HTMLElement>(`[data-sky="${s}"]`)!, before = sky('before'), first = sky('first'), light = box.querySelector<HTMLElement>('[data-light]')!;
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const show = (p: number) => {
      const part = (a: number, b: number) => { const x = Math.min(1, Math.max(0, (p - a) / (b - a))); return x * x * (3 - 2 * x); };
      before.style.opacity = part(0, 0.52).toFixed(3); first.style.opacity = part(0.5, 1).toFixed(3); light.style.opacity = (1 - 0.85 * part(0.3, 1)).toFixed(3);
    };
    // First the night with the light on the water. The sky begins to change when the horizon is well in sight, and is done while the counter covers the sea.
    ScrollTrigger.create({ trigger: box, start: 'top 22%', end: () => `+=${innerHeight * 0.74}`, scrub: true, onUpdate: (s) => show(s.progress), onRefresh: (s) => show(s.progress) });
    return () => { before.style.opacity = first.style.opacity = light.style.opacity = ''; };
  });
}
