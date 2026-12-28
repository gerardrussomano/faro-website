/** What the visitor told the page in scene 3. The intake form at the end starts with it. It never leaves the browser by itself. */
export type Trade = 'bakery' | 'table' | 'hair' | 'build' | 'shop' | 'practice' | 'other';
export const visitor: { name: string; trade: Trade | '' } = { name: '', trade: '' };
const listeners = new Set<() => void>();
export const onVisitor = (f: () => void) => { listeners.add(f); };
export function tell(change: Partial<typeof visitor>) { Object.assign(visitor, change); listeners.forEach((f) => f()); }
