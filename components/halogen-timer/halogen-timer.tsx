"use client"

import { useEffect, useRef, useState } from "react"

import { HalogenLeds } from "@/components/halogen-timer/halogen-leds"

const format = (ms: number) => {
  const total = Math.floor(ms / 1000)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`
}

// A black pill with a sweeping red LED matrix and an elapsed-time readout.
// Tap it to pause or resume.
export function HalogenTimer() {
  const [running, setRunning] = useState(true)
  const [elapsed, setElapsed] = useState(0)
  // Time banked before the current run, and when the current run began.
  const banked = useRef(0)
  const since = useRef<number | null>(null)

  useEffect(() => {
    if (!running) return
    since.current = performance.now()
    const tick = () =>
      setElapsed(banked.current + performance.now() - since.current!)
    const id = setInterval(tick, 100)
    return () => {
      clearInterval(id)
      banked.current += performance.now() - since.current!
      since.current = null
    }
  }, [running])

  const time = format(elapsed)

  return (
    <button
      type="button"
      onClick={() => setRunning((on) => !on)}
      aria-label={`Timer ${time}, ${running ? "running" : "paused"}. Tap to ${running ? "pause" : "resume"}.`}
      className="flex h-14 w-36.5 cursor-pointer items-center gap-4.75 rounded-full bg-halogen-pill pr-4.5 pl-3.5 shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.2)] outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
    >
      <HalogenLeds running={running} />
      <span
        aria-hidden
        className="text-[26px] leading-none font-medium text-halogen-text tabular-nums"
      >
        {time}
      </span>
    </button>
  )
}
