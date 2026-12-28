/** Draws a curtain of hair that ends in one straight cut, and a few snippets under it. The name decides how it falls. */
export function hair(canvas: HTMLCanvasElement, name: string) {
  const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(2, devicePixelRatio || 1); if (!w || !h) return;
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  const g = canvas.getContext('2d')!; g.scale(dpr, dpr);
  let s = 7; for (const c of name) s = (Math.imul(s, 31) + c.codePointAt(0)!) >>> 0;
  const rnd = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const css = getComputedStyle(canvas), cut = h * Number(css.getPropertyValue('--cut')), floor = (h - cut) * Number(css.getPropertyValue('--floor')), unit = Math.max(w, h * 0.9);
  const waves = Array.from({ length: 5 }, (_, i) => ({ k: ((i + 1) * (1.4 + rnd())) / unit, p: rnd() * 6.3, a: 1 / (i + 1) }));
  const slow = (x: number, o = 0) => waves.reduce((t, q) => t + q.a * Math.sin(x * q.k * 6.3 + q.p + o), 0) / 2.28; // locks: neighbours fall alike
  g.fillStyle = '#170b08'; g.fillRect(0, 0, w, cut);
  g.save(); g.beginPath(); g.rect(0, 0, w, cut); g.clip(); g.lineCap = 'butt';
  const tones = ['#1f100b', '#2a150d', '#38190e', '#4a2212', '#5e2c17'], n = Math.round(w / 1.15);
  for (let i = 0; i < n; i++) {
    const x = rnd() * (w + 80) - 40, lock = slow(x), sway = unit * 0.022 * (0.6 + 0.8 * Math.abs(slow(x, 2))), turn = 2.2 + 0.7 * slow(x, 4), start = lock * 2.4, slip = (rnd() - 0.5) * 9;
    const shine = Math.max(0, slow(x * 1.7, 1) * 0.6 + 0.35 + (rnd() - 0.5) * 0.5), at = 0.30 + 0.07 * slow(x, 3), tone = tones[Math.floor(rnd() * tones.length)];
    const ink = g.createLinearGradient(0, 0, 0, cut); ink.addColorStop(0, '#140a07'); ink.addColorStop(Math.max(0.02, at - 0.16), tone); ink.addColorStop(at, `rgb(${70 + 110 * shine} ${32 + 58 * shine} ${18 + 28 * shine})`); ink.addColorStop(Math.min(0.95, at + 0.2), tone); ink.addColorStop(0.82, `rgb(${40 + 44 * shine} ${20 + 20 * shine} ${12 + 10 * shine})`); ink.addColorStop(1, tone);
    g.strokeStyle = ink; g.lineWidth = 0.7 + rnd() * 1.5; g.beginPath();
    for (let y = -4; y <= cut + 8; y += 14) { const t = y / cut, px = x + slip * t + sway * Math.sin(t * turn * 2.4 + start) * (0.25 + t); if (y < 0) g.moveTo(px, y); else g.lineTo(px, y); }
    g.stroke();
  }
  g.restore();
  for (let i = 0; i < 22; i++) { // what fell on the floor
    const l = unit * (0.008 + rnd() * 0.02), x = rnd() * w, y = cut + floor * (0.2 + 0.8 * rnd()), a = rnd() * 3.1, b = (rnd() - 0.5) * l;
    g.strokeStyle = tones[Math.floor(rnd() * tones.length)]; g.lineWidth = 0.9 + rnd() * 0.9; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 - Math.sin(a) * b, y + Math.sin(a) * l * 0.5 + Math.cos(a) * b, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
}
