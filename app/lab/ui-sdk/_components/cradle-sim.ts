// A Newton's cradle whose middle body is a switch thumb on a rail.
// Pure maths, no DOM: the rig calls step() and draws the result.
//
// Row, left to right: L2, L1, thumb, R1, R2. Balls are pendulums; the thumb
// slides on a rail between -HALF and +HALF with a bistable latch pulling it to
// whichever end it is nearer. Collisions are 1D along the row.
//
// The thumb commits a side when it crosses the middle, and locks at that end
// until the balls it struck have rung out. Without the lock the return swing
// knocks it straight back. A strong enough throw from the other side still
// flips it once the lock is off.

export const D = 44 // ball and thumb diameter, px
export const LEN = 200 // wire length, px
export const TRAVEL = 52 // thumb travel, px
export const HALF = TRAVEL / 2

const G = 2400 // px/s²
const BALL_DAMP = 0.3 // 1/s
const MAX_ANGLE = 0.6 // rad, how far a ball can be pulled out
const E = 0.92 // restitution
const LATCH = 1500 // px/s², pull towards the nearer end
const RAIL_FRICTION = 2.5 // 1/s
const KICK = 640 // px/s, thumb speed after a press
const STILL = 0.02 // energy below which a ball is at rest
const LOCK_MAX = 5 // s, a lock never lasts longer than this
const DT = 1 / 600

export type Side = -1 | 1

type Ball = { pivot: number; a: number; w: number; held: boolean; goal: number; lastGoal: number }

export type Cradle = {
  balls: Ball[]
  x: number
  v: number
  side: Side
  locked: number // seconds left, 0 = free
  driven: boolean // heading to a side after a press, ignores the latch
  asleep: boolean
  acc: number
}

export const PIVOTS = [-HALF - 2 * D, -HALF - D, HALF + D, HALF + 2 * D]

export function createCradle(on: boolean): Cradle {
  return {
    balls: PIVOTS.map((pivot) => ({ pivot, a: 0, w: 0, held: false, goal: 0, lastGoal: 0 })),
    x: on ? HALF : -HALF,
    v: 0,
    side: on ? 1 : -1,
    locked: 0,
    driven: false,
    asleep: true,
    acc: 0,
  }
}

export const ballX = (b: Ball) => b.pivot + LEN * Math.sin(b.a)
export const ballY = (b: Ball) => LEN * Math.cos(b.a)

// Outer balls only swing outwards from rest; the row stops them going inwards.
function clampAngle(b: Ball, a: number) {
  return b.pivot < 0 ? Math.min(0.02, Math.max(-MAX_ANGLE, a)) : Math.max(-0.02, Math.min(MAX_ANGLE, a))
}

export function grab(c: Cradle, i: number) {
  const b = c.balls[i]
  b.held = true
  b.goal = b.lastGoal = b.a
  c.asleep = false
}

export function aim(c: Cradle, i: number, angle: number) {
  const b = c.balls[i]
  b.goal = clampAngle(b, angle)
}

export function release(c: Cradle, i: number) {
  c.balls[i].held = false
  c.asleep = false
}

// A press, keyboard toggle or agent change: drive the thumb to that side.
export function press(c: Cradle, side: Side) {
  c.locked = 0
  c.driven = true
  c.v = side * KICK
  c.asleep = false
}

type Body = { x: number; v: number; thumb: boolean; ball?: Ball; held: boolean }

function resolve(c: Cradle, row: Body[]) {
  for (let pass = 0; pass < 6; pass++) {
    const forward = pass % 2 === 0
    for (let k = 0; k < row.length - 1; k++) {
      const j = forward ? k : row.length - 2 - k
      const p = row[j]
      const q = row[j + 1]
      const overlap = p.x + D - q.x
      if (overlap <= 0) continue
      // A body is a wall if it's held, locked, or pinned against its end stop.
      const pWall = p.held || (p.thumb && (c.locked > 0 || p.x <= -HALF))
      const qWall = q.held || (q.thumb && (c.locked > 0 || q.x >= HALF))
      const closing = p.v - q.v
      if (closing > 0) {
        if (pWall && !qWall) q.v = p.v + E * closing
        else if (qWall && !pWall) p.v = q.v - E * closing
        else if (!pWall && !qWall) {
          const mid = (p.v + q.v) / 2
          p.v = mid - (E * closing) / 2
          q.v = mid + (E * closing) / 2
        }
      }
      if (pWall && qWall) continue
      if (pWall) q.x += overlap
      else if (qWall) p.x -= overlap
      else {
        p.x -= overlap / 2
        q.x += overlap / 2
      }
    }
  }
}

