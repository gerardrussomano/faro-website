import { BufferAttribute, BufferGeometry } from 'three';
import { buildRings, envelopeZ, HALF, slopeAt, TAN_HALF, type P2, type Ring } from './profile';

const GAP = 0.012; // half the metal rib, so glass stops at the frame

class Mesher {
  pos: number[] = []; nor: number[] = []; tag: number[] = []; idx: number[] = [];
  vert(p: number[], n: number[], ring: number, face: number) {
    this.pos.push(...p); this.nor.push(...n); this.tag.push(ring, face);
    return this.pos.length / 3 - 1;
  }
  /** Two triangles, wound to agree with the normals. */
  quad(a: number, b: number, c: number, d: number) {
    const P = (i: number) => this.pos.slice(i * 3, i * 3 + 3), n = this.nor.slice(a * 3, a * 3 + 3);
    const tri = (i: number, j: number, k: number) => {
      const p = P(i), q = P(j), r = P(k);
      const u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
      const x = u[1] * v[2] - u[2] * v[1], y = u[2] * v[0] - u[0] * v[2], z = u[0] * v[1] - u[1] * v[0];
      if (x * n[0] + y * n[1] + z * n[2] >= 0) this.idx.push(i, j, k); else this.idx.push(i, k, j);
    };
    tri(a, b, c); tri(b, d, c);
  }
  build() {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.pos), 3));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(this.nor), 3));
    g.setAttribute('tag', new BufferAttribute(new Float32Array(this.tag), 2));
    g.setIndex(new BufferAttribute(new Uint32Array(this.idx), 1));
    return g;
  }
}

/** Widest angle a ring point may reach before it meets the wedge edge. PI means a full circle. */
function reach(r: number, z: number) {
  const limit = z * TAN_HALF - GAP;
  return r <= limit ? Math.PI : Math.asin(limit / r);
}

type Knot = { p: P2; n: P2 };
const unit = (a: P2): P2 => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };
const lerp = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export function panelGeometry(detail = 1): BufferGeometry {
  const m = new Mesher();
  buildRings().forEach((ring, id) => addRing(m, ring, id, detail));
  return m.build();
}

function addRing(m: Mesher, ring: Ring, id: number, detail: number) {
  const { v, kind } = ring;
  const edge = (i: number): { a: P2; b: P2; n: P2 } => {
    const a = v[i], b = v[(i + 1) % 4];
    return { a, b, n: unit([b[1] - a[1], -(b[0] - a[0])]) };
  };
  const strips: { knots: Knot[]; face: number }[] = [];
  const W = kind === 0 ? 0.0032 : 0.0036; // polished edge that catches light
  if (kind === 0) {
    const front = edge(2), inner = edge(3);
    const parts = id === 0 ? 10 : 3;
    const knots: Knot[] = [];
    const eye = id === 0;
    // Curved outer face with its exact optical normal.
    const z = (r: number) => { // integrate slope from the outer edge inwards
      let h = 0; const N = 12, r1 = front.a[0];
      for (let i = 0; i < N; i++) h += slopeAt(r + ((i + 0.5) / N) * (r1 - r)) * ((r1 - r) / N);
      return front.a[1] + h;
    };
    const rIn = eye ? 0 : front.b[0] + W;
    for (let i = 0; i <= parts; i++) {
      const r = front.a[0] + (rIn - front.a[0]) * (i / parts);
      knots.push({ p: [r, z(r)], n: unit([slopeAt(r), 1]) });
    }
    strips.push({ knots, face: 2 });
    if (!eye) {
      const top = knots[knots.length - 1], q: P2 = [inner.a[0], z(rIn) - W * 0.6];
      strips.push({ knots: [top, { p: lerp(top.p, q, 0.5), n: unit([top.n[0] - 0.6, top.n[1]]) }, { p: q, n: [-1, 0.05] }], face: 4 });
      strips.push({ knots: [{ p: q, n: [-1, 0] }, { p: [inner.b[0], 1.002], n: [-1, 0] }], face: 3 });
    }
  } else {
    const mirror = edge(1), exit = edge(2);
    const a = lerp(mirror.b, mirror.a, W / Math.hypot(mirror.b[0] - mirror.a[0], mirror.b[1] - mirror.a[1]));
    const b = lerp(exit.a, exit.b, W / Math.hypot(exit.b[0] - exit.a[0], exit.b[1] - exit.a[1]));
    strips.push({ knots: [{ p: mirror.a, n: mirror.n }, { p: a, n: mirror.n }], face: 1 });
    strips.push({ knots: [{ p: a, n: mirror.n }, { p: lerp(a, b, 0.5), n: unit([mirror.n[0] + exit.n[0], mirror.n[1] + exit.n[1]]) }, { p: b, n: exit.n }], face: 4 });
    const low = lerp(exit.b, exit.a, 0.03);
    strips.push({ knots: [{ p: b, n: exit.n }, { p: low, n: exit.n }], face: 2 });
  }
  if (kind === 1) for (const base of [0, Math.PI]) for (const side of [-1, 1]) { // ground ends of the outer prisms
    const c = v.slice(0, 3).map(([r, z]) => { const f = base + side * reach(r, z); return m.vert([r * Math.sin(f), r * Math.cos(f), z], [Math.cos(f) * side, -Math.sin(f) * side, 0], id, 3); });
    m.quad(c[0], c[1], c[2], c[2]);
  }
  const full = v.every(([r, z]) => r <= z * TAN_HALF - GAP + 1e-6);
  const arcs = full ? [0] : [0, Math.PI];
  const segs = Math.round((full ? 144 : 64) * detail);
  for (const base of arcs)
    for (const s of strips) {
      let prev: number[] | null = null;
      for (const k of s.knots) {
        const w = full ? Math.PI : Math.min(reach(k.p[0], k.p[1]), Math.PI / 2 - 0.002);
        const row: number[] = [];
        for (let i = 0; i <= segs; i++) {
          const f = base + (-1 + (2 * i) / segs) * w, sn = Math.sin(f), cs = Math.cos(f);
          row.push(m.vert([k.p[0] * sn, k.p[0] * cs, k.p[1]], [k.n[0] * sn, k.n[0] * cs, k.n[1]], id, s.face));
        }
        if (prev) for (let i = 0; i < segs; i++) m.quad(prev[i], prev[i + 1], row[i], row[i + 1]);
        prev = row;
      }
    }
}

