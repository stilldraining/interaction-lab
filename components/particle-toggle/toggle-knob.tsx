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
  rimArc,
  rimSwing,
  themeFade,
  toggleSize,
} from "@/components/particle-toggle/particle-toggle-motion"

const { knob, inset, height: trackHeight } = toggleSize

// The glass knob. Its two edges move on different springs, leading edge first,
// so it stretches across the track and thins a little while it does. It carries
// the neon rim, the coloured haze and the icon.
export function ToggleKnob({ day, pressed }: { day: boolean; pressed: boolean }) {
  const reduced = useReducedMotion()
  const start = (on: boolean) => inset + (on ? knobTravel : 0)
  const left = useMotionValue(start(day))
  const right = useMotionValue(start(day) + knob)
  const width = useTransform(() => right.get() - left.get())
  const height = useTransform(() => knob / Math.pow(width.get() / knob, knobThin))
  const top = useTransform(() => (trackHeight - height.get()) / 2)

  // The rim's centre as a CSS conic angle (0 = top, clockwise): 180 puts it under
  // the knob at night, 0 over it by day. It only ever counts down, half a turn per
  // toggle, so it always swings round the knob's leading side.
  const rimTarget = useRef(day ? 0 : 180)
  const rimAngle = useMotionValue(day ? 0 : 180)
  const rimFrom = useTransform(rimAngle, (a) => `${a - rimArc.solid - rimArc.fade}deg`)

  // The state last animated to. Comparing with it (rather than skipping the first
  // run) keeps StrictMode's second mount from counting as a toggle.
  const shown = useRef(day)
  useEffect(() => {
    if (shown.current === day) return
    shown.current = day
    const l = start(day)
    const r = l + knob
    rimTarget.current -= 180
    if (reduced) {
      rimAngle.jump(rimTarget.current)
      const a = animate(left, l, { duration: 0.2 })
      const b = animate(right, r, { duration: 0.2 })
      return () => { a.stop(); b.stop() }
    }
    // Heading right, the right edge leads; heading left, the left edge does.
    const a = animate(right, r, day ? knobLead : knobTrail)
    const b = animate(left, l, day ? knobTrail : knobLead)
    const c = animate(rimAngle, rimTarget.current, rimSwing)
    return () => { a.stop(); b.stop(); c.stop() }
  }, [day, reduced, left, right, rimAngle])

  const fade = (on: boolean) => ({ opacity: on ? 1 : 0 })

  return (
    <motion.div className="pointer-events-none absolute" style={{ left, top, width, height }}>
      <motion.div
        className="relative size-full"
        animate={{ scale: pressed ? knobPress : 1 }}
        transition={{ type: "spring", visualDuration: 0.15, bounce: 0.3 }}
      >
        {/* Coloured haze: pooled under the knob at night, over it by day */}
        <motion.div
          className="absolute -inset-x-10 top-1/3 -bottom-16 rounded-full bg-radial from-ptoggle-haze-night to-transparent to-70% blur-xl"
          initial={false} animate={fade(!day)} transition={themeFade}
        />
        <motion.div
          className="absolute -inset-x-12 -top-16 bottom-1/3 rounded-full bg-radial from-ptoggle-haze-day to-transparent to-70% blur-2xl"
          initial={false} animate={fade(day)} transition={themeFade}
        />
        {/* The glass: night and day skins, crossfaded */}
        <motion.div
          className="absolute inset-0 rounded-[26px] bg-linear-to-b from-ptoggle-knob-night-top via-ptoggle-knob-night-mid via-65% to-ptoggle-knob-night-bottom shadow-ptoggle-knob-night"
          initial={false} animate={fade(!day)} transition={themeFade}
        />
        <motion.div
          className="absolute inset-0 rounded-[26px] bg-linear-to-b from-ptoggle-knob-day-top via-ptoggle-knob-day-mid via-40% to-ptoggle-knob-day-bottom shadow-ptoggle-knob-day"
          initial={false} animate={fade(day)} transition={themeFade}
        />
        {/* Neon rim: a ring 4px outside the knob, showing only the arc the conic mask
            lets through. It sits over the glass so the glass's shadow doesn't dull it, and
            the mask box is padded so its glow isn't clipped. The stops are rimArc's:
            10° fade in, 108° solid, 10° fade out. */}
        <motion.div
          className="absolute -inset-10 [mask-image:conic-gradient(from_var(--rim-from),transparent,black_10deg,black_118deg,transparent_128deg)]"
          style={{ "--rim-from": rimFrom } as React.CSSProperties}
        >
          <motion.div
            className="absolute inset-9 rounded-[30px] border-2 border-ptoggle-rim-night shadow-ptoggle-rim-night"
            initial={false} animate={fade(!day)} transition={themeFade}
          />
          <motion.div
            className="absolute inset-9 rounded-[30px] border-2 border-ptoggle-rim-day shadow-ptoggle-rim-day"
            initial={false} animate={fade(day)} transition={themeFade}
          />
        </motion.div>
        <ParticleIcon mode={day ? "day" : "night"} />
      </motion.div>
    </motion.div>
  )
}
