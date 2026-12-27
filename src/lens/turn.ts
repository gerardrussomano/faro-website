import { angleAt, HANDS, nextFacing, pull, TAKEN } from './shots';

/**
 * How the lens turns. Tons of glass on a bath of mercury: a hand, a key and the scroll all push the
 * same thing.
 *
 * Every panel that swings past is up to three flashes, and more than three in a second can harm people
 * who cannot stand flashing light. So there is a limit on how far a visitor can turn it within any one
 * second. A swipe up to that far follows the hand exactly; past it the glass is simply too heavy.
 * scripts/flashes.mjs measures the flashes, scripts/turn.test.mjs guards the limit.
 */
const DEG = Math.PI / 180;
const MOST = 39 * DEG, MOST_LARGE = 29 * DEG; // the large one for windows beyond full HD, where the flashing areas are bigger
const SPIN = -0.055; // radians a second when left alone, one flash every fourteen seconds
const KEY = 0.45; // the steady turn of a held arrow key
const FLICK = 1.4; // the fastest a hand can send it off
const FREE = 1.4, TAUT = 3; // how fast it gives up its speed, left alone and once the scroll has it, per second
const BEHIND = 0.35; // the furthest it trails a hand

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export class Turn {
  speed = 0;
  t = 0; // the scroll through scene 1, 0 to 1
  private from = 0; // how much of the turn was the scroll's when the visitor last let go
  private facing: number | null = null; // the panel the scroll is bringing round
  private way: 1 | -1 = -1;
  private still = false;
  private holding = false; private moved = false; private before = 0;
  private asked = 0; private hand = 0; private debt = 0; // what the hand did since the last frame, its speed, and how far the glass is behind it
  private pressed = 0; private settle = 0;
  private most = MOST; private clock = 0; private spent: [number, number][] = [];

  constructor(private base: number) {}

  /** The angle of the lens now. */
  get angle() { return this.facing === null ? this.base : angleAt(this.t, this.base, this.from, this.facing, this.way); }
  /** Can the visitor turn it here? */
  get ours() { return this.t < HANDS; }

  resize(w: number, h: number) { this.most = w * h > 2.1e6 ? MOST_LARGE : MOST; }

  scroll(t: number) {
    if (t < TAKEN && this.facing !== null) { this.t = 0; this.base = this.angle; this.facing = null; this.from = 0; }
    this.t = t;
    if (!this.ours) { this.holding = false; this.pressed = 0; this.debt = 0; }
    if (t >= TAKEN && this.facing === null) { this.settle = 0; this.aim(); }
  }

  /**
   * Choose the panel to bring round: the next one in the direction the lens is already going, past
   * whatever turn it still has in it, so that scrolling on never turns it back.
   */
  private aim() {
    if (this.facing !== null) { this.base = this.angle; this.from = pull(this.t); }
    const lead = this.speed / TAUT + this.debt;
    this.way = lead > 0.04 ? 1 : -1;
    if (lead * this.way < 0) { this.speed = 0; if (!this.holding) this.debt = 0; }
    this.facing = nextFacing(this.base + Math.max(0, lead * this.way) * this.way, this.way);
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
    this.speed = this.debt = this.asked = this.hand = 0;
  }
  /** The hand moved the front of the glass this far. */
  move(turn: number) {
    if (!this.holding || !turn) return;
    if (this.debt * turn < 0) this.debt = 0; // it turned back, and so does the glass
    this.debt = clamp(this.debt + turn, -BEHIND, BEHIND); this.asked += turn; this.moved = true;
  }
  /** A hand still moving sends the lens off. A hand that had stopped leaves it where the hand is. */
  release() {
    if (!this.holding) return;
    this.holding = false; this.settle = 0;
    if (Math.abs(this.hand) > 0.25) { this.speed = clamp(this.hand, -FLICK, FLICK); this.debt = 0; } else this.speed = 0;
    if (this.facing !== null) this.aim();
  }
  /** The browser took the gesture: it was a scroll or a pinch all along. */
  cancel() { if (this.holding) { this.holding = false; this.debt = 0; this.speed = this.moved ? 0 : this.before; } }
  /** An arrow key went down (-1 or 1) or up (0). */
  key(way: -1 | 0 | 1, repeat = false) {
    this.pressed = this.ours ? way : 0;
    if (this.pressed) this.debt = 0;
    if (this.pressed && !repeat) { this.speed = clamp(this.speed + way * 0.3, -KEY, KEY); if (this.facing !== null) this.aim(); }
  }
  /** For tests: stop at an angle. */
  hold(angle: number) { this.still = true; this.base = angle; this.from = 0; this.speed = this.debt = 0; this.way = -1; this.facing = this.t < TAKEN ? null : nextFacing(angle); }

  /** How far it may turn in this frame. It gets heavier as the second fills up, so it never stops dead. */
  private room(real: number) {
    this.clock += real;
    while (this.spent.length && this.spent[0][0] <= this.clock - 1.02) this.spent.shift();
    const left = this.most - this.spent.reduce((sum, [, turn]) => sum + turn, 0);
    return Math.max(0, left) * Math.min(1, real / 0.2);
  }

  /** One frame. `dt` is capped by the caller, `real` is the time that truly passed. Says whether it moved. */
  step(dt: number, real = dt) {
    const room = this.room(real);
    let want = 0, byHand = true;
    if (this.holding) {
      this.hand += (this.asked / real - this.hand) * (1 - Math.exp(-real * 40)); // forgotten within a tenth of a second of holding still
      this.asked = 0; want = this.debt;
    } else if (this.debt) want = Math.abs(this.debt) < 0.002 ? this.debt : this.debt * (1 - Math.exp(-dt * 14));
    else if (this.pressed) { this.speed += (this.pressed * KEY - this.speed) * (1 - Math.exp(-dt * 4)); want = this.speed * dt; }
    else {
      byHand = false;
      if (this.facing === null) {
        if (this.still) return false;
        this.settle = Math.min(1, this.settle + dt / 3); // it takes up its own turn gently
        this.speed += (SPIN * this.settle - this.speed) * (1 - Math.exp(-dt * FREE)); want = this.speed * dt;
      } else if (Math.abs(this.speed) > 0.002) { want = this.speed * dt; this.speed *= Math.exp(-dt * TAUT); } else this.speed = 0;
    }
    const turn = clamp(want, -room, room);
    if (this.holding || this.debt) this.debt -= turn; else if (turn !== want) this.speed = turn / dt;
    if (!turn) return false;
    this.spent.push([this.clock, Math.abs(turn)]);
    this.nudge(turn, byHand);
    return true;
  }
}
