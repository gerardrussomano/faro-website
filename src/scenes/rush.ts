/**
 * The page goes back and forth between dark and light. Read at any normal speed that is a few changes a minute;
 * raced through, it would flicker. So whoever races has one plain colour over the window until they slow down, the
 * night or, from the counter on, the day, and never sees more than three flashes in a second (WCAG 2.3.1).
 */
export function rush() {
  const lid = document.createElement('div'); lid.className = 'lid'; document.body.append(lid);
  const day = document.querySelector<HTMLElement>('[data-scene="counter"]')!; let last = scrollY, moves: [number, number][] = [], seen = 0, watch = 0;
  const far = (span: number) => { const since = performance.now() - span; return moves.reduce((sum, [at, d]) => (at > since ? sum + d : sum), 0); }; // in screens
  addEventListener('scroll', () => {
    const now = performance.now(), d = Math.abs(scrollY - last) / innerHeight; last = scrollY;
    const alone = now - seen > 200; seen = now;
    if (d > 2 && alone) { moves = []; return; } // a link: one change, no race
    moves = moves.filter(([at]) => at > now - 700); moves.push([now, d]);
    if (far(700) < 2.6) return;
    lid.classList.toggle('light', day.getBoundingClientRect().top < innerHeight / 2); lid.classList.add('down'); clearInterval(watch);
    watch = window.setInterval(() => { if (far(450) > 0.5) return; lid.classList.remove('down'); clearInterval(watch); }, 80);
  }, { passive: true });
}
