"use client"

import { useEffect, useRef } from "react"

import { antennae, body, cells, flap, forewing, hindwing, hud, ink, pitch, ripple, stage } from "@/components/tracked-butterfly/butterfly-config"
import { hash } from "@/components/green-dot-terrain/noise"

import "./butterfly-fonts.css"

type Cell = { x: number; y: number; right: boolean; isBody: boolean; d: number; h: number; edge: number }
type Wave = { x: number; y: number; born: number }

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k)
const wingStops = ink.wing.map(hex)
function wingColour(d: number) {
  const f = Math.min(0.999, Math.max(0, d)) * (wingStops.length - 1)
  const i = Math.floor(f)
  return mix(wingStops[i], wingStops[i + 1], f - i)
}

// Sample the outline onto the grid once: which cells are wing, which half, how far
// from the body (for the gradient), and how close to the edge (for the scallops).
function buildCells(): Cell[] {
  const path = new Path2D()
  for (const outline of [forewing, hindwing])
    for (const side of [1, -1]) {
      outline.forEach(([x, y], i) => {
        const px = body.x + (x - body.x) * side
        if (i === 0) path.moveTo(px, y)
        else path.lineTo(px, y)
      })
      path.closePath()
    }
  const probe = document.createElement("canvas").getContext("2d")!
  const out: Cell[] = []
  const reach = 380
  for (let y = 300; y < 900; y += pitch.y)
    for (let x = body.x - 420 + ((420 % pitch.x) - pitch.x / 2); x < body.x + 420; x += pitch.x) {
      const isBody = Math.abs(x - body.x) <= body.half && y >= body.top && y <= body.bottom
      if (!isBody && !probe.isPointInPath(path, x, y)) continue
      // How deep inside the outline: count neighbours one and two cells out.
      let edge = 0
      for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]])
        if (!probe.isPointInPath(path, x + ox * pitch.x * 1.5, y + oy * pitch.y)) edge++
      const c = Math.round(x / pitch.x)
      const r = Math.round(y / pitch.y)
      out.push({ x, y, right: x >= body.x, isBody, d: Math.hypot(x - body.x, (y - 560) * 1.15) / reach, h: hash(c, r, 1), edge })
    }
  return out
}

// 25 points spread over both wings, none closer than minSpacing.
function pickPoints(all: Cell[]) {
  const wing = all.filter((c) => !c.isBody && c.edge < 3)
  const order = [...wing].sort((a, b) => hash(a.x, a.y, 9) - hash(b.x, b.y, 9))
  const picked: Cell[] = []
  for (const c of order) {
    if (picked.length >= hud.points) break
    if (picked.every((p) => Math.hypot(p.x - c.x, p.y - c.y) > hud.minSpacing)) picked.push(c)
  }
  return picked
}

