"use client"

import { useEffect, useRef } from "react"

import { palette, poster, twinkle } from "@/components/green-dot-terrain/terrain-config"
import { ringAt, terrainCells, twinkleAt, type Cell } from "@/components/green-dot-terrain/terrain-map"

// dakshpixelup's green dot terrain: a still map of noise "land" on a dot grid, with
// twinkling dots and a ring of white light that ripples out across it three times a loop.
// Canvas 2D: the map is drawn once, and each frame only redraws the lit dots.
export function GreenDotTerrain() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const cells = terrainCells()
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const base = document.createElement("canvas")
    let scale = 1

    const dotAt = (c: CanvasRenderingContext2D, cell: Cell, colour: string) => {
      c.fillStyle = colour
      c.beginPath()
      c.arc(cell.x * scale, cell.y * scale, (cell.size / 2) * scale, 0, Math.PI * 2)
      c.fill()
    }

    // Size the backing store to the displayed size, and redraw the fixed map.
    const fit = () => {
      const dpr = Math.min(3, window.devicePixelRatio || 1)
      const w = Math.round(canvas.clientWidth * dpr)
      const h = Math.round(canvas.clientHeight * dpr)
      // Check the offscreen map, not the canvas: StrictMode runs this effect twice, and
      // the second run's map is new and blank even though the canvas is already sized.
      if (base.width === w && base.height === h) return
      canvas.width = base.width = w
      canvas.height = base.height = h
      scale = w / poster.width
      const b = base.getContext("2d")!
      b.fillStyle = palette.ground
      b.fillRect(0, 0, w, h)
      for (const cell of cells) if (cell.size) dotAt(b, cell, cell.colour)
    }
    const ro = new ResizeObserver(fit)
    ro.observe(canvas)
    fit()

    let raf = 0
    const draw = (now: number) => {
      const t = reduced ? 0 : (now / 1000) % poster.loop
      const step = Math.floor(t * twinkle.hz)
      ctx.drawImage(base, 0, 0)
      if (!reduced)
        for (let i = 0; i < cells.length; i++) {
          const cell = cells[i]
          if (!cell.size) continue
          const lit = ringAt(cell, i, t) ?? (twinkleAt(cell, step, i) ? cell.ink.flash : null)
          if (lit) dotAt(ctx, cell, lit)
        }
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <main className="flex h-svh items-center justify-center bg-black">
      <canvas
        ref={ref}
        role="img"
        aria-label="A dark green dot-matrix map of land, outlined in bright dots, with rings of white light rippling across it"
        className="aspect-[4/5] w-[min(calc(100vw-2rem),72svh)]"
      />
    </main>
  )
}
