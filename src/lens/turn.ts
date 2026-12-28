import { angleAt, HANDS, nextFacing, pull, TAKEN } from './shots';

/**
 * How the lens turns. Tons of glass on a bath of mercury: a hand, a key and the scroll all push the
 * same thing.
 *
 * Under a hand it follows exactly at first, then grows heavier, and past that the hand slips over the
 * glass. What slipped is gone: nothing is kept to be made up later, so it never moves by surprise.
 *
 * How heavy depends on how far it has just been turned, and that is about flashing light. More than
 * three flashes in a second can harm people who cannot stand it (WCAG 2.3.1). So every degree it turns,
 * by whatever cause, fills a budget that empties at a steady pace, and a visitor can only turn it as far
 * as there is room. In any second that comes to at most budget + pace, the number given in MOST.
 * scripts/flashes.mjs measures what is safe and scripts/turn.test.mjs guards it.
 */
const DEG = Math.PI / 180;
const MOST = { upright: 40 * DEG, wide: 26 * DEG, large: 19 * DEG }; // in any second; the larger the picture, the more areas in it that flash by themselves
const RESTED = 0.7; // the share of the budget the scroll can still hold a moment after it has stopped, so that the next grab feels light enough
const HEAVY = 0.12; // seconds; smaller stays light for longer, then turns heavy more suddenly
const SPIN = -0.055; // radians a second when left alone, one flash every fourteen seconds
const FREE = 1.4, TAUT = 3; // how fast it gives up its speed, left alone and once the scroll has it, per second
const BEHIND = 2 * DEG; // the furthest it trails a hand before the hand slips

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export class Turn {
  speed = 0;
  t = 0; // the scroll through scene 1, 0 to 1
  private from = 0; // how much of the turn was the scroll's when the visitor last let go
  private facing: number | null = null; // the panel the scroll is bringing round
  private way: 1 | -1 = -1;
  private still = false; private left = false; // left: a visitor has turned it, and from then on it stays where they leave it
  private holding = false; private moved = false; private before = 0;
  private asked = 0; private hand = 0; private lag = 0; private last = 0; // what the hand did since the last frame, its speed, how far the glass is behind it, and which way it last pushed
  private pressed = 0; private settle = 0;
  private pace = MOST.wide / 2; private used = 0; // the budget is as large as the pace at which it empties, for one second
  private byHand = 0; private since = 1; // the hand's own part of it, and the time since the last scroll

  constructor(private base: number) {}

  /** The angle of the lens now. */
  get angle() { return this.facing === null ? this.base : angleAt(this.t, this.base, this.from, this.facing, this.way); }
  /** Can the visitor turn it here? */
  get ours() { return this.t < HANDS; }

  /** The hand has it now, so it must not be taken away. */
  get held() { return this.holding; }

  resize(w: number, h: number) { this.pace = (w * h > 2.3e6 ? MOST.large : w / h > 1.05 || w * h > 1.5e6 ? MOST.wide : MOST.upright) / 2; }

  scroll(t: number) {
    const was = this.angle;
    if (t < TAKEN && this.facing !== null) { this.t = 0; this.base = this.angle; this.facing = null; this.from = 0; }
    this.t = t;
    if (!this.ours) { this.holding = false; this.pressed = 0; this.lag = 0; }
    if (t >= TAKEN && this.facing === null) { this.settle = 0; this.aim(); }
    this.used = Math.max(this.used, Math.min(this.used + Math.abs(this.angle - was), this.pace)); this.since = 0; // the scroll itself is never held back, and never leaves the hand without room
  }

  /**
   * Choose the panel to bring round: the next one in the direction the lens is already going, so that
   * scrolling on never turns it back. If it was going too fast to stop there, it is slowed down to do so.
   */
  private aim() {
    if (this.facing !== null) { this.base = this.angle; this.from = pull(this.t); }
    const lead = this.holding ? this.lag || this.last : this.speed / TAUT + this.lag; // glass that keeps up with the hand is still being pushed
    this.way = lead > (this.holding ? 0 : 0.04) ? 1 : -1;
    if (lead * this.way < 0 && !this.holding) this.speed = this.lag = 0;
    const pushed = this.holding || Math.abs(lead) > 0.04;
    this.facing = nextFacing(this.base, this.way, pushed ? 0.03 : 0.12);
    if (!this.holding) { const room = Math.abs(this.facing - this.base); this.lag = clamp(this.lag, -room, room); this.speed = clamp(this.speed, -room * TAUT, room * TAUT); }
  }

  private nudge(turn: number, byHand: boolean) {
    if (this.facing === null) { this.base += turn; return; }
    const p = pull(this.t);
    this.base += p < this.from ? turn : (turn * (1 - this.from)) / Math.max(1 - p, 1 - pull(HANDS));
    if (byHand) this.aim();
    else if ((this.facing - this.base) * this.way < 0) { this.base = this.facing; this.speed = 0; }
  }

  grab() {
    if (!this.ours) return;
    this.holding = true; this.moved = false; this.before = this.speed;
    this.speed = this.lag = this.asked = this.hand = this.last = 0;
  }
  /** The hand moved the front of the glass this far. */
  move(turn: number) {
    if (!this.holding || !turn) return;
    if (this.lag * turn < 0) this.lag = 0; // it turned back, and so does the glass
    this.lag += turn; this.asked += turn; this.last = turn; this.moved = true;
  }
  /** A hand still moving sends the lens off, as fast as its weight allows. A hand that had stopped leaves it there. */
  release() {
    if (!this.holding) return;
    this.holding = false; this.settle = 0;
    this.left ||= this.moved;
    if (Math.abs(this.hand) > 0.25) { this.speed = this.hand; this.lag = 0; } else this.speed = 0;
    if (this.facing !== null) this.aim();
  }
  /** The browser took the gesture: it was a scroll or a pinch all along. */
  cancel() { if (this.holding) { this.holding = false; this.lag = 0; this.speed = this.moved ? 0 : this.before; } }
  /** An arrow key went down (-1 or 1) or up (0). */
  key(way: -1 | 0 | 1, repeat = false) {
    this.pressed = this.ours ? way : 0;
    if (this.pressed) { this.lag = 0; this.left = true; }
    if (this.pressed && !repeat) { this.speed = clamp(this.speed + way * 0.3, -this.pace, this.pace); if (this.facing !== null) this.aim(); }
  }
  /** For tests: stop at an angle. */
  hold(angle: number) { this.still = true; this.base = angle; this.from = 0; this.speed = this.lag = 0; this.way = -1; this.facing = this.t < TAKEN ? null : nextFacing(angle); }

  /** How far it may turn in this frame: less and less as the budget fills, down to the pace at which it empties. */
  private room(real: number) {
    this.used = Math.max(0, this.used - this.pace * real); this.byHand = Math.max(0, this.byHand - this.pace * real);
    const was = this.since; this.since += real;
    if (was <= 0.08 && this.since > 0.08) this.used = Math.max(this.byHand, Math.min(this.used, this.pace * RESTED)); // once, as the scroll comes to rest
    const left = this.pace - this.used;
    return clamp(this.pace * real + (left * real) / HEAVY, 0, Math.max(0, left));
  }

  /** One frame. `dt` is capped by the caller, `real` is the time that truly passed. Says whether it moved. */
  step(dt: number, real = dt) {
    const room = this.room(real);
    let want = 0, byHand = true;
    if (this.holding) {
      this.hand += (this.asked / real - this.hand) * (1 - Math.exp(-real * 40)); // forgotten within a tenth of a second of holding still
      this.asked = 0; want = this.lag;
    } else if (this.lag) want = Math.abs(this.lag) < 0.002 ? this.lag : this.lag * (1 - Math.exp(-dt * 14));
    else if (this.pressed) { this.speed += (this.pressed * this.pace - this.speed) * (1 - Math.exp(-dt * 4)); want = this.speed * dt; }
    else {
      byHand = false;
      if (this.facing === null) {
        if (this.still) return false;
        this.settle = Math.min(1, this.settle + dt / 3); // it takes up its own turn gently
        this.speed += ((this.left ? 0 : SPIN * this.settle) - this.speed) * (1 - Math.exp(-dt * FREE)); want = this.speed * dt;
      } else if (Math.abs(this.speed) > 0.002) { want = this.speed * dt; this.speed *= Math.exp(-dt * TAUT); } else this.speed = 0;
    }
    const turn = clamp(want, -room, room);
    if (this.holding) { this.speed += (turn / real - this.speed) * (1 - Math.exp(-real * 40)); this.lag = clamp(this.lag - turn, -BEHIND, BEHIND); }
    else if (this.lag) this.lag -= turn; else if (turn !== want) this.speed = turn / dt;
    if (!turn) return false;
    this.used += Math.abs(turn); this.byHand += Math.abs(turn);
    this.nudge(turn, byHand);
    return true;
  }
}
