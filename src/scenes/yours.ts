import { calm, gsap, heavy, ScrollTrigger, TURN } from '../motion/time';
import { en } from '../content/en';
import { fit } from '../sketches/fit';
import { hair } from '../sketches/hair';
import { aim, spread } from './beam';
import { Lamp } from './lamp';
import { rhythmOf, runs, tidy, type Rhythm } from './rhythm';
import { tell, visitor, type Trade } from './visitor';

/**
 * Scene 3. A name becomes a rhythm, the lens plays it, and its beam draws a homepage with that name.
 * Everything happens in this browser; nothing is sent anywhere.
 */
const t = en.yours;
const FONT: Record<Trade, string> = { bakery: '"Bagel Fat One"', table: '"Young Serif"', hair: '"Bodoni Moda"', build: '900 1em "Big Shoulders"', shop: 'Shrikhand', practice: '700 1em "Atkinson Hyperlegible Next"', other: '900 1em Anybody' };

export function inWords(r: Rhythm) {
  const w = t.rhythm, said = runs(r.flashes).map(({ long, n }, i) => `${w.counts[n]} ${long ? w.long : w.short}${i ? '' : ` ${n > 1 ? w.flashes : w.flash}`}`);
  const all = `${said.join(', ')}, ${w.dark.replace('{n}', w.counts[r.rest])}.`;
  return all;
}

export function yours() {
  const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
  const form = $<HTMLFormElement>('[data-yours]'), field = $('[data-field]'), made = $('[data-made]'), input = $<HTMLInputElement>('[data-name-field]');
  const told = $('[data-told]'), wrong = $('[data-wrong]'), pause = $<HTMLButtonElement>('[data-pause]'), go = $('[data-go]'), glare = field.querySelector<HTMLElement>('.beam-glare')!;
  const lamp = new Lamp($('[data-night]'), $('[data-strip]'), $('[data-far]'));
  let sheet: HTMLElement | null = null, sweep: gsap.core.Tween | null = null, job = 0, wait = 0;

  // ---- the rhythm
  const speak = () => { const r = rhythmOf(visitor.name || en.header.name); lamp.play(r); const said = inWords(r); told.textContent = visitor.name ? said[0].toUpperCase() + said.slice(1) : t.rhythm.ours + said; };
  input.addEventListener('input', () => {
    tell({ name: tidy(input.value) }); wrong.textContent = '';
    clearTimeout(wait); wait = window.setTimeout(() => { speak(); rewrite(); }, 260); // when the typing rests
  });
  // A long name is written smaller, so that all of it can be read.
  const shrink = () => { input.style.removeProperty('--fit'); const over = input.scrollWidth / input.clientWidth; if (over > 1) input.style.setProperty('--fit', `${Math.max(19, (parseFloat(getComputedStyle(input).fontSize) / over) * 0.98)}px`); };
  input.addEventListener('input', shrink); new ResizeObserver(shrink).observe(form);
  let still = false;
  pause.addEventListener('click', () => { still = !still; lamp.pause(still); pause.textContent = still ? t.play : t.pause; });
  const pausable = () => { pause.hidden = calm.matches; }; calm.addEventListener('change', pausable); pausable();

  // ---- the sketch
  const write = (on: HTMLElement) => {
    for (const e of on.querySelectorAll<HTMLElement>('[data-name]')) fit(e, visitor.name);
    for (const e of on.querySelectorAll<HTMLCanvasElement>('[data-hair]')) hair(e, visitor.name);
  };
  const label = () => {
    go.textContent = t.go.replace('{name}', visitor.name); go.classList.toggle('long', visitor.name.length > 30);
    field.setAttribute('aria-label', t.seen.replace('{name}', visitor.name).replace('{what}', t.kinds[visitor.trade as Trade].what));
  };
  const rewrite = () => { if (sheet && visitor.name) { write(sheet); label(); } };
  new ResizeObserver(() => { if (sheet) write(sheet); }).observe(field);

  form.addEventListener('change', (e) => { const r = e.target as HTMLInputElement; if (r.name === 'trade') { tell({ trade: r.value as Trade }); wrong.textContent = ''; } });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!visitor.name) { wrong.textContent = t.needName; input.focus(); return; }
    if (!visitor.trade) { wrong.textContent = t.needTrade; form.querySelector<HTMLInputElement>('[name="trade"]')!.focus(); return; }
    const mine = ++job, trade = visitor.trade, first = made.hidden;
    sweep?.progress(1);
    made.hidden = false; if (first) ScrollTrigger.refresh();
    label();
    const next = document.createElement('div'); next.className = 'sheet beam-fan'; next.style.visibility = 'hidden';
    next.append(document.querySelector<HTMLTemplateElement>(`template[data-kind="${trade}"]`)!.content.cloneNode(true));
    glare.before(next);
    made.scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
    const font = FONT[trade], late = new Promise((r) => setTimeout(r, 2500));
    await Promise.race([late, Promise.all([document.fonts.load(font.includes('1em') ? font.replace('1em', '40px') : `40px ${font}`, visitor.name + 'abc'), ...[...next.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))])]);
    if (mine !== job) return next.remove();
    write(next);
    const done = () => { sheet?.remove(); sheet = next; next.classList.remove('beam-fan'); glare.hidden = true; lamp.hold(false); };
    next.style.visibility = '';
    if (calm.matches) done(); else {
      await arrived(made); if (mine !== job) return next.remove();
      const lit = [next, ...field.querySelectorAll<HTMLElement>('[data-turns]')], [from, to] = spread(field, 12, 12), at = { a: from };
      aim(lit, from); glare.hidden = false; lamp.hold(true);
      sweep = gsap.to(at, { a: to, duration: TURN * 1.25, ease: heavy, onUpdate: () => aim(lit, at.a), onComplete: done });
    }
    $('[data-status]').textContent = field.getAttribute('aria-label');
  });

  speak();
}

/** Resolves when the page has scrolled to the element and rests there, or after a second and a half. */
function arrived(to: HTMLElement) {
  return new Promise<void>((ok) => {
    const until = performance.now() + 1500; let last = NaN;
    const look = () => { const y = to.getBoundingClientRect().top; if ((Math.abs(y) < 60 && Math.abs(y - last) < 1) || performance.now() > until) ok(); else { last = y; requestAnimationFrame(look); } };
    requestAnimationFrame(look);
  });
}
