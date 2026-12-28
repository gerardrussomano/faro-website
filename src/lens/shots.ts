import { HOURS, mixHour, type Hour } from './palette';
import type { Shot } from './renderer';

/** Three compositions, chosen by the shape of the window. Each is framed on its own, not cropped from another. */
export type FrameName = 'phone' | 'tablet' | 'wide';
export const FRAMES: Record<FrameName, { aspect: number; size: [number, number]; media: string }> = {
  phone: { aspect: 0.5, size: [860, 1720], media: '(max-aspect-ratio: 62/100), (max-width: 480px) and (max-aspect-ratio: 105/100)' },
  tablet: { aspect: 0.75, size: [1200, 1600], media: '(max-aspect-ratio: 105/100)' },
  wide: { aspect: 1.6, size: [1920, 1200], media: 'all' },
};
export const frameFor = (w: number, h: number): FrameName => (w / h > 1.05 ? 'wide' : w / h <= 0.62 || w <= 480 ? 'phone' : 'tablet');

/**
 * A camera position. `tall` is how much of the lens the frame shows at the glass, so the camera can
 * walk away while the lens keeps its size. That matters: the further away you stand from a real
 * lighthouse lens, the more of the panel fills with light.
 */
interface Pose { away: number; tall: number; eyeY: number; lookY: number; shift: Shot['shift']; anchor: Shot['anchor']; dusk: [number, number, number] }

