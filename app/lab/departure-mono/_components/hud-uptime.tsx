"use client"

import { useEffect, useState } from "react"

// A ticking uptime readout, so the pixel digits are seen changing.
export function HudUptime() {
  const [s, setS] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setS((v) => v + 1), 1000)
    return () => clearInterval(id)
  }, [])
  const hh = String(Math.floor(s / 3600)).padStart(2, "0")
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0")
  const ss = String(s % 60).padStart(2, "0")
  return <span className="tabular-nums">UP {hh}:{mm}:{ss}</span>
}
