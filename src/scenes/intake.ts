import { en } from '../content/en';
import { onVisitor, visitor } from './visitor';

/** Scene 6. The lamp goes out, and the form sends what was typed or says plainly that it did not. */
export function intake() {
  const t = en.intake, $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
  // The lamp goes out a moment after the morning is in view. It does not come back.
  const sky = $('[data-morning]');
  new IntersectionObserver((seen, me) => { if (seen.some((e) => e.intersectionRatio > 0.55)) { me.disconnect(); setTimeout(() => sky.classList.add('out'), 900); } }, { threshold: [0.55, 0.6] }).observe(sky);

  const form = $<HTMLFormElement>('[data-intake]'), said = $('[data-said]'), send = $<HTMLButtonElement>('[data-send]'), done = $('[data-done]'), endpoint = form.dataset.endpoint;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
  send.disabled = false; // without a script it stays off when there is nowhere to send to

  // What the visitor told the lens is already filled in, until they change it here.
  const own = new Set<string>();
  form.addEventListener('input', (e) => { const f = e.target as HTMLInputElement; own.add(f.name); if (f.getAttribute('aria-invalid') === 'true') check(f.name); });
  onVisitor(() => { if (!own.has('business')) field('business').value = visitor.name; if (!own.has('trade')) field('trade').value = visitor.trade; });

  const fine = (n: string) => { const v = field(n).value.trim(); return n === 'email' ? /^\S+@\S+\.\S{2,}$/.test(v) : v !== ''; };
  const check = (n: string) => { const ok = fine(n), f = field(n); if (ok) f.removeAttribute('aria-invalid'); else f.setAttribute('aria-invalid', 'true'); $(`#wrong-${n}`).textContent = ok ? '' : t.wrong[n as keyof typeof t.wrong]; return ok; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (send.getAttribute('aria-disabled') === 'true') return;
    said.textContent = endpoint ? '' : t.closed;
    const bad = Object.keys(t.wrong).filter((n) => !check(n)); if (bad[0]) { field(bad[0]).focus(); return; }
    if (!endpoint) { said.textContent = t.notSent; return; }
    send.setAttribute('aria-disabled', 'true'); send.textContent = t.sending;
    try {
      const reply = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
      if (reply.ok) { form.hidden = true; done.hidden = false; done.focus({ preventScroll: true }); done.scrollIntoView({ block: 'center' }); return; }
      said.textContent = t.failed;
    } catch { said.textContent = t.unsure; }
    send.removeAttribute('aria-disabled'); send.textContent = t.send;
  });
}