/** One upright of the frame: a bar with polished corners following the edge of the glass. */
export function ribGeometry(): BufferGeometry {
  const m = new Mesher();
  const path: P2[] = []; // (distance from vertical axis, height)
  const top: P2[] = [];
  for (let i = 0; i <= 40; i++) {
    const r = 0.4143 + (1.405 - 0.4143) * (i / 40);
    const z = Math.min(1.004, envelopeZ(r)) + 0.012;
    const x = z * TAN_HALF;
    top.push([z / Math.cos(HALF), Math.sqrt(Math.max(0, r * r - x * x))]);
  }
  top[0][1] = 0;
  for (let i = top.length - 1; i > 0; i--) path.push([top[i][0], -top[i][1]]);
  path.push(...top);
  sweepBar(m, path, 0.0135, 0.04, 0.03, 0.003);
  return m.build();
}

function sweepBar(m: Mesher, path: P2[], halfW: number, out: number, inn: number, bev: number) {
  // Cross-section in (tangent, outward), with bevels.
  const c: [number, number][] = [
    [-halfW, -inn], [-halfW, out - bev], [-halfW + bev, out], [halfW - bev, out], [halfW, out - bev], [halfW, -inn],
  ];
  const nrm: [number, number][] = [[-1, 0], [-0.7, 0.7], [0, 1], [0.7, 0.7], [1, 0]];
  for (let s = 0; s < c.length - 1; s++) {
    let prev: number[] | null = null;
    path.forEach((p, i) => {
      const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)];
      const t = unit([b[0] - a[0], b[1] - a[1]]);
      const o: P2 = [t[1], -t[0]]; // outward in the vertical plane
      const row = [c[s], c[s + 1]].map(([tx, od]) =>
        m.vert([tx, p[1] + o[1] * od, p[0] + o[0] * od], [nrm[s][0], o[1] * nrm[s][1], o[0] * nrm[s][1]], -1, 5));
      if (prev) m.quad(prev[0], prev[1], row[0], row[1]);
      prev = row;
    });
  }
}

/** Lathed metal parts: crown, base ring and lamp stand. Profile is (radius, height). */
export function latheGeometry(profile: P2[], segs = 96): BufferGeometry {
  const m = new Mesher();
  for (let i = 0; i < profile.length - 1; i++) {
    const a = profile[i], b = profile[i + 1];
    const n = unit([b[1] - a[1], -(b[0] - a[0])]);
    const rows = [a, b].map((p) => Array.from({ length: segs + 1 }, (_, k) => {
      const f = (k / segs) * Math.PI * 2;
      return m.vert([p[0] * Math.sin(f), p[1], p[0] * Math.cos(f)], [n[0] * Math.sin(f), n[1], n[0] * Math.cos(f)], -1, 5);
    }));
    for (let k = 0; k < segs; k++) m.quad(rows[0][k], rows[0][k + 1], rows[1][k], rows[1][k + 1]);
  }
  return m.build();
}
