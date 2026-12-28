/** What the visitor told the page in scene 3. The intake form at the end starts with it. It never leaves the browser by itself. */
export type Trade = 'bakery' | 'table' | 'hair' | 'build' | 'shop' | 'practice' | 'other';
export const visitor: { name: string; trade: Trade | '' } = { name: '', trade: '' };
/** What the intake form kept in this tab, when the page was loaded again. What was typed there and not in scene 3 stays there. */
export const KEY = 'faro-intake';
export function before(): { business?: string; trade?: string } {
  try { const was = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as { own: string[]; all: [string, string][] } | null; return Object.fromEntries((was?.all ?? []).filter(([n]) => !was!.own.includes(n))); } catch { return {}; }
}
const listeners = new Set<() => void>();
export const onVisitor = (f: () => void) => { listeners.add(f); };
export function tell(change: Partial<typeof visitor>) { Object.assign(visitor, change); listeners.forEach((f) => f()); }
