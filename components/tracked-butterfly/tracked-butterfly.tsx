"use client"

import { useEffect, useRef } from "react"

import { body, cells, flap, grid, hud, ink, points, pose, stage, wave } from "@/components/tracked-butterfly/butterfly-config"
import { firstCol, firstRow, right as rightMask, scan as scanMask } from "@/components/tracked-butterfly/wing-mask"
import { hash } from "@/components/green-dot-terrain/noise"

import "./butterfly-fonts.css"

type Wave = { x: number; y: number; born: number }
type Ping = { k: number; j: number; born: number; right: boolean }
type Rgb = number[]

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a: Rgb, b: Rgb, k: number) => a.map((v, i) => v + (b[i] - v) * k)
const rgb = (c: Rgb) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const wingStops = ink.wing.map(hex)
function wingColour(d: number) {
  const f = clamp01(d) * (wingStops.length - 1 - 1e-6)
  const i = Math.floor(f)
  return mix(wingStops[i], wingStops[i + 1], f - i)
}
const WHITE = [255, 255, 255]
const LIT = ink.lit
const PINK = ink.wavePink
const CYAN = ink.waveCyan
const MINT = hex(ink.mint)

// The mask, by wing column (0 = the first column out from the body) and grid row.
const level = (col: number, row: number) => {
  const line = rightMask[row - firstRow]
  const k = col + 78 - firstCol
  return line && k >= 0 && k < line.length ? Number(line[k]) : 0
}
const scanned = (col: number, row: number) => {
  const line = scanMask[row - firstRow]
  return line && col >= 0 && col < line.length ? line[col] === "1" : false
}
// How far a cell is from the wing's edge, in cells (0 at the rim, up to 3).
const rimCache = new Map<number, number>()
function rimDepth(col: number, row: number) {
  const key = col * 1000 + row
  let v = rimCache.get(key)
  if (v === undefined) {
    v = 3
    for (let r = 1; r <= 3 && v === 3; r++)
      for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) if (col + a >= 0 && level(col + a, row + b) === 0) v = r - 1
    rimCache.set(key, v)
  }
  return v
}