// Navedux's tracked pixel butterfly: the right half rendered in glowing pills, the
// left half its scan in dark dots and flickering mint readings, and a HUD that ties
// 25 tracked points to your pointer, locking onto the body. Click to send a ripple
// across the wings; click the body, or wait, and it flaps.
export function TrackedButterfly() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const all = buildCells()
    const points = pickPoints(all)
    const waves: Wave[] = []
    let pointer: { x: number; y: number } | null = null
    const box = { x: body.x, y: (body.top + body.bottom) / 2 }
    let t = 0
    let last = performance.now()
    let flapStart = flap.first
    let raf = 0
    const layer = document.createElement("canvas")
    const lctx = layer.getContext("2d")!

    const toStage = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      return { x: ((e.clientX - r.left) / r.width) * stage, y: ((e.clientY - r.top) / r.height) * stage }
    }
    const onBody = (p: { x: number; y: number }) => Math.abs(p.x - body.x) < 30 && p.y > body.top - 20 && p.y < body.bottom + 20
    const move = (e: PointerEvent) => (pointer = toStage(e))
    const leave = () => (pointer = null)
    const down = (e: PointerEvent) => {
      const p = toStage(e)
      pointer = p
      if (reduced) return
      if (onBody(p)) flapStart = t
      else waves.push({ ...p, born: t })
    }
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerleave", leave)
    canvas.addEventListener("pointerdown", down)

    // How folded the wings are, 0 (open) to 1: a quick fold and a slower open.
    const folded = () => {
      const s = t - flapStart
      if (s < 0) return 0
      if (s < flap.fold) return 1 - (1 - s / flap.fold) ** 2
      if (s < flap.fold + flap.open) {
        const k = (s - flap.fold) / flap.open
        return 1 - k * k * (3 - 2 * k)
      }
      // Schedule the next idle flap.
      flapStart = t + flap.every[0] + hash(Math.floor(t * 10), 3) * (flap.every[1] - flap.every[0])
      return 0
    }

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      t += dt
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const size = Math.round(canvas.clientWidth * dpr)
      if (canvas.width !== size) canvas.width = canvas.height = size
      const k = size / stage
      ctx.setTransform(k, 0, 0, k, 0, 0)
      ctx.fillStyle = ink.stage
      ctx.fillRect(0, 0, stage, stage)

      // Faint background grid.
      ctx.strokeStyle = ink.grid
      ctx.lineWidth = 1
      for (let g = 0; g <= stage; g += 96) {
        ctx.beginPath()
        ctx.moveTo(g, 0)
        ctx.lineTo(g, stage)
        ctx.moveTo(0, g)
        ctx.lineTo(stage, g)
        ctx.stroke()
      }

      const f = reduced ? 0 : folded()
      const sx = 1 - flap.depth * f
      const place = (x: number) => body.x + (x - body.x) * sx
      const lightBand = (t * 0.12) % 1.6 - 0.3 // a soft lighter band sliding across the wing
      const flick = Math.floor(t * cells.flicker)
      const live = waves.filter((w) => t - w.born < ripple.life)
      waves.length = 0
      waves.push(...live)

      // Cells go to their own layer, drawn twice below: blurred for the glow, then sharp.
      if (layer.width !== size) layer.width = layer.height = size
      lctx.setTransform(1, 0, 0, 1, 0, 0)
      lctx.clearRect(0, 0, size, size)
      lctx.setTransform(k, 0, 0, k, 0, 0)
      const cx = lctx
      cx.globalCompositeOperation = "lighter"
      for (const c of all) {
        // Scalloped, eroded edges: outer cells drop out by a stable chance.
        if (c.edge >= 3 && c.h < 0.5) continue
        const x = place(c.x)
        const y = c.y
        // The ripple: is this cell inside a ring's band?
        let wave: number[] | null = null
        for (const w of live) {
          const age = t - w.born
          const radius = ripple.speed * age
          const dd = Math.hypot(x - w.x, y - w.y) - radius
          if (Math.abs(dd) < ripple.band / 2) {
            const fade = 1 - age / ripple.life
            wave = c.right ? [...ink.rippleLight, fade] : [...(dd > 0 ? ink.ripplePink : ink.rippleCyan), fade]
          }
        }
        if (c.isBody) {
          cx.fillStyle = c.h > 0.75 ? ink.bodyBright : ink.bodyCell
          cx.globalAlpha = 0.95
          cx.fillRect(x - cells.pill.w / 2, y - cells.pill.h / 2, cells.pill.w, cells.pill.h)
        } else if (c.right) {
          // Blue from the body, turning violet, then pink only at the rim.
          let [r, g, b] = wingColour(0.5 * c.d + 0.5 * Math.min(1, c.edge / 2))
          const lift = 0.25 * Math.exp(-(((c.d - lightBand) / 0.12) ** 2)) + 0.18 * (c.h - 0.5)
          ;[r, g, b] = mix([r, g, b], [255, 255, 255], Math.max(0, lift))
          if (wave) [r, g, b] = mix([r, g, b], wave.slice(0, 3), wave[3])
          cx.globalAlpha = 0.35 + 0.65 * c.h * c.h
          cx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`
          cx.fillRect(x - (cells.pill.w * sx) / 2, y - cells.pill.h / 2, Math.max(1.5, cells.pill.w * sx), cells.pill.h)
        } else {
          // The scan: eroded patches of dim dots, with mint readings flickering on.
          if (hash(Math.round(c.x / 36), Math.round(c.y / 36), 2) < cells.sparse && c.h < 0.7) continue
          if (wave) {
            cx.globalAlpha = wave[3]
            cx.fillStyle = `rgb(${wave[0]},${wave[1]},${wave[2]})`
            cx.beginPath()
            cx.ellipse(x, y, cells.dot.rx + 0.6, cells.dot.ry + 0.6, 0, 0, Math.PI * 2)
            cx.fill()
            continue
          }
          if (hash(c.x, c.y, flick) < cells.litShare) {
            cx.globalAlpha = 0.95
            cx.fillStyle = ink.mint
            cx.fillRect(x - cells.bar.w / 2, y - cells.bar.h / 2, cells.bar.w, cells.bar.h)
          } else {
            cx.globalAlpha = 0.75
            cx.fillStyle = ink.dot
            cx.beginPath()
            cx.ellipse(x, y, cells.dot.rx, cells.dot.ry, 0, 0, Math.PI * 2)
            cx.fill()
          }
        }
      }
      cx.globalCompositeOperation = "source-over"
      cx.globalAlpha = 1
      ctx.save()
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalCompositeOperation = "lighter"
      ctx.filter = `blur(${7 * k}px)`
      ctx.globalAlpha = 0.7
      ctx.drawImage(layer, 0, 0)
      ctx.filter = "none"
      ctx.globalAlpha = 1
      ctx.drawImage(layer, 0, 0)
      ctx.restore()

      // Antennae: thin curves with teardrop tips.
      ctx.strokeStyle = ink.antenna
      ctx.fillStyle = ink.antenna
      ctx.lineWidth = 2.2
      for (const [tx, ty] of antennae.tips) {
        const [rx, ry] = antennae.root
        ctx.beginPath()
        ctx.moveTo(rx, ry)
        ctx.quadraticCurveTo((rx + tx) / 2 + (tx < rx ? antennae.bend : -antennae.bend), (ry + ty) / 2 + 10, tx, ty)
        ctx.stroke()
        ctx.beginPath()
        ctx.ellipse(tx, ty, 4.5, 7, Math.atan2(ty - ry, tx - rx) + Math.PI / 2, 0, Math.PI * 2)
        ctx.fill()
      }

      // The HUD box: follows the pointer on a short spring, locks onto the body.
      const lock = !pointer || onBody(pointer)
      const goal = lock ? { x: body.x, y: (body.top + body.bottom) / 2 } : pointer!
      const ease = 1 - Math.exp(-hud.follow * dt)
      box.x += (goal.x - box.x) * ease
      box.y += (goal.y - box.y) * ease

      ctx.font = `400 13px "Fly Mono", ui-monospace, monospace`
      ctx.textBaseline = "middle"
      ctx.lineWidth = 1
      ctx.strokeStyle = ink.hud
      for (const [i, p] of points.entries()) {
        const x = place(p.x)
        ctx.beginPath()
        ctx.moveTo(x, p.y)
        ctx.lineTo(box.x, box.y)
        ctx.stroke()
        ctx.strokeRect(x - 7, p.y - 7, 14, 14)
        if (i < hud.labelled) {
          ctx.fillStyle = ink.hudText
          ctx.fillText(`X ${Math.round(x)}  Y ${Math.round(p.y)}`.replace(/ {2}/g, " "), x + 12, p.y - 2)
        }
      }

      // Hindwing boxes, which fold with the wings.
      const region = (x0: number, x1: number, label: string) => {
        const a = place(x0)
        const b = place(x1)
        ctx.strokeStyle = ink.hud
        ctx.strokeRect(Math.min(a, b), 612, Math.abs(b - a), 188)
        ctx.strokeRect(Math.min(a, b), 586, ctx.measureText(label).width + 14, 20)
        ctx.fillStyle = ink.hudText
        ctx.fillText(label, Math.min(a, b) + 7, 596)
      }
      region(340, 551, "HINDWING L")
      region(632, 838, "HINDWING R")

      // The box and its tab.
      ctx.strokeStyle = ink.box
      ctx.lineWidth = 1.5
      ctx.strokeRect(box.x - hud.box / 2, box.y - hud.box / 2, hud.box, hud.box)
      const label = lock ? "LOCK" : "TARGET"
      const lw = ctx.measureText(label).width + 14
      ctx.lineWidth = 1
      ctx.strokeStyle = ink.hud
      ctx.beginPath()
      ctx.moveTo(box.x + hud.box / 2, box.y)
      ctx.lineTo(box.x + hud.box / 2 + 8, box.y)
      ctx.stroke()
      ctx.strokeRect(box.x + hud.box / 2 + 8, box.y - 30, lw, 20)
      ctx.fillStyle = ink.hudText
      ctx.fillText(label, box.x + hud.box / 2 + 15, box.y - 20)

      // Corner label.
      const corner = `TRACKING ${hud.points} POINTS`
      ctx.strokeRect(66, 108, ctx.measureText(corner).width + 12, 20)
      ctx.fillText(corner, 72, 118)

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerleave", leave)
      canvas.removeEventListener("pointerdown", down)
    }
  }, [])

  return (
    <main className="flex h-svh items-center justify-center bg-butterfly-stage">
      <canvas
        ref={ref}
        role="img"
        aria-label="A butterfly made of glowing cells, half rendered and half a green scan, tracked by a targeting display that follows the pointer"
        className="aspect-square w-[min(100vw,100svh)] cursor-crosshair touch-none"
      />
    </main>
  )
}
