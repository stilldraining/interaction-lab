import type { Transition } from "motion/react"

// Motion for the pill nav. Tune the numbers here; see reference/SPEC.md.
//   original - the nav as first built: a slower glide with a gentle bounce
//   refined  - calmer, with a single soft settle. A slower pill shows flaws a quick one hides, so it also
//              keeps the track one width (as in the reference) and clips the pill to it,
//              fades icon colours over the pill's travel, and waits for the pill before
//              showing the label
export const pillNavVariants = ["original", "refined"] as const
export type PillNavVariant = (typeof pillNavVariants)[number]

type PillNavMotion = {
  spring: Transition
  press: { scale: number }
  label: Transition
  labelHidden: { opacity: number; filter: string }
  // Extra classes for the track, and for the active tab (Tailwind).
  trackClass: string
  activeTabClass: string
  // How long icon and label colours take to change (Tailwind duration class).
  colorDuration: string
}

export const pillNavMotion: Record<PillNavVariant, PillNavMotion> = {
  original: {
    spring: { type: "spring", bounce: 0.2, duration: 0.45 },
    press: { scale: 1 },
    label: { duration: 0.25, delay: 0.1 },
    labelHidden: { opacity: 0, filter: "blur(4px)" },
    // Same track fix as refined: one track width, pill clipped to it, so the
    // bounce can't carry the pill past the end of the track.
    trackClass: "overflow-hidden",
    activeTabClass: "data-active:min-w-30.5",
    colorDuration: "duration-150",
  },
  refined: {
    spring: { type: "spring", visualDuration: 0.32, bounce: 0.12 },
    press: { scale: 0.97 },
    label: { duration: 0.2, delay: 0.14 },
    labelHidden: { opacity: 0, filter: "blur(2px)" },
    // Clip so the pill can never poke out of the track.
    trackClass: "overflow-hidden",
    // Every active tab is as wide as the widest label (Profile), so the centred
    // track never changes width or shifts sideways mid-animation.
    activeTabClass: "data-active:min-w-30.5",
    colorDuration: "duration-300",
  },
}

export const pillNavLabelShown = { opacity: 1, filter: "blur(0px)" }
