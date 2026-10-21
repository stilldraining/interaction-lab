import type { SpringOptions, Transition } from "motion/react"

// Motion for the value slider. See reference/value-slider/SPEC.md. Tune here.

// The drawn fill and handle follow the value on this spring: near-direct while
// dragging, a glide for keyboard steps and typed values.
export const sliderFollow: SpringOptions = { visualDuration: 0.28, bounce: 0 }

// Geometry, px. The handle sits `inset` in from each end at 0% and 100%; the fill
// runs `inset` past the handle.
export const sliderSize = {
  width: 288,
  height: 36,
  inset: 8,
  labelPad: 11,
  valuePad: 11,
  valueGap: 10,
}

// Pulling past an end stretches the slider: at most `max` px, easing in over `soft`.
export const sliderStretch = { max: 14, soft: 60 }
export const sliderStretchBack: Transition = {
  type: "spring",
  visualDuration: 0.4,
  bounce: 0.3,
}
export const rubber = (overshoot: number) =>
  sliderStretch.max * (1 - Math.exp(-overshoot / sliderStretch.soft))

// The value hopping sides, and edit mode, swap through a blur.
export const sliderHidden = { opacity: 0, filter: "blur(3px)" }
export const sliderShown = { opacity: 1, filter: "blur(0px)" }
export const sliderSwap: Transition = { duration: 0.15, ease: "easeOut" }
