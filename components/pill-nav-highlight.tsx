"use client"

import { motion, type Transition } from "motion/react"

// The white pill behind the active tab. Only the active tab renders it; the shared
// layoutId makes Motion slide it from the previous tab.
export function PillNavHighlight({ spring }: { spring: Transition }) {
  return (
    <motion.span
      layoutId="pill-nav-active"
      className="absolute inset-0 bg-nav-pill"
      // Set through style so Motion can correct the radius while the pill stretches.
      style={{ borderRadius: 9999 }}
      // The spring goes on the pill itself: a shared layoutId animation doesn't
      // reliably pick it up from MotionConfig.
      transition={{ layout: spring }}
    />
  )
}
