import type { Transition } from "motion/react"

// The LED wave, measured from the reference (see reference/halogen-timer/SPEC.md).
// Every LED runs the same 1.2s cycle, offset by its place in the matrix, so a lit
// band sweeps up and to the right from the bottom-left.
export const halogen = {
  // One full sweep, seconds.
  period: 1.2,
  // How long each LED stays lit per cycle, seconds.
  lit: 0.55,
  // When each LED switches on: start + col * perColumn + row * perRow (mod period).
  start: 0.141,
  perColumn: 0.172,
  perRow: -0.058,
  // Switching. The reference is near-instant; these keep it from looking digital.
  warm: 0.04,
  cool: 0.06,
  // Pausing cools every LED down, like a halogen lamp switched off.
  coolDown: {
    duration: 0.4,
    ease: "easeOut",
  } satisfies Transition as Transition,
}

// The round matrix: rows of 3, 5, 5, 5, 3 on a 5-column grid.
export const leds = [0, 1, 2, 3, 4].flatMap((row) =>
  [0, 1, 2, 3, 4]
    .filter((col) => !((row === 0 || row === 4) && (col === 0 || col === 4)))
    .map((col) => ({ row, col }))
)

const mod = (v: number, m: number) => ((v % m) + m) % m

// When this LED switches on within the cycle, seconds.
export const onAt = (row: number, col: number) =>
  mod(
    halogen.start + col * halogen.perColumn + row * halogen.perRow,
    halogen.period
  )

// Whether it's lit at a given time into the cycle.
export const litAt = (row: number, col: number, t: number) =>
  mod(t - onAt(row, col), halogen.period) < halogen.lit

// The lit layer's opacity at a time into the cycle: ramps on, holds, ramps off.
const opacityAt = (on: number, t: number) => {
  const d = mod(t - on, halogen.period)
  if (d < halogen.warm) return d / halogen.warm
  if (d < halogen.lit) return 1
  if (d < halogen.lit + halogen.cool)
    return 1 - (d - halogen.lit) / halogen.cool
  return 0
}

// One LED's cycle as keyframes starting at time 0, so every LED loops in step and
// a lit window that wraps past the end of the cycle is still exact.
export function keyframesFor(row: number, col: number) {
  const on = onAt(row, col)
  const { period, warm, lit, cool } = halogen
  const marks = [
    0,
    period,
    ...[0, warm, lit, lit + cool].map((x) => mod(on + x, period)),
  ]
  const times = [...new Set(marks.map((t) => Math.round(t * 1e6) / 1e6))].sort(
    (a, b) => a - b
  )
  return {
    opacity: times.map((t) => opacityAt(on, t === period ? 0 : t)),
    times: times.map((t) => t / period),
  }
}
