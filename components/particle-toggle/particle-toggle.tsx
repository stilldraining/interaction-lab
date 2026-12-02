"use client"

import { motion, MotionConfig } from "motion/react"
import { parseAsStringLiteral, useQueryState } from "nuqs"
import { useState } from "react"

import { themeFade } from "@/components/particle-toggle/particle-toggle-motion"
import { ToggleKnob } from "@/components/particle-toggle/toggle-knob"
import { Switch } from "@/components/ui/switch"

const themes = ["night", "day"] as const

// A tactile theme switch on a stage that follows it. The shadcn Switch sits
// invisibly over the track and does the work (role, keyboard, focus); the glass
// knob, neon rim and pixel icon are drawn underneath and follow its state.
export function ParticleToggle() {
  const [theme, setTheme] = useQueryState(
    "theme",
    parseAsStringLiteral(themes).withDefault("night")
  )
  const [pressed, setPressed] = useState(false)
  const day = theme === "day"
  const fade = (on: boolean) => ({ opacity: on ? 1 : 0 })

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative flex min-h-svh items-center justify-center overflow-hidden p-4">
        <motion.div
          className="absolute inset-0 bg-radial-[at_50%_45%] from-ptoggle-stage-night-from to-ptoggle-stage-night-to"
          initial={false} animate={fade(!day)} transition={themeFade}
        />
        <motion.div
          className="absolute inset-0 bg-radial-[at_50%_45%] from-ptoggle-stage-day-from to-ptoggle-stage-day-to"
          initial={false} animate={fade(day)} transition={themeFade}
        />

        {/* 236 × 122: toggleSize */}
        <div className="relative h-30.5 w-59">
          {/* The track: sunk into the surface at night, raised by day */}
          <motion.div
            className="absolute inset-0 rounded-[32px] bg-ptoggle-track-night shadow-ptoggle-track-night"
            initial={false} animate={fade(!day)} transition={themeFade}
          />
          <motion.div
            className="absolute inset-0 rounded-[32px] bg-ptoggle-track-day shadow-ptoggle-track-day"
            initial={false} animate={fade(day)} transition={themeFade}
          />
          <ToggleKnob day={day} pressed={pressed} />
          <Switch
            aria-label="Daylight theme"
            checked={day}
            onCheckedChange={(on) => setTheme(on ? "day" : "night")}
            onPointerDown={() => setPressed(true)}
            onPointerUp={() => setPressed(false)}
            onPointerLeave={() => setPressed(false)}
            className="absolute inset-0 size-full data-[size=default]:size-full cursor-pointer rounded-[32px] border-0 bg-transparent opacity-0 shadow-none focus-visible:opacity-100 focus-visible:ring-ptoggle-focus data-checked:bg-transparent data-unchecked:bg-transparent dark:data-unchecked:bg-transparent [&>span]:hidden"
          />
        </div>
      </main>
    </MotionConfig>
  )
}
