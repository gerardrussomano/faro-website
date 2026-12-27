import { angleAt, HANDS, nextFacing, pull, TAKEN } from './shots';

/**
 * How the lens turns. Tons of glass on a bath of mercury: a hand, a key and the scroll all push the
 * same thing, and nothing makes it go faster than MAX. That limit is also for people who cannot
 * stand flashing light: at 80 degrees a second fewer than two panels pass in a second.
 */
const SPIN = -0.055; // radians a second when left alone, one flash every fourteen seconds
const MAX = 1.4; // radians a second
const KEY = 0.9; // the steady turn of a held arrow key
const FREE = 1.4, TAUT = 3; // how fast it gives up its speed, left alone and once the scroll has it, per second

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export class Turn {
  speed = 0;
  t = 0; // the scroll through scene 1, 0 to 1
  private facing: number | null = null; // the panel the scroll is bringing round
  private way: 1 | -1 = -1;
  private still = false;
  private holding = false; private debt = 0; private moved = false; private before = 0;
  private pressed = 0; private settle = 0;

  constructor(private free: number) {}

  /** The angle of the lens now. */
  get angle() { return angleAt(this.t, this.free, this.facing ?? this.free, this.way); }
  /** Can the visitor turn it here? */
  get ours() { return this.t < HANDS; }

  scroll(t: number) {
    this.t = t;
    if (!this.ours) { this.holding = false; this.pressed = 0; }
    if (t < TAKEN) this.facing = null;
    else if (this.facing === null) { this.settle = 0; this.aim(); }
  }

  /**
   * Choose the panel to bring round: the next one in the direction the lens is already going, past
   * whatever turn it still has in it, so that scrolling on never turns it back.
   */
  private aim() {
    this.way = this.speed > 0.12 ? 1 : -1;
    if (this.speed * this.way < 0) this.speed = 0;
    const now = this.facing === null ? this.free : this.facing + (this.free - this.facing) * (1 - pull(this.t));
    const kept = this.facing !== null;
    this.facing = nextFacing(now + this.speed / TAUT, this.way);
    if (kept) this.free = this.facing + (now - this.facing) / (1 - pull(this.t)); // same angle, new goal
  }

  private nudge(turn: number, byHand = false) {
    if (this.facing === null) { this.free += turn; return; }
    this.free += turn / Math.max(1 - pull(this.t), 1 - pull(HANDS));
    if (byHand) this.aim();
    else if ((this.facing - this.free) * this.way < 0) { this.free = this.facing; this.speed = 0; }
  }

  grab() { if (!this.ours) return; this.holding = true; this.moved = false; this.debt = 0; this.before = this.speed; this.speed = 0; }
  /** The hand moved the front of the glass this far. */
  move(turn: number) { if (this.holding) { this.debt += turn; this.moved = true; } }
  release() { if (this.holding) { this.holding = false; if (this.facing !== null) this.aim(); } }
  /** The browser took the gesture: it was a scroll all along. */
  cancel() { if (this.holding) { this.holding = false; this.speed = this.moved ? 0 : this.before; } }
  /** An arrow key went down (-1 or 1) or up (0). */
  key(way: -1 | 0 | 1, repeat = false) {
    this.pressed = this.ours ? way : 0;
    if (this.pressed && !repeat) { this.speed = clamp(this.speed + way * 0.3, -KEY, KEY); if (this.facing !== null) this.aim(); }
  }
  /** For tests: stop at an angle. */
  hold(angle: number) { this.still = true; this.free = angle; this.speed = 0; this.facing = this.t < TAKEN ? null : nextFacing(angle); this.way = -1; }

  /** One frame. `dt` is capped by the caller, `real` is the time that truly passed. Says whether it moved. */
  step(dt: number, real = dt) {
    const was = this.free;
    if (this.holding) {
      const turn = clamp(this.debt, -MAX * real, MAX * real); // a hand can outrun the glass
      this.debt -= turn;
      this.speed += (turn / real - this.speed) * (1 - Math.exp(-real * 40)); // forgotten within a tenth of a second of holding still
      this.nudge(turn, true);
    } else if (this.pressed) {
      this.speed += (this.pressed * KEY - this.speed) * (1 - Math.exp(-dt * 4));
      this.nudge(this.speed * dt, true);
    } else if (this.facing === null) {
      if (this.still) return false;
      this.settle = Math.min(1, this.settle + dt / 3); // it takes up its own turn gently
      this.speed += (SPIN * this.settle - this.speed) * (1 - Math.exp(-dt * FREE));
      this.nudge(this.speed * dt);
    } else if (Math.abs(this.speed) > 0.002) {
      this.nudge(this.speed * dt);
      this.speed *= Math.exp(-dt * TAUT);
    } else this.speed = 0;
    return this.free !== was;
  }
}
