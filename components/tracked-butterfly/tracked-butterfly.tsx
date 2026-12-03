"use client"

import { useEffect, useRef } from "react"

import { bob, body, cells, drift, flap, grid, hud, ink, ping, points, regions, stage, wave } from "@/components/tracked-butterfly/butterfly-config"
import { colour as colourMask, firstCol, firstRow, right as rightMask, scan as scanMask } from "@/components/tracked-butterfly/wing-mask"
import { hash } from "@/components/tracked-butterfly/noise"

import "./butterfly-fonts.css"

type Rgb = number[]
type Wave = { x: number; y: number; born: number; quiet: number; end: number }
type Ping = { i: number; born: number }

const mix = (a: Rgb, b: Rgb, k: number) => a.map((v, i) => v + (b[i] - v) * k)
const scale = (a: Rgb, k: number) => a.map((v) => v * k)
const rgb = (c: Rgb) => `rgb(${Math.min(255, c[0]) | 0},${Math.min(255, c[1]) | 0},${Math.min(255, c[2]) | 0})`
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (a: number, b: number, v: number) => {
  const k = clamp01((v - a) / (b - a))
  return k * k * (3 - 2 * k)
}
const BLACK = [0, 0, 0]
const rows = rightMask.length

// The mask, by the clip's own column k (76 = the body's left bright column) and
// grid row j. Right half: 0 none, 1 faint, 2 mid, 3 full, with a colour per cell.
const level = (k: number, j: number) => {
  const line = rightMask[j - firstRow]
  const c = k - firstCol
  return line && c >= 0 && c < line.length ? Number(line[c]) : 0
}
const colourCache = new Map<number, Rgb>()
const cellColour = (k: number, j: number) => {
  const key = k * 1000 + j
  let v = colourCache.get(key)
  if (!v) {
    const line = colourMask[j - firstRow]
    const c = (k - firstCol) * 6
    v = line && c >= 0 && c < line.length ? [0, 2, 4].map((i) => parseInt(line.slice(c + i, c + i + 2), 16)) : BLACK
    colourCache.set(key, v)
  }
  return v
}
// Scan half: k is the clip's column on the left (75 = next to the body); 0 none, 1–9 green.
const scanLevel = (k: number, j: number) => {
  const line = scanMask[j - firstRow]
  const c = 75 - k
  return line && c >= 0 && c < line.length ? Number(line[c]) : 0
}
// Inside the scan's outline: between the row's outermost cells (only a wave or a ping lights the gaps).
const scanSpan = scanMask.map((line) => {
  const lit = [...line].map((v, c) => (v !== "0" ? c : -1)).filter((c) => c >= 0)
  return lit.length > 1 ? [75 - lit[lit.length - 1], 75 - lit[0]] : [1, 0]
})
const insideScan = (k: number, j: number) => {
  const s = scanSpan[j - firstRow]
  return !!s && k >= s[0] && k <= s[1]
}
const isBodyRow = (j: number) => level(76, j) > 0 && grid.y0 + grid.dy * j > body.top - 6
// How far a rendered cell is from the wing's edge, in cells (0 on the rim).
const rimCache = new Map<number, number>()
function rimDepth(k: number, j: number) {
  const key = k * 1000 + j
  let v = rimCache.get(key)
  if (v === undefined) {
    v = 2
    for (let r = 1; r <= 2 && v === 2; r++)
      for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) if (k + a >= 76 && level(k + a, j + b) === 0) v = r - 1
    rimCache.set(key, v)
  }
  return v
}
const luma = (c: Rgb) => 0.3 * c[0] + 0.55 * c[1] + 0.15 * c[2]

// The wing's width against rest, s seconds into a flap (the measured curve).
function flapWidth(s: number) {
  const fr = s * 60
  const tbl = flap.width
  if (fr <= 0 || fr >= tbl[tbl.length - 1][0]) return 1
  for (let i = 1; i < tbl.length; i++)
    if (fr <= tbl[i][0]) {
      const [f0, w0] = tbl[i - 1]
      const [f1, w1] = tbl[i]
      const k = (fr - f0) / (f1 - f0)
      return w0 + (w1 - w0) * (0.5 - Math.cos(Math.PI * k) / 2)
    }
  return 1
}

