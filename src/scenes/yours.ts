import { calm, gsap, heavy, onCalm, ScrollTrigger, TURN } from '../motion/time';
import { en } from '../content/en';
import { fit } from '../sketches/fit';
import { hair } from '../sketches/hair';
import { aim, spread } from './beam';
import { Lamp } from './lamp';
import { rhythmOf, runs, tidy, type Rhythm } from './rhythm';
import { before, tell, visitor, type Trade } from './visitor';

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
  const told = $('[data-told]'), pause = $<HTMLButtonElement>('[data-pause]'), go = $('[data-go]'), glare = field.querySelector<HTMLElement>('.beam-glare')!;
  const lamp = new Lamp($('[data-night]'), $('[data-strip]'), $('[data-far]'));
  let drawn: Trade = 'other', sheet: HTMLElement | null = null, sweep: gsap.core.Tween | null = null, job = 0, wait = 0;

  /** Says what is missing, right at the question it is about. */
  const blame = (what: 'name' | 'trade', text: string) => {
    const p = $(`[data-wrong="${what}"]`); if (p.textContent !== text) p.textContent = text;
    if (what === 'name') { if (text) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    if (text) p.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  };

  // ---- the rhythm
  const speak = () => { const r = rhythmOf(visitor.name || en.header.name); lamp.play(r); const said = inWords(r); told.textContent = visitor.name ? said[0].toUpperCase() + said.slice(1) : t.rhythm.ours + said; };
  input.addEventListener('input', () => {
    tell({ name: tidy(input.value) }); if (visitor.name) blame('name', '');
    clearTimeout(wait); wait = window.setTimeout(() => { speak(); rewrite(); }, 260); // when the typing rests
  });
  // A long name is written smaller, so that all of it can be read.
  const shrink = () => { input.style.removeProperty('--fit'); const over = input.scrollWidth / input.clientWidth; if (over > 1) input.style.setProperty('--fit', `${Math.max(19, (parseFloat(getComputedStyle(input).fontSize) / over) * 0.98)}px`); };
  input.addEventListener('input', shrink); new ResizeObserver(shrink).observe(form);
  let still = false;
  pause.addEventListener('click', () => { still = !still; lamp.pause(still); pause.textContent = still ? t.play : t.pause; });
  const pausable = () => { pause.hidden = calm.matches; }; onCalm(pausable); pausable();

  // ---- the sketch
  const write = (on: HTMLElement) => {
    for (const e of on.querySelectorAll<HTMLElement>('[data-name]')) fit(e, visitor.name);
    for (const e of on.querySelectorAll<HTMLCanvasElement>('[data-hair]')) hair(e, visitor.name);
  };
  const label = () => {
    go.textContent = visitor.name ? t.go.replace('{name}', () => visitor.name) : en.header.intake; go.classList.toggle('long', visitor.name.length > 30);
    if (visitor.name) field.setAttribute('aria-label', t.seen.replace('{what}', t.kinds[drawn].what).replace('{name}', () => visitor.name)); // says what is drawn, also when another trade has been picked since
  };
  // Whoever taps a button in the sketch is told that it is a sketch.
  const result = $('[data-result]');
  field.addEventListener('click', () => { if (!sheet) return; result.textContent = t.only; result.classList.remove('again'); void result.offsetWidth; result.classList.add('again'); });
  const announce = () => { const said = $('[data-status]'), now = field.getAttribute('aria-label') ?? ''; if (said.textContent !== now) said.textContent = now; };
  const rewrite = () => { if (!sheet) return; if (visitor.name) write(sheet); label(); announce(); };
  new ResizeObserver(() => { if (sheet) write(sheet); }).observe(field);

  const blank = (trade: Trade) => { const next = document.createElement('div'); next.className = 'sheet'; next.append(document.querySelector<HTMLTemplateElement>(`template[data-kind="${trade}"]`)!.content.cloneNode(true)); return next; };
  const ready = (next: HTMLElement, trade: Trade) => { const font = FONT[trade]; return Promise.race([new Promise((r) => setTimeout(r, 2500)), Promise.all([document.fonts.load(font.includes('1em') ? font.replace('1em', '40px') : `40px ${font}`, visitor.name + 'abc'), ...[...next.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))])]); };
  // Another trade after the sketch is made: the sketch below follows at once, as it does with another name.
  const redraw = async (trade: Trade) => {
    const mine = ++job, next = blank(trade); sweep?.progress(1); next.style.visibility = 'hidden'; glare.before(next);
    await ready(next, trade); if (mine !== job) return next.remove();
    write(next); next.style.visibility = ''; sheet?.remove(); sheet = next; drawn = trade; label(); announce();
  };
  form.addEventListener('change', (e) => { const r = e.target as HTMLInputElement; if (r.name === 'trade') { tell({ trade: r.value as Trade }); blame('trade', ''); if (sheet && visitor.name) void redraw(visitor.trade as Trade); } });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); clearTimeout(wait); speak(); // the words above settle first, or the page would stop in the wrong place
    blame('trade', visitor.trade ? '' : t.needTrade); if (visitor.name) blame('name', '');
    if (!visitor.name) { input.focus(); blame('name', t.needName); return; }
    if (!visitor.trade) { form.querySelector<HTMLInputElement>('[name="trade"]')!.focus({ preventScroll: true }); blame('trade', t.needTrade); return; }
    // The sketch followed the name and the trade already: it is shown, and no beam pretends to draw it again.
    if (sheet && drawn === visitor.trade && !sweep?.isActive()) { rewrite(); made.scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' }); return; }
    const mine = ++job, trade = visitor.trade, first = made.hidden;
    sweep?.progress(1);
    made.hidden = false; if (first) ScrollTrigger.refresh();
    drawn = trade; label();
    const next = blank(trade); next.classList.add('beam-fan'); next.style.visibility = 'hidden';
    glare.before(next);
    let moved = false; for (const own of ['wheel', 'touchmove']) addEventListener(own, () => { moved = true; }, { once: true, passive: true }); // the visitor goes elsewhere
    made.scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
    await ready(next, trade);
    if (mine !== job) return next.remove();
    write(next);
    const done = () => { sheet?.remove(); sheet = next; next.classList.remove('beam-fan'); glare.hidden = true; lamp.hold(false); };
    if (calm.matches) { next.style.visibility = ''; done(); } else {
      await arrived(made); if (mine !== job) return next.remove();
      if (!moved && Math.abs(made.getBoundingClientRect().top) > 60) made.scrollIntoView({ block: 'start', behavior: 'instant' }); // the ride was cut short, for example by the page still starting up
      const lit = [next, ...field.querySelectorAll<HTMLElement>('[data-turns]')], [from, to] = spread(field, 12, 12), at = { a: from };
      aim(lit, from); next.style.visibility = ''; glare.hidden = false; lamp.hold(true); // the sheet is not seen before the light is there
      sweep = gsap.to(at, { a: to, duration: TURN * 1.25, ease: heavy, onUpdate: () => aim(lit, at.a), onComplete: done });
    }
    announce();
  });

  // What was typed before this script came, or was put back by the browser, counts too. So does what this tab remembers from before a reload.
  const was = before(); if (!input.value && was.business) input.value = was.business;
  if (was.trade && !form.querySelector('[name="trade"]:checked')) { const r = form.querySelector<HTMLInputElement>(`[name="trade"][value="${CSS.escape(was.trade)}"]`); if (r) r.checked = true; }
  tell({ name: tidy(input.value), trade: (form.querySelector<HTMLInputElement>('[name="trade"]:checked')?.value ?? '') as Trade | '' }); shrink();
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