// Navedux's tracked pixel butterfly: the right half rendered in glowing cells, the
// left half its scan, and a HUD that ties 25 tracked points to your pointer. The
// wings are held in a shallow V and turn toward the pointer; they flap in bursts;
// a click sends a wave across them.
export function TrackedButterfly() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const waves: Wave[] = []
    const pings: Ping[] = []
    let pointer: { x: number; y: number } | null = null
    const boxAt = { x: body.x, y: body.y }
    const turn = { yaw: 0, dx: 0, dy: 0 }
    let t = 0
    let last = performance.now()
    let nextPing = 0.1
    let bodyFlapAt = -10
    let raf = 0
    const layer = document.createElement("canvas")
    const lctx = layer.getContext("2d")!

    const toStage = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      return { x: ((e.clientX - r.left) / r.width) * stage, y: ((e.clientY - r.top) / r.height) * stage }
    }
    const bodyX = () => body.x + turn.dx
    const onBody = (p: { x: number; y: number }) => Math.abs(p.x - bodyX()) < 30 && p.y > body.top - 25 + turn.dy && p.y < body.bottom + 20 + turn.dy
    const move = (e: PointerEvent) => (pointer = toStage(e))
    const leave = () => (pointer = null)
    const down = (e: PointerEvent) => {
      const p = toStage(e)
      pointer = p
      if (reduced) return
      if (onBody(p)) bodyFlapAt = t
      else waves.push({ ...p, born: t })
    }
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerleave", leave)
    canvas.addEventListener("pointerdown", down)

    // One flap's extra angle, s seconds after it starts: an even fold, a quicker open.
    const flapShape = (s: number) => {
      if (s < 0 || s > flap.fold + flap.open) return 0
      if (s < flap.fold) return (1 - Math.cos((Math.PI * s) / flap.fold)) / 2
      const k = (s - flap.fold) / flap.open
      return (1 + Math.cos(Math.PI * k)) / 2
    }
    // Bursts of four flaps, ~1.2 s apart, then a rest.
    const flapAngle = () => {
      if (reduced) return 0
      const cycle = (flap.burst - 1) * flap.every + flap.fold + flap.open + flap.rest
      const s = t - flap.first
      let a = 0
      if (s >= 0) {
        const c = s % cycle
        for (let i = 0; i < flap.burst; i++) a = Math.max(a, flapShape(c - i * flap.every))
      }
      a = Math.max(a, flapShape(t - bodyFlapAt))
      return a * flap.angle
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

      // The faint background grid.
      ctx.strokeStyle = ink.grid
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let g = 0; g <= stage; g += 96) {
        ctx.moveTo(g + 0.5, 0)
        ctx.lineTo(g + 0.5, stage)
        ctx.moveTo(0, g + 0.5)
        ctx.lineTo(stage, g + 0.5)
      }
      ctx.stroke()

      // The pose: a turn toward the pointer, eased, and the flap.
      const aim = pointer && !reduced ? pointer : { x: body.x, y: body.y }
      const ease = 1 - Math.exp(-pose.follow * dt)
      turn.yaw += (Math.max(-1, Math.min(1, (aim.x - body.x) / pose.yawReach)) * pose.yaw - turn.yaw) * ease
      const clampTo = (v: number, m: number) => Math.max(-m, Math.min(m, v))
      turn.dx += (clampTo((aim.x - body.x) * pose.shift.x, pose.shift.maxX) - turn.dx) * ease
      turn.dy += (clampTo((aim.y - body.y) * pose.shift.y, pose.shift.maxY) - turn.dy) * ease
      const phi = flapAngle()
      const bx = bodyX()
      const dy = turn.dy
      const restCos = Math.cos(pose.rest)
      // Each wing's width against its width at rest.
      const widthR = Math.cos(pose.rest + phi - turn.yaw) / restCos
      const widthL = Math.cos(pose.rest + phi + turn.yaw) / restCos
      // How far each wing has turned to face the light (the fold lights it up).
      const lightR = clamp01((1 - widthR) / 0.55) * flap.light
      const lightL = clamp01((1 - widthL) / 0.55) * flap.light
      // Where a wing point is on screen now.
      const project = (x: number, y: number) => {
        const u = x - body.x
        return { x: bx + u * (u >= 0 ? widthR : widthL), y: y + dy }
      }

      // Waves: radius now, and age.
      const live = waves.filter((w) => t - w.born < wave.life)
      waves.length = 0
      waves.push(...live)
      // Pings: small rings of lit cells blinking on now and then.
      if (!reduced && t > nextPing) {
        const right = hash(Math.floor(t * 10), 4) > 0.45
        for (let tries = 0; tries < 20; tries++) {
          const col = Math.floor(hash(t * 7, tries, 5) * 50) + 2
          const row = Math.floor(hash(t * 3, tries, 6) * 46) + firstRow + 4
          if (right ? level(col, row) >= 2 : scanned(col, row)) {
            pings.push({ k: col, j: row, born: t, right })
            break
          }
        }
        nextPing = t + cells.pings.every * (0.5 + hash(t, 8))
      }
      const livePings = pings.filter((p) => t - p.born < cells.pings.life)
      pings.length = 0
      pings.push(...livePings)
      const flick = Math.floor(t * 6)

      if (layer.width !== size) layer.width = layer.height = size
      lctx.setTransform(1, 0, 0, 1, 0, 0)
      lctx.clearRect(0, 0, size, size)
      lctx.setTransform(k, 0, 0, k, 0, 0)
      const c = lctx
      c.globalCompositeOperation = "lighter"

      const rowShift = Math.round(dy / grid.dy)
      for (let j = firstRow - 3; j < firstRow + rightMask.length + 3; j++) {
        const y = grid.y0 + grid.dy * j
        const wingRow = Math.round((y - dy - grid.y0) / grid.dy)
        void rowShift
        for (let kk = 20; kk < 140; kk++) {
          const x = grid.x0 + grid.dx * kk
          const side = x >= bx ? 1 : -1
          const w = side > 0 ? widthR : widthL
          if (w <= 0.05) continue
          // Back to the wing: how far out from the body this cell looks.
          const u = Math.abs(x - bx) / w
          const col = Math.round((u - (grid.x0 + grid.dx * 78 - body.x)) / grid.dx)
          const isBody = Math.abs(x - bx) < grid.dx
          let lv = 0
          if (isBody) lv = level(x < bx ? -2 : -1, wingRow)
          else if (col >= 0) lv = side > 0 ? level(col, wingRow) : scanned(col, wingRow) ? 2 : level(col, wingRow) ? -1 : 0
          // -1: inside the outline on the scan half, but no scan cell; only a wave lights it.
          if (!lv) continue
          if (lv < 0 && !live.length) continue
          const h = hash(kk, j, 11)

          // The wave over this cell: where it sits against the band, and the band's strength.
          let pink = 0
          let cyan = 0
          let band = 0
          let gap = 0
          let flood = 0
          for (const wv of live) {
            const age = t - wv.born
            const r = wave.r0 + wave.speed * age
            const d = Math.hypot(x - wv.x, y - wv.y) - r
            const fade = clamp01((wave.life - age) / wave.fade)
            if (side < 0 && !isBody) {
              // Across the ring: a cyan rim, a pink core, cyan again, then a dimmed
              // inside with a faint teal glow.
              if (d < 8 && d > -wave.cyan - 12) {
                if (d > -4 || d < -wave.cyan + 4) cyan = Math.max(cyan, fade * (d > -4 ? clamp01((8 - d) / 6) : 0.9))
                else pink = Math.max(pink, fade)
              }
              if (d <= -wave.cyan - 12 && d > -wave.gap - 12) gap = Math.max(gap, fade)
              if (d <= -wave.cyan - 12) flood = Math.max(flood, fade * 0.12 * Math.exp((d + wave.cyan + 12) / 40))
            } else {
              band = Math.max(band, fade * 0.8 * Math.exp(-(((d + 6) / (wave.band / 2)) ** 2)))
            }
          }
          for (const p of pings) {
            if ((p.right ? 1 : -1) !== side) continue
            const pc = side > 0 ? col : col
            const dd = Math.hypot(pc - p.k, (wingRow - p.j) * 1.36)
            if (Math.abs(dd - cells.pings.radius) < 0.75) {
              const a = 1 - (t - p.born) / cells.pings.life
              if (side > 0) band = Math.max(band, a * 0.9)
              else cyan = Math.max(cyan, a)
            }
          }

          if (isBody) {
            const base = mix(hex(ink.bodyCell), WHITE, 0.15 * lightR)
            c.globalAlpha = 0.25
            c.fillStyle = rgb(base)
            c.fillRect(x - cells.block.w / 2, y - cells.block.h / 2, cells.block.w, cells.block.h)
            c.globalAlpha = 1
            c.fillStyle = h > 0.7 ? ink.bodyBright : rgb(mix(base, WHITE, band))
            c.fillRect(x - cells.core.w / 2, y - cells.core.h / 2, cells.core.w, cells.core.h)
          } else if (side > 0) {
            // Rendered: a bright core in a dim block; blue at the body to pink at the rim.
            const depth = rimDepth(col, wingRow)
            const out = col / 52
            // Pink only toward the outer rim; the edges near the body stay blue.
            const rim = (depth === 0 ? 1 : depth === 1 ? 0.5 : 0) * clamp01((out - 0.35) / 0.4)
            let base = wingColour(Math.max(out ** 1.25 * 0.82, rim * 0.95))
            if (h > 0.93 && col > 12) base = mix(base, wingStops[5], 0.7) // scattered pink cells
            const strength = (lv === 3 ? 1 : lv === 2 ? 0.7 : 0.3) * (0.78 + 0.32 * h) * (kk % 2 ? ink.dullColumn : 1)
            const lit = Math.max(lightR * (0.8 + 0.2 * h), band)
            const fill = mix(base, LIT, lit)
            c.globalAlpha = (cells.block.alpha + 0.6 * lit) * strength
            c.fillStyle = rgb(fill)
            c.fillRect(x - cells.block.w / 2, y - cells.block.h / 2, cells.block.w, cells.block.h)
            c.globalAlpha = strength
            c.fillStyle = rgb(mix(base, WHITE, lit * 0.75))
            const ch = cells.core.h - 4 * lit
            c.fillRect(x - cells.core.w / 2, y - ch / 2, cells.core.w, ch)
          } else {
            // The scan: dim pill outlines, mint readings flickering, the wave in pink and cyan.
            const dim = 1 - 0.7 * gap
            const scanInk = rgb(mix(hex(ink.scan), [120, 255, 210], lightL * 0.5))
            if (lv > 0) {
              // A soft dim block, touching its neighbours along the row, split by a dark line.
              c.globalAlpha = (0.42 + 0.22 * h) * dim
              c.fillStyle = scanInk
              c.beginPath()
              c.roundRect(x - cells.scan.w / 2, y - cells.scan.h / 2, cells.scan.w, cells.scan.h, 2.5)
              c.fill()
              c.globalAlpha = 0.35 * dim
              c.fillStyle = "#000"
              c.globalCompositeOperation = "source-over"
              c.fillRect(x - 0.5, y - cells.scan.h / 2 + 1.5, 1, cells.scan.h - 3)
              c.globalCompositeOperation = "lighter"
            }
            const reading = lv > 0 && hash(kk + (Math.floor(hash(kk, j, 3) * 7) + flick) * 0.37, j, 12) < cells.flicker.share * (1 - gap)
            const hot = Math.max(pink, cyan, flood, reading ? 0.9 : 0)
            if (hot > 0.02) {
              const colr = pink > 0.02 && pink >= cyan && pink >= flood ? PINK : cyan > 0.02 || flood > 0.02 ? CYAN : MINT
              c.globalAlpha = (colr === MINT ? 0.12 : 0.35) * hot
              c.fillStyle = rgb(colr)
              c.fillRect(x - cells.block.w / 2, y - cells.block.h / 2, cells.block.w, cells.block.h)
              c.globalAlpha = hot
              c.fillRect(x - cells.core.w / 2, y - cells.core.h / 2, cells.core.w, cells.core.h)
            }
          }
        }
      }
      c.globalCompositeOperation = "source-over"
      c.globalAlpha = 1
      // The cells twice: blurred for the glow, then sharp.
      ctx.save()
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalCompositeOperation = "lighter"
      ctx.filter = `blur(${4 * k}px)`
      ctx.globalAlpha = 0.35
      ctx.drawImage(layer, 0, 0)
      ctx.filter = "none"
      ctx.globalAlpha = 1
      ctx.drawImage(layer, 0, 0)
      ctx.restore()

      // Antennae: thin curves bowing out, with teardrop tips; they lean with the turn.
      const root = { x: bx, y: body.top + dy }
      ctx.strokeStyle = ink.antenna
      ctx.fillStyle = ink.antenna
      ctx.lineWidth = 1.6
      for (const s of [-1, 1]) {
        const tip = { x: bx + s * 55 * (s > 0 ? widthR : widthL) ** 0.3, y: 384 + dy }
        ctx.beginPath()
        ctx.moveTo(root.x + s * 2, root.y)
        ctx.quadraticCurveTo(root.x + s * 10, root.y - 80, tip.x, tip.y)
        ctx.stroke()
        ctx.beginPath()
        ctx.ellipse(tip.x, tip.y, 3.5, 6, s * 0.55, 0, Math.PI * 2)
        ctx.fill()
      }

      // The HUD box sits on the pointer, or locks onto the body.
      const lock = !pointer || onBody(pointer)
      const goal = lock ? { x: bx, y: body.y + dy } : pointer!
      const follow = 1 - Math.exp(-hud.follow * dt)
      boxAt.x += (goal.x - boxAt.x) * follow
      boxAt.y += (goal.y - boxAt.y) * follow

      ctx.font = `300 12px "Fly Mono", ui-monospace, monospace`
      ctx.letterSpacing = "1.6px"
      ctx.textBaseline = "middle"
      ctx.lineWidth = 1
      for (const [x0, y0, labelled] of points) {
        const p = project(x0, y0)
        ctx.strokeStyle = ink.hud
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(boxAt.x, boxAt.y)
        ctx.stroke()
        ctx.strokeStyle = "rgba(210, 210, 222, 0.75)"
        ctx.strokeRect(Math.round(p.x) - 6.5, Math.round(p.y) - 6.5, 13, 13)
        if (labelled) {
          ctx.fillStyle = ink.hudText
          ctx.fillText(`X ${Math.round(p.x)} Y ${Math.round(p.y)}`, p.x + 11, p.y - 16)
        }
      }

      // The hindwing boxes stay put while the wings turn.
      const region = (x: number, label: string) => {
        ctx.strokeStyle = "rgba(200, 200, 214, 0.3)"
        ctx.strokeRect(x + 0.5, 607.5 + dy, 209, 183)
        const lw = ctx.measureText(label).width + 12
        ctx.fillStyle = "#050507"
        ctx.fillRect(x + 1, 582 + dy, lw, 20)
        ctx.strokeStyle = ink.hud
        ctx.strokeRect(x + 1.5, 582.5 + dy, lw, 20)
        ctx.fillStyle = ink.hudText
        ctx.fillText(label, x + 7, 593 + dy)
      }
      region(291 + turn.dx, "HINDWING L")
      region(581 + turn.dx, "HINDWING R")

      // The box, its side ticks and its tab.
      ctx.strokeStyle = ink.box
      ctx.lineWidth = 1.5
      const bw = hud.box.w
      const bh = hud.box.h
      ctx.strokeRect(boxAt.x - bw / 2, boxAt.y - bh / 2, bw, bh)
      ctx.beginPath()
      ctx.moveTo(boxAt.x - bw / 2 - hud.tick, boxAt.y)
      ctx.lineTo(boxAt.x - bw / 2, boxAt.y)
      ctx.moveTo(boxAt.x + bw / 2, boxAt.y)
      ctx.lineTo(boxAt.x + bw / 2 + hud.tick, boxAt.y)
      ctx.stroke()
      const label = lock ? "LOCK" : "TARGET"
      const lw = ctx.measureText(label).width + 12
      ctx.fillStyle = "#050507"
      ctx.fillRect(boxAt.x + bw / 2 + 9, boxAt.y - 33, lw, 20)
      ctx.lineWidth = 1
      ctx.strokeStyle = ink.hud
      ctx.strokeRect(boxAt.x + bw / 2 + 9.5, boxAt.y - 32.5, lw, 20)
      ctx.fillStyle = ink.hudText
      ctx.fillText(label, boxAt.x + bw / 2 + 15, boxAt.y - 22)

      // Corner label.
      const corner = `TRACKING ${points.length} POINTS`
      const cw = ctx.measureText(corner).width + 12
      ctx.strokeStyle = ink.hud
      ctx.strokeRect(65.5, 108.5, cw, 20)
      ctx.fillText(corner, 71, 119)
      ctx.letterSpacing = "0px"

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