// The wave's front: it speeds up a little as it goes (W1: ~6.2 px a frame on the scan,
// ~6.6 across the far wing).
const radius = (age: number) => wave.r0 + wave.speed * age + wave.accel * age * age
const ageAt = (r: number) => {
  const a = wave.accel
  const b = wave.speed
  const c = wave.r0 - r
  return c >= 0 ? 0 : (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a)
}
// The unmarked line ends: the outer scan points, pushed out from the body to the wing's edge.
const farPoints = points
  .filter(([x, y]) => x < body.x && Math.hypot(x - body.lock.x, y - body.lock.y) > 120)
  .map(([x, y]) => [body.lock.x + (x - body.lock.x) * hud.lineRun, body.lock.y + (y - body.lock.y) * hud.lineRun])

// Navedux's tracked pixel butterfly: the right half rendered in glowing cells, the
// left half its scan, and a HUD that ties 25 tracked points to your pointer. The
// butterfly drifts toward the pointer and flaps every ~1.15 s, except while a
// click's wave runs across it.
export function TrackedButterfly() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const waves: Wave[] = []
    const pings: Ping[] = ping.start.map(([i, age]) => ({ i, born: -age }))
    let pointer: { x: number; y: number } | null = null
    const shift = { x: 0, y: 0 }
    let t = 0
    let last = performance.now()
    let nextPing = 0.15
    let pingSeed = 1
    // The flaps: starts so far (one before the clip's first, to set the bob going).
    const flapStarts = [flap.first - flap.every]
    let nextFlap = flap.first
    let flapCount = 0
    let quietUntil = 0
    let raf = 0
    const layer = document.createElement("canvas")
    const lctx = layer.getContext("2d")!

    const toStage = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      return { x: ((e.clientX - r.left) / r.width) * stage, y: ((e.clientY - r.top) / r.height) * stage }
    }
    const move = (e: PointerEvent) => (pointer = toStage(e))
    // When the pointer leaves, the wings give a small, shallow flap.
    let leftAt = -10
    const leave = () => {
      if (pointer) leftAt = t
      pointer = null
    }
    const down = (e: PointerEvent) => {
      const p = toStage(e)
      pointer = p
      if (reduced) return
      // The wave runs until its front leaves the furthest cell of the outline (the
      // flaps wait for that); it's dropped once its wake has left too.
      const far = Math.max(...[[198, 358], [893, 348], [210, 823], [893, 824], [540, 824], [540, 340]].map(([x, y]) => Math.hypot(x - p.x, y - p.y)))
      waves.push({ ...p, born: t, quiet: t + ageAt(far), end: t + ageAt(far + wave.recover) })
    }
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerleave", leave)
    canvas.addEventListener("pointercancel", leave)
    canvas.addEventListener("pointerdown", down)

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
      for (let g = 0; g < stage; g += 96) {
        ctx.moveTo(g + 0.5, 0)
        ctx.lineTo(g + 0.5, stage)
        ctx.moveTo(0, g + 0.5)
        ctx.lineTo(stage, g + 0.5)
      }
      ctx.stroke()

      // Waves still running.
      for (let i = waves.length - 1; i >= 0; i--) if (t > waves[i].end) waves.splice(i, 1)
      for (const w of waves) quietUntil = Math.max(quietUntil, w.quiet + flap.afterWave)

      // The flap: every ~1.15 s, never while a wave runs or just after.
      if (!reduced && t >= nextFlap && t >= quietUntil) {
        flapStarts.push(t)
        if (flapStarts.length > 4) flapStarts.shift()
        nextFlap = t + flap.gaps[flapCount++ % flap.gaps.length]
      } else if (t < quietUntil) {
        nextFlap = Math.max(nextFlap, quietUntil)
      }
      const s = t - flapStarts[flapStarts.length - 1]
      const twitch = reduced ? 1 : 1 - (1 - flapWidth((t - leftAt) * flap.twitch.speed)) * flap.twitch.depth
      const widthNow = reduced ? 1 : Math.min(flapWidth(s), twitch)
      const fold = clamp01((1 - widthNow) / 0.55)
      // The wing lights up a few frames behind the fold, peaking just after it.
      const glow = reduced ? 0 : clamp01((1 - Math.min(flapWidth(s - flap.lightLag), twitch)) / 0.55)
      // The scan wing folds a little deeper and opens ~3 frames behind the rendered one.
      const widthL = reduced ? 1 : 1 - (1 - Math.min(flapWidth(s > 26 / 60 ? s - 3 / 60 : s), twitch)) * 1.05
      // The bob, tied to the flap rhythm; it settles when the flaps stop.
      const gap = flapStarts.length > 1 ? flapStarts[flapStarts.length - 1] - flapStarts[flapStarts.length - 2] : flap.every
      const ease = gap > flap.every * 1.3 ? clamp01(s / bob.low) : 1
      const settle = s > bob.hold ? Math.exp(-(s - bob.hold) / bob.settle) : 1
      const bobY = reduced ? 0 : bob.amp * Math.cos((2 * Math.PI * (s - bob.low)) / bob.period) * ease * settle

      // The drift toward the pointer.
      const aim = pointer ? { x: (pointer.x - body.x) * drift.gain, y: (pointer.y - body.y) * drift.gain } : { x: 0, y: 0 }
      const follow = 1 - Math.exp(-dt / drift.lag)
      shift.x += (aim.x - shift.x) * follow
      shift.y += (aim.y - shift.y) * follow
      const ox = shift.x
      const oy = shift.y + bobY
      const bx = body.x + ox
      // The fold lifts the wing: the top most (the forewing tip ~22 px), the bottom
      // hardly at all, and nothing at the body.
      const lift = (u: number, y: number) => fold * flap.lift * clamp01((830 - y) / 480) * Math.min(1, Math.abs(u) / 120)
      // The hindwings narrow less than the forewings (to ~55% when the forewings reach 45%).
      const widthAt = (left: boolean, y: number) => 1 - (1 - (left ? widthL : widthNow)) * (1 - (1 - flap.hindwing) * smooth(585, 635, y - oy))
      // Where a wing point (at rest) is on screen now.
      const project = (x: number, y: number) => {
        const u = x - body.x
        return { x: bx + u * widthAt(u < 0, y + oy), y: y + oy - lift(u, y) }
      }

      // Pings on tracked points.
      if (!reduced && t > nextPing && pings.length < ping.max) {
        pingSeed++
        let i = Math.floor(hash(pingSeed, 41) * points.length)
        while (pings.some((p) => p.i === i)) i = (i + 1) % points.length
        pings.push({ i, born: t })
        nextPing = t + ping.gap[0] + (ping.gap[1] - ping.gap[0]) * hash(pingSeed, 42)
      }
      for (let i = pings.length - 1; i >= 0; i--) if (t - pings[i].born > ping.life) pings.splice(i, 1)
      const pingNow = pings.map((p) => {
        const [px, py] = points[p.i]
        const at = project(px, py)
        return { ...at, i: p.i, a: (t - p.born) * 60, left: px < body.x }
      })

      if (layer.width !== size) layer.width = layer.height = size
      lctx.setTransform(1, 0, 0, 1, 0, 0)
      lctx.clearRect(0, 0, size, size)
      lctx.setTransform(k, 0, 0, k, 0, 0)
      const c = lctx
      c.globalCompositeOperation = "lighter"
      // A glowing cell: a dim block, then the core (its middle 5 rows brightest). Both
      // sit on whole pixels, as in the clip (a column's core is pixels 7k + 3 and 7k + 4),
      // or the 2 px core smears over three half-lit pixels.
      const cell = (x: number, y: number, col: Rgb, a: number, bw: number, bh: number, ba: number) => {
        const cx = x + 0.5
        const cy = Math.round(y) + 0.5
        c.fillStyle = rgb(col)
        c.globalAlpha = ba * a
        // (the block's half-pixel edges meet its neighbours' and add up to an even fill)
        c.fillRect(cx - bw / 2, Math.round(cy - bh / 2), bw, bh)
        c.globalAlpha = (1 - ba) * 0.62 * a
        c.fillRect(cx - 1, cy - 3.5, cells.core.w, cells.core.h)
        c.globalAlpha = (1 - ba) * 0.38 * a
        c.fillRect(cx - 1, cy - 2.5, cells.core.w, 5)
      }
      // A cell lit by a wave or a ping: the same, with its core running white-hot.
      const hotCell = (x: number, y: number, col: Rgb, a: number, scan = true) => {
        cell(x, y, col, a, cells.block.w, cells.block.h, scan ? cells.hot : cells.hotRendered)
        c.fillStyle = rgb(mix(col, [255, 255, 255], 0.35))
        c.globalAlpha = (scan ? 0.4 : 0.08) * a * a
        c.fillRect(x - 0.5, Math.round(y) - 2, cells.core.w, 5)
      }
      const flick = t * 60

      const j0 = firstRow - 6
      const j1 = firstRow + rows + 6
      for (let j = j0; j < j1; j++) {
        const y = grid.y0 + grid.dy * j
        for (let kk = 22; kk < 140; kk++) {
          const x = grid.x0 + grid.dx * kk
          const us = x - bx
          // Back onto the wing at rest: the column and row this screen cell shows.
          const u = us / widthAt(us < 0, y)
          const kw = Math.round((body.x + u - grid.x0) / grid.dx)
          const jw = Math.round((y - oy + lift(u, y) - grid.y0) / grid.dy)
          const right = kw >= 76
          const bodyCol = isBodyRow(jw) && kw >= 75 && kw <= 78
          let lv = 0
          let base: Rgb = BLACK
          let navy = false
          if (bodyCol) {
            lv = 3
            // The two middle columns run white-hot down the body.
            base = kw === 76 || kw === 77 ? scale(cellColour(kw, jw), 1.15) : cellColour(kw === 75 ? 78 : kw, jw)
          } else if (right) {
            lv = level(kw, jw)
            if (lv) {
              base = scale(cellColour(kw, jw), cells.colour)
              navy = lv === 1 && rimDepth(kw, jw) > 0 && luma(base) < 60
            }
          } else {
            lv = scanLevel(kw, jw)
            // A gap in the scan still lights in a wave if it's inside the wing's outline (the
            // rendered wing's, mirrored: it's smooth, so the wave reads as a round glow).
            if (!lv && insideScan(kw, jw) && level(153 - kw, jw) > 0) lv = -1
          }
          const inside = lv !== 0
          if (!inside && !pingNow.length) continue
          const h = hash(kk, j, 11)
          const scanSide = !right && !bodyCol

          // The waves over this cell: how lit (and in what colour), and how dimmed.
          let hot = 0
          let hotCol: Rgb = BLACK
          let dim = 1
          if (inside)
            for (const wv of waves) {
              const r = radius(t - wv.born)
              const d = r - Math.hypot(x - wv.x, y - wv.y)
              const pal = scanSide ? wave.scan : wave.rendered
              if (d < -2 || d > pal.recover) continue
              const age = t - wv.born
              const soft = (scanSide ? 0.6 + 0.3 * h + 0.1 * hash(kk, j, Math.floor(flick / 3), 31) : 1) * (0.55 + 0.45 * smooth(0, 0.1, age))
              let a = 0
              let col: Rgb = pal.colours.core
              if (d < pal.front) {
                a = clamp01((d + 4) / 10)
                col = pal.colours.front
              } else if (d < pal.core + (scanSide ? 0 : 14 * smooth(0.3, 0.8, age)) + Math.max(0, 60 - age * 400)) {
                // (just after the press the core fills the whole disc, softly; on the rendered
                // half the band broadens as it goes)
                a = d > pal.core && age < 0.15 ? 0.75 : 1
                // On the scan the pink only shows near the start; then the band runs teal.
                // (counted from when the front reaches the scan half: a click on the rendered half
                // shows pink on the scan only as the wave crosses the body)
                if (scanSide) {
                  const reach = wv.x > body.x ? ageAt(wv.x - body.x) : 0
                  // (a click on the scan keeps its pink ~0.45 s; one from the rendered half only briefly)
                  const pinkUntil = reach > 0 ? [reach + 0.15, reach + 0.3] : [0.38, 0.58]
                  col = hash(kk, j, 33) < 1 - smooth(pinkUntil[0], pinkUntil[1], age) ? pal.colours.core : wave.scan.colours.late
                }
                // On the rendered half it's a mix of pink-white and deeper pink cells.
                else if (h > 0.4) col = wave.rendered.colours.pink
                else if (h < 0.15) col = wave.rendered.colours.white
                // further out it becomes a broad pale lavender-white flash
                if (!scanSide) col = mix(col, wave.rendered.colours.late, smooth(0.3, 0.6, age))
                // and pink-white for its first ~0.3 s, white-hot round the click
                if (age < 0.25) col = mix(wave.flash, col, smooth(0.06, 0.25, age))
                if (age < 0.12 && r - d < 30) col = wave.rendered.colours.white
              } else if (d < pal.back) {
                // the back fades out softly (on the scan, a long teal tail)
                a = scanSide ? (1 - smooth(pal.core, pal.back, d)) * 0.9 : 1 - 0.6 * ((d - pal.core) / (pal.back - pal.core))
                // On the rendered half a broken cyan arc rides just inside the pink core.
                col = !scanSide && d < pal.core + 8 && h > 0.35 ? wave.rendered.colours.inner : pal.colours.back
              } else if (d < pal.wake) {
                dim = Math.min(dim, pal.dim)
              } else {
                const rec = (d - pal.wake) / (pal.recover - pal.wake)
                dim = Math.min(dim, pal.dim + (1 - pal.dim) * rec)
              }
              a *= soft * pal.strength
              if (a > hot) {
                hot = a
                hotCol = col
              }
            }
          // Pings: the box's cells, then a growing rounded-square ring.
          for (const p of pingNow) {
            const dx = Math.abs(x - p.x)
            const dy = Math.abs(y - p.y)
            if (dx > 40 || dy > 40) continue
            // The cells in its box stay lit (pink-white and cyan on the rendered half) for most of its life.
            if (dx < 13 && dy < 13) {
              // (On the scan half they light only briefly; the ring carries it.)
              const a = p.left ? 1 - smooth(2, 8, p.a) : 1 - smooth(12, 27, p.a)
              const col = p.left ? ping.cyan : h > 0.15 ? ping.pink : ping.cyan
              if (a > hot) {
                hot = a
                hotCol = col
              }
            }
            if (p.a > 3) {
              const side = ping.ring[0] + (ping.ring[1] - ping.ring[0]) * smooth(3, 14, p.a)
              // A rounded square on the scan, a round ring of lit wing cells on the rendered half.
              const dd = p.left ? Math.pow(dx ** 4 + (dy * 0.9) ** 4, 0.25) : Math.hypot(dx, dy * 0.9)
              const off = Math.abs(dd - side / 2)
              if (off < 4.5 && (p.left || inside)) {
                const life = 1 - smooth(14, 27, p.a)
                const col = p.left ? mix(ping.teal, ping.cyan, smooth(0, 0.6, life)) : mix(ping.pinkDim, ping.pink, smooth(0, 0.6, life))
                const a = life * (1 - off / 6)
                if (a > hot) {
                  hot = a
                  hotCol = col
                }
              }
            }
          }
          if (!inside && hot <= 0.02) continue

          if (scanSide) {
            // The scan: soft dim green cells; sparkles switch hard to mint; the wave and pings light it.
            if (lv > 0) {
              const period = cells.sparkle.frames[0] + Math.floor(hash(kk, j, 21) * (cells.sparkle.frames[1] - cells.sparkle.frames[0] + 1))
              const slot = Math.floor(flick / period + hash(kk, j, 22))
              const off = hash(kk, j, slot, 23) < cells.sparkle.off
              const share = cells.sparkle.share * (1 + 2 * fold)
              const lit = hash(kk, j, slot, 24) < share || (hash(kk - 1, j, Math.floor(flick / period + hash(kk - 1, j, 22)), 24) < share && h < 0.5)
              const g = scale(ink.scan, Math.min(1.3, (30 + 10 * lv) / 56) * (1 + 0.2 * fold))
              if (lit && !off && hot < 0.5) cell(x, y, ink.sparkle[Math.floor(hash(kk, j, slot, 25) * 4)], dim * (1 - hot), cells.block.w, cells.block.h, 0.22)
              else if (!off) cell(x, y, g, dim * (1 - hot), cells.scan.w, cells.scan.h, cells.scan.alpha)
            }
            // In the fold the scan fills in: its gaps light as dim cells.
            else if (fold > 0.05 && hash(kk, j, 32) < fold * 0.4) cell(x, y, scale(ink.scan, 0.9 + 0.6 * fold), dim * (1 - hot), cells.scan.w, cells.scan.h, cells.scan.alpha)
            if (hot > 0.02) hotCell(x, y, hotCol, hot)
          } else if (inside) {
            // Rendered (and the body): the clip's colour for this cell, lightened as the wing folds.
            let col = base
            if (navy) col = mix(col, ink.navyLit, fold)
            else {
              // The forewing pales most as it turns to the light; the hindwing keeps its colours.
              // Scattered cells flash near-white, a few at the forewing's tip go mint.
              const fore = clamp01((610 - (grid.y0 + grid.dy * jw)) / 170)
              const glint = h > 0.6 ? 1 : 0
              col = mix(col, ink.lit, glow * flap.light * (0.5 + 0.5 * glint) * (0.5 + 0.5 * fore))
              if (glint && glow > 0.3) col = mix(col, [255, 250, 255], (glow - 0.3) * 0.6 * (0.5 + 0.5 * fore))
              if (h < 0.05 && fore > 0.6 && kw > 115) col = mix(col, ink.sparkle[3], glow)
              col = scale(col, 1 + 0.2 * glow)
            }
            const fade = lv === 1 && !navy && rimDepth(kw, jw) === 0 ? 0.9 : 1
            cell(x, y, col, dim * fade * (1 - hot), cells.block.w, cells.block.h, cells.block.alpha)
            if (hot > 0.02) hotCell(x, y, hotCol, hot, false)
          } else if (hot > 0.02) {
            hotCell(x, y, hotCol, hot)
          }
        }
      }
      c.globalCompositeOperation = "source-over"
      c.globalAlpha = 1
      // The cells twice: blurred for the glow, then sharp.
      ctx.save()
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalCompositeOperation = "lighter"
      ctx.filter = `blur(${cells.glow.blur * k}px)`
      ctx.globalAlpha = cells.glow.alpha
      ctx.drawImage(layer, 0, 0)
      ctx.filter = "none"
      ctx.globalAlpha = 1
      ctx.drawImage(layer, 0, 0)
      ctx.restore()

      // Antennae: thin curves rising from the head and flaring out, with teardrop
      // tips; in the fold the tips come in (left +12, right −5).
      ctx.strokeStyle = ink.antenna
      ctx.fillStyle = ink.antenna
      ctx.lineWidth = 1.5
      for (const sd of [-1, 1]) {
        const root = { x: bx + (sd < 0 ? -3 : 6), y: body.top + oy }
        const tip = { x: bx + (sd < 0 ? -56 + 12 * fold : 59 - 5 * fold), y: 381 + oy - 0.4 * lift(120, 381) }
        ctx.beginPath()
        ctx.moveTo(root.x, root.y)
        ctx.quadraticCurveTo(root.x - sd * 2, tip.y + 40, tip.x, tip.y)
        ctx.stroke()
        const ang = Math.atan2(tip.y - (tip.y + 40), tip.x - (root.x - sd * 2)) + Math.PI / 2
        ctx.beginPath()
        ctx.ellipse(tip.x, tip.y, 3.5, 5, ang, 0, Math.PI * 2)
        ctx.fill()
      }

      // The hub sits on the pointer; with no pointer it locks onto the body.
      const lock = !pointer
      const hub = lock ? { x: bx + body.lock.x - body.x, y: body.lock.y + oy } : pointer!

      const font = (px: number, spacing: number) => {
        ctx.font = `250 ${px}px "Fly Mono", ui-monospace, monospace`
        ctx.letterSpacing = `${spacing}px`
      }
      ctx.textBaseline = "alphabetic"
      ctx.lineWidth = 1
      const at = points.map(([x0, y0]) => project(x0, y0))
      ctx.strokeStyle = ink.line
      ctx.beginPath()
      for (const p of at) {
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(hub.x, hub.y)
      }
      ctx.stroke()
      // More lines, from unmarked points out at the scan wing's edge (with the hub on the
      // body they look like the marked lines running on past their points).
      ctx.strokeStyle = ink.lineFar
      ctx.beginPath()
      for (const [fx, fy] of farPoints) {
        const q = project(fx, fy)
        ctx.moveTo(q.x, q.y)
        ctx.lineTo(hub.x, hub.y)
      }
      ctx.stroke()
      // The points' squares; a pinged one turns teal and grows, then shrinks back.
      at.forEach((p, i) => {
        const pg = pingNow.find((q) => q.i === i)
        const grow = pg ? 1 - smooth(12, 27, pg.a) : 0
        const half = 7 + ((ping.box - 14) / 2) * grow
        ctx.strokeStyle = grow > 0.02 ? rgb(mix([176, 176, 198], [106, 228, 192], grow)) : ink.point
        ctx.strokeRect(Math.round(p.x - half) + 0.5, Math.round(p.y - half) + 0.5, half * 2 - 1, half * 2 - 1)
      })
      font(12, 0.7)
      ctx.fillStyle = ink.text.coords
      at.forEach((p, i) => {
        if (points[i][2]) ctx.fillText(`X ${Math.round(p.x)} Y ${Math.round(p.y)}`, p.x + 11.5, p.y - 12.5)
      })

      // A boxed label: a black tab with a hairline border.
      const tab = (x: number, y: number, label: string, colour: string, border: string) => {
        const w = Math.round(ctx.measureText(label).width + 11)
        ctx.fillStyle = "#000"
        ctx.fillRect(x, y, w, hud.tab.h)
        ctx.strokeStyle = border
        ctx.strokeRect(x + 0.5, y + 0.5, w - 1, hud.tab.h - 1)
        ctx.fillStyle = colour
        ctx.fillText(label, x + 6, y + 14.5)
      }

      // The hindwing boxes follow their wings and narrow as they fold.
      font(14, 1)
      for (const rg of regions) {
        const w = 1 - (1 - (rg.x0 < body.x ? widthL : widthNow)) * flap.boxSqueeze
        const xa = bx + (rg.x0 - body.x) * w
        const xb = bx + (rg.x1 - body.x) * w
        const outer = Math.max(Math.abs(rg.x0 - body.x), Math.abs(rg.x1 - body.x))
        const ya = rg.y0 + oy - lift(outer, rg.y0)
        const yb = rg.y1 + oy - lift(outer, rg.y1)
        ctx.strokeStyle = ink.rect
        ctx.strokeRect(Math.round(xa) + 0.5, Math.round(ya) + 0.5, Math.round(xb - xa), Math.round(yb - ya))
        tab(Math.round(xa) + 1, Math.round(ya) - 26, rg.label, ink.text.region, ink.tab)
      }

      // The hub box, its side ticks and its tab.
      const bw = hud.box.w
      const bh = hud.box.h
      ctx.strokeStyle = ink.box
      ctx.lineWidth = 1.5
      ctx.strokeRect(hub.x - bw / 2, hub.y - bh / 2, bw, bh)
      ctx.strokeStyle = ink.tick
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(hub.x - bw / 2 - hud.tick, hub.y + 0.5)
      ctx.lineTo(hub.x - bw / 2, hub.y + 0.5)
      ctx.moveTo(hub.x + bw / 2, hub.y + 0.5)
      ctx.lineTo(hub.x + bw / 2 + hud.tick, hub.y + 0.5)
      ctx.stroke()
      tab(Math.round(hub.x + hud.tab.dx), Math.round(hub.y + hud.tab.dy), lock ? "LOCK" : "TARGET", ink.text.lock, ink.tab)

      // The corner label.
      font(14, 1.9)
      const corner = `TRACKING ${points.length} POINTS`
      const cw = 183
      ctx.strokeStyle = ink.corner
      ctx.strokeRect(65.5, 108.5, cw, 20)
      ctx.fillStyle = ink.text.corner
      ctx.fillText(corner, 71, 122.5)
      ctx.letterSpacing = "0px"

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerleave", leave)
      canvas.removeEventListener("pointercancel", leave)
      canvas.removeEventListener("pointerdown", down)
    }
  }, [])

  return (
    <main className="flex h-svh items-center justify-center bg-butterfly-stage">
      <canvas
        ref={ref}
        role="img"
        aria-label="A butterfly made of glowing cells, half rendered and half a green scan, tracked by a targeting display that follows the pointer"
        className="aspect-square w-[min(100vw,100svh)] cursor-default touch-none"
      />
    </main>
  )
}
