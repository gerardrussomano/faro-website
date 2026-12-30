import { en } from '../content/en';
import { calm, ScrollTrigger } from '../motion/time';
import { letter } from './letter';
import { KEY, onVisitor, visitor } from './visitor';

/** Scene 6. The lamp goes out, and the form sends what was typed or says plainly that it did not. */
export function intake() {
  const t = en.intake, $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
  // The lamp goes out once the site has lifted off it, or on a phone once it has risen into view. It does not come back.
  const sky = $('[data-morning]'), upright = () => innerWidth / innerHeight <= 1.05;
  ScrollTrigger.create({ trigger: sky, start: () => (upright() ? 'center 78%' : `top top-=${innerHeight * 0.78}`), end: 99999999, once: true, onEnter: () => sky.classList.add('out') });

  const form = $<HTMLFormElement>('[data-intake]'), said = $('[data-said]'), send = $<HTMLButtonElement>('[data-send]'), endpoint = form.dataset.endpoint, to = form.dataset.to;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
  send.disabled = false; // without a script it stays off when there is nowhere to send to

  // What the visitor told the lens is already filled in, until they change it here.
  const own = new Set(['business', 'trade'].filter((n) => field(n).value));
  form.addEventListener('input', (e) => { const f = e.target as HTMLInputElement; own.add(f.name); if (f.getAttribute('aria-invalid') === 'true') check(f.name); });
  onVisitor(() => { if (!own.has('business')) field('business').value = visitor.name; if (!own.has('trade')) field('trade').value = visitor.trade; });

  // Some phones reload a page after a visit to the email program. What was typed is kept in this tab until it is sent or the tab is closed.
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ own: [...own], all: [...new FormData(form)] })); } catch { /* a browser that keeps nothing */ } };
  try { const was = JSON.parse(sessionStorage.getItem(KEY) ?? 'null'); if (was) { for (const [n, v] of was.all) if (field(n) && !own.has(n)) field(n).value = v; for (const n of was.own) own.add(n); } } catch { /* start empty */ }
  form.addEventListener('input', keep); form.addEventListener('change', keep); onVisitor(keep);
  // A website and a tool raise different questions. What is hidden is not sent.
  const suit = () => { for (const part of form.querySelectorAll<HTMLElement>('[data-for]')) { part.hidden = !part.dataset.for!.split(' ').includes(field('need').value); for (const f of part.querySelectorAll('input')) f.disabled = part.hidden; } };
  form.addEventListener('change', suit); suit();

  const fine = (n: string) => { const v = field(n).value.trim(); return n === 'email' ? /^[^\s@,;]+@([^\s@,;.]+\.)+[^\s@,;.]{2,}$/.test(v) : v !== ''; };
  const check = (n: string) => { const ok = fine(n), f = field(n); if (ok) f.removeAttribute('aria-invalid'); else f.setAttribute('aria-invalid', 'true'); $(`#wrong-${n}`).textContent = ok ? '' : n === 'email' && f.value.trim() ? t.incomplete : t.wrong[n as keyof typeof t.wrong]; return ok; };

  // Without an endpoint: an email in the visitor's own program. Whether it opened, or was sent, cannot be known here, so the page never says it was.
  const shown = (n: string) => { const f = field(n); return f instanceof HTMLSelectElement ? (f.value && f.selectedOptions[0]!.text) : f.value; };
  const compose = (to: string) => letter(to, t.mail.subject.replace('{name}', () => shown('business').trim()), [
    [t.business, shown('business')], [t.trade, shown('trade')], [t.need, t.needs[field('need').value as keyof typeof t.needs]],
    ...(['does', 'hours', 'next', 'track'] as const).filter((n) => !field(n).disabled).map((n): [string, string] => [t[n], shown(n)]),
    [t.email, shown('email')], [t.website, shown('website')],
  ]);
  // With a mistake in the form nothing opens and nothing is copied. Then the way round is gone too, and only the mistake is left to look at.
  const mistake = () => {
    const bad = Object.keys(t.wrong).filter((n) => !check(n)); if (!bad[0]) return false;
    if (to) { $('[data-hint]').hidden = false; $('[data-nothing]').hidden = $('[data-all]').hidden = true; }
    field(bad[0]).focus(); return true;
  };
  const show = () => $('[data-nothing]').scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
  const write = (to: string) => {
    const link = $<HTMLAnchorElement>('[data-letter]'); link.href = compose(to).href; link.click();
    $('[data-hint]').hidden = true; $('[data-nothing]').hidden = false; $('[data-copied]').textContent = ''; said.textContent = t.mail.opened;
    show(); // the way out for whoever has no email program
  };
  if (to) $('[data-copy]').addEventListener('click', async () => {
    if (mistake()) { said.textContent = ''; return; }
    const text = compose(to).text, done = await navigator.clipboard?.writeText(text).then(() => true, () => false) ?? false;
    $('[data-copied]').textContent = (done ? t.mail.copied : t.mail.notCopied).replace('{to}', to);
    const all = $<HTMLTextAreaElement>('[data-all]'); all.hidden = done; all.value = text; if (!done) { all.style.height = ''; all.style.height = `${Math.min(all.scrollHeight + all.offsetHeight - all.clientHeight + 2, innerHeight * 0.7)}px`; all.focus({ preventScroll: true }); all.select(); all.scrollTop = 0; $('[data-copied]').scrollIntoView({ block: 'start', behavior: 'instant' }); } else show(); // then they can take it along by hand
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (send.getAttribute('aria-disabled') === 'true') return;
    said.textContent = endpoint || to ? '' : t.closed;
    if (mistake()) return;
    if (to) return write(to);
    if (!endpoint) { said.textContent = t.notSent; return; }
    send.setAttribute('aria-disabled', 'true'); said.textContent = t.sending;
    try {
      const reply = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
      if (reply.ok) { const h = $('#intake-title'); form.hidden = true; try { sessionStorage.removeItem(KEY); } catch { /* nothing was kept */ } document.documentElement.classList.add('sent'); h.textContent = t.sent; $('[data-intake-lead]').textContent = ['website', 'both'].includes(field('need').value) ? t.sentText : ''; h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'center' }); return; }
      said.textContent = t.failed;
    } catch { said.textContent = t.unsure; }
    send.removeAttribute('aria-disabled');
  });
}
