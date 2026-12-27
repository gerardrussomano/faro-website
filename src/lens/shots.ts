import { HOURS, mixHour, type Hour } from './palette';
import type { Shot } from './renderer';

/** Three compositions, chosen by the shape of the window. Each is framed on its own, not cropped from another. */
export type FrameName = 'phone' | 'tablet' | 'wide';
export const FRAMES: Record<FrameName, { aspect: number; size: [number, number]; media: string }> = {
  phone: { aspect: 0.5, size: [860, 1720], media: '(max-aspect-ratio: 62/100)' },
  tablet: { aspect: 0.75, size: [1200, 1600], media: '(max-aspect-ratio: 105/100)' },
  wide: { aspect: 1.6, size: [1920, 1200], media: 'all' },
};
export const frameFor = (w: number, h: number): FrameName => (w / h <= 0.62 ? 'phone' : w / h <= 1.05 ? 'tablet' : 'wide');

/**
 * A camera position. `tall` is how much of the lens the frame shows at the glass, so the camera can
 * walk away while the lens keeps its size. That matters: the further away you stand from a real
 * lighthouse lens, the more of the panel fills with light.
 */
interface Pose { away: number; tall: number; eyeY: number; lookY: number; shift: Shot['shift']; anchor: Shot['anchor']; dusk: [number, number, number] }

/** Scene 1: at rest, and once the panel has swung round to face you. */
export const HERO: Record<FrameName, { angle: number; sun: number; rest: Pose; faced: Pose }> = {
  wide: {
    angle: 0.2, sun: 2.35,
    rest: { away: 2.75, tall: 1.14, eyeY: -0.1, lookY: 0, shift: [0.2, 0.2], anchor: [0.7, 0.4], dusk: [0.3, 0.02, 0.6] },
    faced: { away: 22, tall: 2.5, eyeY: 0, lookY: 0, shift: [0, 0], anchor: [0.5, 0.5], dusk: [0.3, 0.02, 0] },
  },
  tablet: {
    angle: 0.2, sun: 2.35,
    rest: { away: 3.0, tall: 1.75, eyeY: -0.14, lookY: 0, shift: [0.13, 0.24], anchor: [0.6, 0.3], dusk: [0.5, 0.28, 0.94] },
    faced: { away: 22, tall: 2.9, eyeY: 0, lookY: 0, shift: [0, 0], anchor: [0.5, 0.5], dusk: [0.5, 0.28, 0] },
  },
  phone: {
    angle: -0.36, sun: 2.2,
    rest: { away: 3.2, tall: 2.35, eyeY: -0.12, lookY: 0, shift: [0.42, 0.29], anchor: [0.5, 0.2], dusk: [0.66, 0.44, 0.97] },
    faced: { away: 22, tall: 3.4, eyeY: 0, lookY: 0, shift: [0, 0], anchor: [0.5, 0.5], dusk: [0.66, 0.46, 0] },
  },
};
const STEP = Math.PI / 4;

const ease = (t: number) => t * t * (3 - 2 * t);
const part = (t: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixV = <T extends number[]>(a: T, b: T, t: number) => a.map((v, i) => mix(v, b[i], t)) as T;

export function poseShot(frame: FrameName, a: Pose, b: Pose, t: number) {
  const away = 1 + Math.exp(mix(Math.log(a.away - 1), Math.log(b.away - 1), t));
  return {
    eye: [0, mix(a.eyeY, b.eyeY, t), away] as Shot['eye'], look: [0, mix(a.lookY, b.lookY, t), 0] as Shot['look'],
    fov: (Math.atan(mix(a.tall, b.tall, t) / 2 / (away - 1)) * 360) / Math.PI,
    shift: mixV(a.shift, b.shift, t), anchor: mixV(a.anchor, b.anchor, t), dusk: mixV(a.dusk, b.dusk, t), frame: FRAMES[frame].aspect,
  };
}

/**
 * Scene 1 as a function of scroll, 0 to 1.
 * `free` is wherever the visitor left the lens; the scroll carries it on in the
 * direction it was turning until a panel faces the camera, then past it.
 */
export function heroShot(frame: FrameName, t: number, free: number): Shot {
  const { rest, faced } = HERO[frame];
  const facing = Math.floor((free - 0.05) / STEP) * STEP;
  const hour: Hour = mixHour(HOURS.blue, HOURS.night, part(t, 0.14, 0.56));
  hour.glowWidth = mix(HOURS.blue.glowWidth, 0.1, part(t, 0.05, 0.28)); // the last orange draws in, so the sky falls blue, not mauve
  return {
    ...poseShot(frame, rest, faced, part(t, 0.06, 0.62)),
    angle: mix(free, facing, part(t, 0.1, 0.62)) - part(t, 0.72, 1) * 0.5,
    sun: HERO[frame].sun, hour, lamp: 1,
  };
}
