/** Light at each hour. Linear RGB. The sky, sea and lamp are the only sources in the scene. */
export type V3 = [number, number, number];
export interface Hour {
  zenith: V3; mid: V3; horizon: V3; glow: V3; sea: V3; room: V3; bar: V3;
  glowPower: number; glowWidth: number; lamp: number; lampColor: V3; disc: number; sunHeight: number;
  exposure: number; bloom: number;
}
const warm: V3 = [1.0, 0.62, 0.33];
export const HOURS: Record<'blue' | 'night' | 'first' | 'day', Hour> = {
  blue: {
    zenith: [0.008, 0.026, 0.07], mid: [0.026, 0.078, 0.165], horizon: [0.082, 0.165, 0.25], glow: [1.0, 0.42, 0.13],
    sea: [0.006, 0.014, 0.022], room: [0.006, 0.008, 0.011], bar: [0.004, 0.006, 0.008],
    glowPower: 3.0, glowWidth: 0.33, lamp: 0.5, lampColor: warm, disc: 0, sunHeight: -0.1, exposure: 0.72, bloom: 0.5,
  },
  night: {
    zenith: [0.0014, 0.0045, 0.011], mid: [0.0035, 0.011, 0.024], horizon: [0.011, 0.025, 0.04], glow: [0.2, 0.3, 0.36],
    sea: [0.001, 0.002, 0.0035], room: [0.003, 0.003, 0.004], bar: [0.001, 0.001, 0.002],
    glowPower: 0.02, glowWidth: 0.5, lamp: 0.55, lampColor: warm, disc: 0, sunHeight: -0.3, exposure: 1.1, bloom: 0.75,
  },
  first: {
    zenith: [0.05, 0.12, 0.19], mid: [0.16, 0.27, 0.34], horizon: [0.5, 0.52, 0.48], glow: [1.0, 0.66, 0.36],
    sea: [0.04, 0.07, 0.08], room: [0.02, 0.022, 0.024], bar: [0.02, 0.022, 0.024],
    glowPower: 3.2, glowWidth: 0.7, lamp: 0.5, lampColor: warm, disc: 0, sunHeight: 0.0, exposure: 1.0, bloom: 0.4,
  },
  day: {
    zenith: [0.3, 0.5, 0.68], mid: [0.56, 0.72, 0.8], horizon: [0.92, 0.96, 0.95], glow: [1.0, 0.94, 0.82],
    sea: [0.22, 0.32, 0.34], room: [0.2, 0.21, 0.21], bar: [0.1, 0.11, 0.11],
    glowPower: 0.8, glowWidth: 1.4, lamp: 0, lampColor: warm, disc: 1, sunHeight: 0.45, exposure: 0.95, bloom: 0.25,
  },
};
export function mixHour(a: Hour, b: Hour, t: number): Hour {
  const m = (x: number, y: number) => x + (y - x) * t;
  const out = {} as Record<string, unknown>;
  for (const k of Object.keys(a) as (keyof Hour)[]) {
    const x = a[k], y = b[k];
    out[k] = Array.isArray(x) ? x.map((v, i) => m(v, (y as V3)[i])) : m(x as number, y as number);
  }
  return out as unknown as Hour;
}
