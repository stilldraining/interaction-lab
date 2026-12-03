"use client"

import { useEffect, useRef } from "react"

import { createSketch } from "./sketch"

// 1080 x 1350 stage at the top-left. The 45 degree hatch is a CSS ground
// (textmode cells can't hold a diagonal pattern); every glyph is drawn by textmode.js.
export function Glyph() {
  const hostRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const t0 = performance.now()
    const canvas = document.createElement("canvas")
    canvas.width = 1080
    canvas.height = 1350
    canvas.style.width = "1080px"
    canvas.style.height = "1350px"
    host.appendChild(canvas)
    let cancelled = false
    let handle: { destroy: () => void } | undefined
    const params = new URLSearchParams(location.search)
    createSketch(canvas, () => (performance.now() - t0) / 1000, params).then((h) => {
      if (cancelled) h.destroy()
      else handle = h
    })
    return () => {
      cancelled = true
      handle?.destroy()
      canvas.remove()
    }
  }, [])
  return (
    <div
      ref={hostRef}
      className="fixed top-0 left-0 h-[1350px] w-[1080px] overflow-hidden bg-[#06010d] bg-[repeating-linear-gradient(135deg,transparent_0_5px,#201050_5px_6px)]"
    />
  )
}
