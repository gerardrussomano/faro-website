/**
 * The stepped profile of a lighthouse lens, solved from optics rather than drawn.
 *
 * Everything is in units of the focal distance (lamp to glass = 1).
 * A panel is a surface of revolution around its own optical axis (+z), cut to a
 * wedge, so its rings are concentric with the bullseye. Eight panels stand round
 * the vertical axis.
 *
 *  - Inner rings are dioptric: a ray from the lamp is bent twice and leaves parallel to the axis.
 *  - Outer rings are catadioptric: too steep to bend, so the ray enters, reflects
 *    totally off the back of the prism and leaves parallel to the axis.
 */
export const N_GLASS = 1.52;
export const PANELS = 8;
export const HALF = Math.PI / PANELS;
export const TAN_HALF = Math.tan(HALF);

export type P2 = [number, number]; // (r, z)
export interface Ring {
  kind: 0 | 1; // 0 dioptric, 1 catadioptric
  v: [P2, P2, P2, P2]; // counter-clockwise in (r, z); triangles repeat the first vertex
}

/** Slope of the outer face that makes a ray from the lamp leave parallel to the axis. */
export function slopeAt(r: number, n = N_GLASS): number {
  const s = r / Math.hypot(r, 1);
  const c = Math.sqrt(1 - (s / n) ** 2);
  return s / (n * c - 1);
}

const T_MIN = 0.016;
export const R_EYE = 0.15;
const R2_STEP = (TAN_HALF ** 2 - R_EYE ** 2) / 5; // five full rings fit the wedge
export const DIOPTRIC = 14; // rings outside the bullseye
export const R_DIOPTRIC_END = Math.sqrt(R_EYE ** 2 + R2_STEP * DIOPTRIC);

export const CATA_START = (Math.atan(R_DIOPTRIC_END) * 180) / Math.PI + 1.4;
export const CATA_END = 76;
export const CATA = 11;
const rad = (d: number) => (d * Math.PI) / 180;

/** Envelope the outer prisms stand on: a superellipse, which gives the beehive shape. */
export const ENV_A = 1.03, ENV_B = 1.42, ENV_P = 3;
export function envelopeAtAngle(theta: number): P2 {
  const t = Math.tan(theta);
  const z = Math.pow(1 / (ENV_A ** -ENV_P + (t / ENV_B) ** ENV_P), 1 / ENV_P);
  return [z * t, z];
}
export function envelopeZ(r: number): number {
  return ENV_A * Math.pow(Math.max(0, 1 - (r / ENV_B) ** ENV_P), 1 / ENV_P);
}

const dir = (a: number): P2 => [Math.sin(a), Math.cos(a)];
function meet(p: P2, d: P2, q: P2, e: P2): P2 {
  const k = d[0] * e[1] - d[1] * e[0];
  const u = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / k;
  return [p[0] + d[0] * u, p[1] + d[1] * u];
}

function dioptric(r0: number, r1: number): Ring {
  let h = 0;
  const N = 24;
  for (let i = 0; i < N; i++) h += slopeAt(r0 + ((i + 0.5) / N) * (r1 - r0)) * ((r1 - r0) / N);
  return { kind: 0, v: [[r0, 1], [r1, 1], [r1, 1 + T_MIN], [r0, 1 + T_MIN + h]] };
}

function catadioptric(a0: number, a1: number): Ring {
  const mid = (a0 + a1) / 2;
  const k = (mid - rad(CATA_START)) / (rad(CATA_END) - rad(CATA_START));
  const i = rad(42 - 33 * k); // incidence on the entry face
  const bent = mid + i - Math.asin(Math.sin(i) / N_GLASS); // ray inside the glass
  const exitN = bent - Math.PI / 2; // exit face runs parallel to that ray
  const inside = exitN - Math.asin(Math.sin(exitN) / N_GLASS); // direction that refracts out level
  const p1 = envelopeAtAngle(a0);
  const a = mid + i;
  const p2 = meet(p1, [Math.cos(a), -Math.sin(a)], [0, 0], dir(a1 - 0.004));
  const p3 = meet(p1, dir(bent), p2, dir((bent + inside) / 2));
  return { kind: 1, v: [p1, p2, p3, p1] };
}

export function buildRings(): Ring[] {
  const rings: Ring[] = [dioptric(0, R_EYE)];
  for (let i = 0; i < DIOPTRIC; i++)
    rings.push(dioptric(Math.sqrt(R_EYE ** 2 + R2_STEP * i), Math.sqrt(R_EYE ** 2 + R2_STEP * (i + 1))));
  const d = (CATA_END - CATA_START) / CATA;
  for (let j = 0; j < CATA; j++) rings.push(catadioptric(rad(CATA_START + d * j), rad(CATA_START + d * (j + 1))));
  return rings;
}
export const SHADER_CONSTANTS = {
  R2_EYE: R_EYE ** 2, R2_STEP, DIOPTRIC, CATA, R_DIOPTRIC_END,
  CATA_START: rad(CATA_START), CATA_STEP: rad((CATA_END - CATA_START) / CATA), CATA_END: rad(CATA_END),
  TAN_HALF, HALF, ENV_A, ENV_B, ENV_P,
};
