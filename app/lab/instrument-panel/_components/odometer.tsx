"use client"

import "@/components/lab-vendor/tactile/odometer.css"

import { useEffect, useRef } from "react"

// Tactile UI's odometer (MIT) is a vanilla JS class. This wrapper mounts it on
// a div, ticks it as a live tally, and jumps it when `bump` changes.
type OdometerHandle = { setValue: (v: number, o?: { instant?: boolean }) => void; count: (rate: number) => void; destroy: () => void; value: number }

export function TactileOdometer({ start, rate, bump }: { start: number; rate: number; bump: number }) {
  const host = useRef<HTMLDivElement>(null)
  const odo = useRef<OdometerHandle | null>(null)

  useEffect(() => {
    let cancelled = false
    import("@/components/lab-vendor/tactile/odometer.mjs").then(({ Odometer }) => {
      if (cancelled || !host.current) return
      const o = new Odometer(host.current, {
        value: start,
        digits: 7,
        zeros: true,
        finish: "auto",
        bezel: "slot",
        red: "none",
        wear: 0.35,
        size: "fit",
        label: "Requests",
        sound: false,
      }) as OdometerHandle
      o.count(rate)
      odo.current = o
    })
    return () => {
      cancelled = true
      odo.current?.destroy()
      odo.current = null
    }
  }, [start, rate])

  // A burst of traffic: roll forward, carrying like a real counter.
  useEffect(() => {
    if (!bump || !odo.current) return
    odo.current.setValue(odo.current.value + bump)
  }, [bump])

  return <div ref={host} className="h-20 w-full" />
}