function ballEnergy(b: Ball) {
  return 0.5 * b.w * b.w + (G / LEN) * (1 - Math.cos(b.a))
}

function substep(c: Cradle, onCommit: (side: Side) => void) {
  for (const b of c.balls) {
    if (b.held) {
      b.w = (b.goal - b.lastGoal) / DT
      b.lastGoal = b.goal
      b.a = b.goal
      continue
    }
    b.w += (-(G / LEN) * Math.sin(b.a) - BALL_DAMP * b.w) * DT
    b.a += b.w * DT
  }

  if (c.locked > 0) {
    c.v = 0
    c.x = c.side * HALF
  } else {
    const pull = c.driven ? 0 : (c.x >= 0 ? 1 : -1) * LATCH
    c.v += (pull - RAIL_FRICTION * c.v) * DT
    c.x += c.v * DT
    // Resting against a stop: the stop takes the latch's push, not the ball beyond it.
    if (!c.driven && Math.abs(c.x) > HALF && Math.abs(c.v) < 30) {
      c.x = Math.sign(c.x) * HALF
      c.v = 0
    }
  }

  const row: Body[] = [
    ...c.balls.slice(0, 2).map((b) => ({ x: ballX(b), v: LEN * b.w * Math.cos(b.a), thumb: false, ball: b, held: b.held })),
    { x: c.x, v: c.v, thumb: true, held: false },
    ...c.balls.slice(2).map((b) => ({ x: ballX(b), v: LEN * b.w * Math.cos(b.a), thumb: false, ball: b, held: b.held })),
  ]
  resolve(c, row)

  for (const body of row) {
    if (body.thumb) {
      if (c.locked === 0) {
        c.x = body.x
        c.v = body.v
      }
    } else if (body.ball && !body.ball.held) {
      const b = body.ball
      b.a = clampAngle(b, Math.asin(Math.max(-0.95, Math.min(0.95, (body.x - b.pivot) / LEN))))
      b.w = body.v / (LEN * Math.cos(b.a))
    }
  }

  // End stops. Arriving means moving into the stop, not being struck there.
  let arrived = false
  if (c.locked === 0 && Math.abs(c.x) >= HALF) {
    c.x = Math.sign(c.x) * HALF
    if (c.v * c.x > 0) {
      arrived = c.driven || Math.abs(c.v) > 40
      c.v = -0.2 * c.v
    }
  }

  const side: Side = c.x >= 0 ? 1 : -1
  if (side !== c.side) {
    c.side = side
    // Past the middle it's heading for that end; treat it like a press so it
    // locks on arrival even after giving its speed to the ball it hits.
    c.driven = true
    onCommit(side)
  }
  // Arrived at the committed end: lock until the struck side calms down.
  if (arrived) {
    c.driven = false
    c.locked = LOCK_MAX
  }
  if (c.locked > 0) {
    const struck = c.side > 0 ? c.balls.slice(2) : c.balls.slice(0, 2)
    const calm = struck.every((b) => !b.held && ballEnergy(b) < STILL)
    c.locked = calm ? 0 : Math.max(0, c.locked - DT)
    if (c.locked === 0) c.v = 0
  }
}

// Advance by real elapsed seconds in fixed substeps. Returns false once
// everything is at rest, so the rig can stop its frame loop.
export function step(c: Cradle, elapsed: number, onCommit: (side: Side) => void) {
  c.acc = Math.min(c.acc + elapsed, 0.1)
  while (c.acc >= DT) {
    substep(c, onCommit)
    c.acc -= DT
  }
  const moving =
    c.locked > 0 ||
    c.driven ||
    Math.abs(c.v) > 1 ||
    Math.abs(Math.abs(c.x) - HALF) > 0.5 ||
    c.balls.some((b) => b.held || ballEnergy(b) > STILL * 0.05)
  c.asleep = !moving
  return moving
}

// Reduced motion: no simulation, the thumb just sits at its side.
export function snap(c: Cradle, side: Side) {
  c.x = side * HALF
  c.v = 0
  c.side = side
  c.locked = 0
  c.driven = false
  for (const b of c.balls) {
    b.a = 0
    b.w = 0
  }
}
