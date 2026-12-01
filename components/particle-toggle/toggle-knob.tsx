"use client"

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react"
import { useEffect, useRef } from "react"

import { ParticleIcon } from "@/components/particle-toggle/particle-icon"
import {
  knobLead,
  knobPress,
  knobThin,
  knobTrail,
  knobTravel,
  themeFade,
  toggleSize,
} from "@/components/particle-toggle/particle-toggle-motion"

const { knob, inset, height: trackHeight } = toggleSize

// The glass knob. Its two edges move on different springs, leading edge first,
// so it stretches across the track and thins a little while it does. It carries
// the neon rim (under it at night, over it by day), the coloured haze and the icon.
export function ToggleKnob({ day, pressed }: { day: boolean; pressed: boolean }) {
  const reduced = useReducedMotion()
  const start = (on: boolean) => inset + (on ? knobTravel : 0)
  const left = useMotionValue(start(day))
  const right = useMotionValue(start(day) + knob)
  const width = useTransform(() => right.get() - left.get())
  const height = useTransform(() => knob / Math.pow(width.get() / knob, knobThin))
  const top = useTransform(() => (trackHeight - height.get()) / 2)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const l = start(day)
    const r = l + knob
    if (reduced) {
      const a = animate(left, l, { duration: 0.2 })
      const b = animate(right, r, { duration: 0.2 })
      return () => { a.stop(); b.stop() }
    }
    // Heading right, the right edge leads; heading left, the left edge does.
    const a = animate(right, r, day ? knobLead : knobTrail)
    const b = animate(left, l, day ? knobTrail : knobLead)
    return () => { a.stop(); b.stop() }
  }, [day, reduced, left, right])

  const fade = (on: boolean) => ({ opacity: on ? 1 : 0 })

  return (
    <motion.div className="pointer-events-none absolute" style={{ left, top, width, height }}>
      <motion.div
        className="relative size-full"
        animate={{ scale: pressed ? knobPress : 1 }}
        transition={{ type: "spring", visualDuration: 0.15, bounce: 0.3 }}
      >
        {/* Coloured haze on the stage around the knob */}
        <motion.div
          className="absolute -inset-12 rounded-full bg-radial from-ptoggle-haze-night to-transparent to-70% blur-xl"
          initial={false} animate={fade(!day)} transition={themeFade}
        />
        <motion.div
          className="absolute -inset-16 rounded-full bg-radial from-ptoggle-haze-day to-transparent to-70% blur-2xl"
          initial={false} animate={fade(day)} transition={themeFade}
        />
        {/* Neon rim: a ring 4px outside the knob, masked to its lower or upper edge */}
        <motion.div
          className="absolute -inset-1 rounded-[30px] border-2 border-ptoggle-rim-night shadow-ptoggle-rim-night [mask-image:linear-gradient(to_top,black_38%,transparent_52%)]"
          initial={false} animate={fade(!day)} transition={themeFade}
        />
        <motion.div
          className="absolute -inset-1 rounded-[30px] border-2 border-ptoggle-rim-day shadow-ptoggle-rim-day [mask-image:linear-gradient(to_bottom,black_38%,transparent_52%)]"
          initial={false} animate={fade(day)} transition={themeFade}
        />
        {/* The glass: night and day skins, crossfaded */}
        <motion.div
          className="absolute inset-0 rounded-[26px] bg-linear-to-b from-ptoggle-knob-night-top to-ptoggle-knob-night-bottom shadow-ptoggle-knob-night"
          initial={false} animate={fade(!day)} transition={themeFade}
        />
        <motion.div
          className="absolute inset-0 rounded-[26px] bg-linear-to-b from-ptoggle-knob-day-top to-ptoggle-knob-day-bottom shadow-ptoggle-knob-day"
          initial={false} animate={fade(day)} transition={themeFade}
        />
        <ParticleIcon mode={day ? "day" : "night"} />
      </motion.div>
    </motion.div>
  )
}
