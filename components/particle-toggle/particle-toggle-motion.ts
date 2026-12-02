import type { Transition } from "motion/react"

// Motion for the particle toggle. See reference/particle-toggle/SPEC.md. Tune here.

// Track and knob, px.
export const toggleSize = { width: 236, height: 122, knob: 108, inset: 7 }
export const knobTravel =
  toggleSize.width - toggleSize.inset * 2 - toggleSize.knob

// The knob's two edges. The leading one springs fast and the trailing one lags,
// so the knob stretches across the track and then contracts as it lands.
export const knobLead: Transition = {
  type: "spring",
  visualDuration: 0.22,
  bounce: 0.2,
}
export const knobTrail: Transition = {
  type: "spring",
  visualDuration: 0.34,
  bounce: 0.1,
}
// How much the knob thins as it stretches: height = 1 / stretch ^ this.
export const knobThin = 0.5
export const knobPress = 0.97

// Stage, track, knob, rim and haze crossfading between night and day. The
// reference shows a single mid-grey frame, so this is quick.
export const themeFade: Transition = { duration: 0.16, ease: "easeInOut" }

// The neon rim swings round the knob's leading side, always the same way
// (180° per toggle), and lags the knob.
export const rimSwing: Transition = { type: "spring", visualDuration: 0.7, bounce: 0.1 }
// The arc it covers either side of its centre: solid, then fading out.
export const rimArc = { solid: 54, fade: 10 }

// The icon's cells, in cell units (1 cell = `cellPitch` px).
export const cellPitch = 3.3
export const cellSize = 2.65
export const burst = {
  // Speed each cell sets off at when the icon changes, in cells per second.
  speed: [6, 22] as [number, number],
  // When each cell starts heading for its new spot, s after the switch.
  release: [0.05, 0.13] as [number, number],
  // The spring that pulls it home (per second squared, and damping ratio).
  stiffness: 260,
  dampingRatio: 0.72,
  // Air drag while it drifts before release, per second.
  drag: 5,
}
// How fast a cell's colour and brightness follow its target, per second.
export const colourFollow = 20
