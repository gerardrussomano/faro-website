/** How fast the page is scrolling now, in screens a second, over the last fifth of a second. */
let y = scrollY, moves: [number, number][] = [], until = 0;
addEventListener('scroll', () => { const d = Math.abs(scrollY - y) / innerHeight, now = performance.now(); y = scrollY; moves = moves.filter(([at]) => at > now - 600); if (d < 2) moves.push([now, d]); if (speed() > 3 && moves.reduce((sum, [, m]) => sum + m, 0) > 1.2) until = now + 600; }, { passive: true }); // two screens at once is a jump
const since = (ms: number) => { const from = performance.now() - ms; return moves.filter(([at]) => at > from); };
export const speed = () => since(200).reduce((sum, [, d]) => sum + d, 0) * 5;
/** A race is a stream of moves. When the page itself goes somewhere, for example to a field that gets the focus, that is one or two. */
export const streams = () => since(600).length > 3;
/** Nobody reads at this speed. No lamp on the page strikes until it is over, so that racing past is no lightning. The lull between two flicks of a thumb still belongs to it; one press of the space bar is no race. */
export const racing = () => performance.now() < until;