/** Scene 1: at rest, and once the panel has swung round to face you. */
export const HERO: Record<FrameName, { angle: number; sun: number; rest: Pose; faced: Pose }> = {
  wide: {
    angle: 0.02, sun: 2.35,
    rest: { away: 2.75, tall: 1.14, eyeY: -0.1, lookY: 0, shift: [0.3, 0.215], anchor: [0.375, 0.3], dusk: [0.3, 0.02, 0.6] },
    faced: { away: 14, tall: 2.5, eyeY: 0, lookY: 0, shift: [0, 0], anchor: [0.5, 0.5], dusk: [0.3, 0.02, 0] },
  },
  tablet: {
    angle: 0, sun: 2.35,
    rest: { away: 3.0, tall: 1.75, eyeY: -0.14, lookY: 0, shift: [0.24, 0.26], anchor: [0.6, 0.9], dusk: [0.6, 0.46, 0.94] },
    faced: { away: 14, tall: 2.9, eyeY: 0, lookY: 0, shift: [0, 0], anchor: [0.5, 0.5], dusk: [0.6, 0.46, 0] },
  },
  phone: {
    angle: 0, sun: 2.35,
    rest: { away: 3.0, tall: 2.5, eyeY: -0.12, lookY: 0, shift: [0.33, 0.29], anchor: [0.5, 0.75], dusk: [0.62, 0.47, 0.97] },
    faced: { away: 14, tall: 3.4, eyeY: 0, lookY: 0, shift: [0, 0], anchor: [0.5, 0.5], dusk: [0.62, 0.47, 0] },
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

const LIT = 0.66, LEAVE = 0.71;
/** The scroll starts to turn the lens here, towards a panel that will face you. */
export const TAKEN = 0.06;
/** Up to here, about where the headline leaves, the visitor can still turn it too. */
export const HANDS = 0.36;
/** How much of the turn is the scroll's, 0 to 1. */
export const pull = (t: number) => part(t, TAKEN, LIT);
/** The angle at which the next panel faces the camera, going one way (-1, as the lens turns by itself) or the other. */
export const nextFacing = (angle: number, way = -1, skip = 0.12) => (way < 0 ? Math.floor((angle - skip) / STEP) : Math.ceil((angle + skip) / STEP)) * STEP;
/**
 * The angle of the lens. The visitor left it at `base` when the scroll had `from` of the turn, and it is
 * on its way to `facing`. Above that point it unwinds at the usual pace, so scrolling back never whirls it.
 */
export const angleAt = (t: number, base: number, from: number, facing: number, way: number) => {
  const p = pull(t);
  return (p >= from ? facing + ((base - facing) * (1 - p)) / (1 - from) : base - way * (from - p) * STEP) + way * STEP * part(t, LEAVE, LEAVE + LIT - TAKEN);
};
/** How far the front of the glass moves under a hand, in lens units a pixel. */
export const reach = (frame: FrameName, w: number, h: number, t = 0) => {
  const { rest, faced } = HERO[frame];
  return mix(rest.tall, faced.tall, part(t, 0.16, LIT)) / Math.max(h, w / FRAMES[frame].aspect);
};

const SCREENS = 1.8; // how many screens scene 1 scrolls on upright windows; see Lens.astro
/** Night falls over this much of the scroll. Sooner on a short, wide window, where the words cross the horizon sooner. */
export const nightfall = (frame: FrameName, h: number) => (frame === 'wide' ? mix(0.28, 0.52, Math.min(1, Math.max(-0.3, (h - 480) / 340))) : 0.52);
/**
 * Scene 1 as a function of scroll, 0 to 1.
 * The light leaves at the pace it arrived.
 */
export function heroShot(frame: FrameName, t: number, angle: number, dark = 0.52): Shot {
  const { rest, faced } = HERO[frame];
  const hour: Hour = mixHour(HOURS.blue, HOURS.night, part(t, 0, dark));
  hour.glowWidth = mix(HOURS.blue.glowWidth, 0.1, part(t, 0, 0.24)); // the last orange draws in, so the sky falls blue, not mauve
  const pose = poseShot(frame, rest, faced, part(t, 0.16, LIT));
  pose.dusk = mixV(rest.dusk, faced.dusk, part(t, 0.02, 0.3)); // the sea gives the lens back while the words leave
  // On upright screens the words cross the glass as they leave, so its glare is held back where they are.
  const up = t * SCREENS;
  const words = frame === 'wide' ? undefined : [up, rest.dusk[1] + up + 0.06, part(t, 0, 0.06)] as Shot['words'];
  return {
    ...pose, words,
    angle, sun: HERO[frame].sun, hour, lamp: 1,
  };
}
/** The lamp just struck, seen from the same spot as the lit panel. For the stills. */
export function emberShot(frame: FrameName): Shot {
  const s = heroShot(frame, LIT, nextFacing(HERO[frame].angle));
  return { ...s, lamp: 0.16, hour: { ...s.hour, lampColor: [1, 0.46, 0.17] } };
}
/** Scene 3: the whole lens in its frame, standing in the night. Taken three times (lamp off, just struck, burning) and the page fades between them. */
export const WHOLE: Record<'wide' | 'phone', { size: [number, number]; tall: number; shift: [number, number] }> = {
  wide: { size: [2400, 1350], tall: 3.7, shift: [0.235, 0.0] },
  phone: { size: [1080, 1900], tall: 5.6, shift: [0, -0.025] },
};
export function wholeShot(kind: 'wide' | 'phone', lamp: 'off' | 'ember' | 'on'): Shot {
  const { size, tall, shift } = WHOLE[kind], away = 15, N = HOURS.night;
  return {
    eye: [0, 0.1, away], look: [0, -0.04, 0], fov: (Math.atan(tall / 2 / (away - 1)) * 360) / Math.PI, shift, anchor: [0.5, 0.5], frame: size[0] / size[1],
    angle: 0, sun: 2.35, lamp: { off: 0, ember: 0.12, on: 1 }[lamp],
    hour: { ...N, lampColor: lamp === 'ember' ? [1, 0.46, 0.17] : N.lampColor, zenith: [0.002, 0.0055, 0.012], mid: [0.0045, 0.0125, 0.026], horizon: [0.013, 0.031, 0.049], room: [0.011, 0.013, 0.016], bar: [0.0045, 0.0125, 0.026], glowPower: 0 },
  };
}
/** Between scenes 3 and 4: from the lamp room, through its windows, the same sky at night, just before dawn and at first light. The lens is behind you. */
export const DAWN: Record<'wide' | 'phone', { size: [number, number]; look: [number, number, number]; fov: number }> = {
  wide: { size: [2200, 1375], look: [-2.6, 3.42, 10], fov: 60 },
  phone: { size: [1000, 2050], look: [-1.2, 3.05, 10], fov: 64 },
};
export function dawnShot(kind: 'wide' | 'phone', at: 'night' | 'before' | 'first'): Shot {
  const { size, look, fov } = DAWN[kind], N = HOURS.night;
  const hour: Hour = at === 'night'
    ? { ...N, zenith: [0.002, 0.0055, 0.012], mid: [0.0045, 0.0125, 0.026], horizon: [0.013, 0.031, 0.049], glowPower: 0, sea: [0.0012, 0.0024, 0.004], bar: [0.0008, 0.0012, 0.002], room: [0.0008, 0.0012, 0.002] }
    : at === 'before'
    ? { ...HOURS.blue, zenith: [0.012, 0.04, 0.1], mid: [0.04, 0.11, 0.21], horizon: [0.17, 0.26, 0.33], glowPower: 1.5, glowWidth: 0.5, sunHeight: -0.05, sea: [0.045, 0.085, 0.12], bar: [0.005, 0.01, 0.016], room: [0.002, 0.004, 0.007], exposure: 1 }
    : { ...HOURS.first, sea: [0.44, 0.51, 0.51], bar: [0.03, 0.045, 0.055], room: [0.012, 0.018, 0.024] };
  return { eye: [0, 0.1, 3], look, fov, shift: [0, 0], anchor: [0.5, 0.5], frame: size[0] / size[1], angle: 0, sun: -0.85, lamp: 0, blur: 0.012, hour };
}
/** Scene 6: the same lens in the morning. It is photographed with the lamp still burning and with the lamp out. */
export const NOON: Record<'wide' | 'phone', { size: [number, number]; tall: number; shift: [number, number] }> = {
  wide: { size: [2400, 1350], tall: 4.9, shift: [0.265, 0.03] },
  phone: { size: [1080, 1240], tall: 4.7, shift: [0, 0.02] },
};
export function noonShot(kind: 'wide' | 'phone', on: boolean): Shot {
  const { size, tall, shift } = NOON[kind], away = 15;
  return {
    eye: [0, 0.1, away], look: [0, -0.04, 0], fov: (Math.atan(tall / 2 / (away - 1)) * 360) / Math.PI, shift, anchor: [0.5, 0.5], frame: size[0] / size[1],
    angle: 0, sun: 2.35, lamp: on ? 1 : 0, blur: 0.03, bars: 0, column: true,
    hour: { ...HOURS.day, lamp: 0.55, bloom: on ? 0.6 : 0.25, zenith: [0.02, 0.12, 0.3], mid: [0.03, 0.2, 0.42], horizon: [0.66, 0.83, 0.88], sea: [0.45, 0.59, 0.63], bar: [0.05, 0.06, 0.065], room: [0.2, 0.22, 0.23], glowPower: 0.4, exposure: 0.95 },
  };
}
