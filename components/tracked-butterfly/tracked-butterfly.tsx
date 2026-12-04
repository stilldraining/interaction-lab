"use client"

import { useEffect, useRef } from "react"

import { bob, body, cells, drift, flap, grid, hud, ink, ping, points, regions, stage, wave } from "@/components/tracked-butterfly/butterfly-config"
import { colour as cellHex, firstCol, firstRow, shape } from "@/components/tracked-butterfly/wing-cells"
import { hash } from "@/components/tracked-butterfly/noise"

import "./butterfly-fonts.css"

type Rgb = number[]
type Wave = { x: number; y: number; born: number; quiet: number; end: number; cross: number; hitAge: number; hitY: number }
type Ping = { i: number; born: number }

const mix = (a: Rgb, b: Rgb, k: number) => a.map((v, i) => v + (b[i] - v) * k)
const rgb = (c: Rgb) => `rgb(${Math.min(255, c[0]) | 0},${Math.min(255, c[1]) | 0},${Math.min(255, c[2]) | 0})`
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (a: number, b: number, v: number) => {
  const k = clamp01((v - a) / (b - a))
  return k * k * (3 - 2 * k)
}
const luma = (c: Rgb) => 0.3 * c[0] + 0.55 * c[1] + 0.15 * c[2]

// The wing at rest: every cell's colour on the clip's grid (0 where there's no cell),
// columns k = firstCol …, rows i = firstRow ….
const WK = cellHex[0].length / 6
const WI = cellHex.length
const wingRgb = new Float32Array(WK * WI * 3)
const wingHas = new Float32Array(WK * WI)
cellHex.forEach((line, r) => {
  for (let c = 0; c < WK; c++) {
    const v = [0, 2, 4].map((q) => parseInt(line.slice(c * 6 + q, c * 6 + q + 2), 16))
    if (v[0] + v[1] + v[2] === 0) continue
    wingHas[r * WK + c] = 1
    for (let q = 0; q < 3; q++) wingRgb[(r * WK + c) * 3 + q] = v[q]
  }
})
const hasAt = (k: number, i: number) => {
  const c = k - firstCol
  const r = i - firstRow
  return c >= 0 && c < WK && r >= 0 && r < WI ? wingHas[r * WK + c] : 0
}
// The scan's outline per row: between its outermost cells (a wave lights some gaps inside it).
const scanSpan: [number, number][] = []
for (let r = 0; r < WI; r++) {
  let a = 1e9
  let b = -1e9
  for (let c = 0; c < WK; c++) if (wingHas[r * WK + c] && grid.x0 + grid.dx * (c + firstCol) < body.x - 12) {
    a = Math.min(a, c + firstCol)
    b = Math.max(b, c + firstCol)
  }
  scanSpan.push([a, b])
}
// Bilinear: the wing's colour (and how much of a cell is there) at a fractional cell.
const sample = (kf: number, jf: number, out: Float32Array) => {
  const k0 = Math.floor(kf)
  const i0 = Math.floor(jf)
  const fk = kf - k0
  const fi = jf - i0
  out[0] = out[1] = out[2] = out[3] = 0
  for (let b = 0; b < 2; b++)
    for (let a = 0; a < 2; a++) {
      const c = k0 + a - firstCol
      const r = i0 + b - firstRow
      if (c < 0 || c >= WK || r < 0 || r >= WI) continue
      const w = (a ? fk : 1 - fk) * (b ? fi : 1 - fi)
      const n = r * WK + c
      if (!wingHas[n]) continue
      out[0] += wingRgb[n * 3] * w
      out[1] += wingRgb[n * 3 + 1] * w
      out[2] += wingRgb[n * 3 + 2] * w
      out[3] += w
    }
}

// The cell's shape, normalised so its core's middle 5 rows average 1.
// The gap rows (4 px or more from the row's centre) are halved: averaging over rows the clip
// rounds to whole pixels smears the core into them, so they measured about twice as bright
// as the clip's gaps look (check 1, round 3).
const norm = (s: number[][]) => {
  let m = 0
  for (let b = 5; b <= 15; b++) m += (s[b][3] + s[b][4]) / 22
  return Float32Array.from(s.flatMap((row, b) => row.map((v) => (v / m) * (Math.abs(b - 10) >= 8 ? 0.5 : 1))))
}
const shapeRendered = norm(shape.rendered)
const shapeScan = norm(shape.scan)
// A lit cell's bloom: its whole block, fading through the gap rows.
const shapeBloom = Float32Array.from({ length: 21 * 7 }, (_, n) => {
  const off = Math.abs(Math.floor(n / 7) - 10) / 2
  return off <= 3 ? 1 : off <= 4 ? 0.45 : 0.12
})

// The screen's cells (fixed) and the area they're drawn in, in the clip's px.
const K0 = 18
const K1 = 137
const NK = K1 - K0 + 1
const I0 = -8
const I1 = 59
const NI = I1 - I0 + 1
const AX = 126
const AY = 290
const AW = 836
const AH = 598

// The wing's width against rest, s seconds into a flap: one smooth curve through the
// measured points (a monotone cubic, so it never overshoots between them). Round 2 eased
// each 4-frame segment on its own, which stopped the fold dead at every point: the
// butterfly moved in 4-frame lurches whenever it flapped.
const flapSlopes = (() => {
  const tbl = flap.width
  const d = tbl.slice(1).map(([f1, w1], i) => (w1 - tbl[i][1]) / (f1 - tbl[i][0]))
  const m = tbl.map((_, i) => (i === 0 || i === tbl.length - 1 ? 0 : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2))
  for (let i = 0; i < d.length; i++) {
    if (d[i] === 0) {
      m[i] = m[i + 1] = 0
      continue
    }
    const a = m[i] / d[i]
    const b = m[i + 1] / d[i]
    const h = a * a + b * b
    if (h > 9) {
      m[i] = (3 * a * d[i]) / Math.sqrt(h)
      m[i + 1] = (3 * b * d[i]) / Math.sqrt(h)
    }
  }
  return m
})()
function flapWidth(s: number) {
  const fr = s * 60
  const tbl = flap.width
  if (fr <= 0 || fr >= tbl[tbl.length - 1][0]) return 1
  for (let i = 1; i < tbl.length; i++)
    if (fr <= tbl[i][0]) {
      const [f0, w0] = tbl[i - 1]
      const [f1, w1] = tbl[i]
      const h = f1 - f0
      const k = (fr - f0) / h
      const k2 = k * k
      const k3 = k2 * k
      return (2 * k3 - 3 * k2 + 1) * w0 + (k3 - 2 * k2 + k) * h * flapSlopes[i - 1] + (-2 * k3 + 3 * k2) * w1 + (k3 - k2) * h * flapSlopes[i]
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

    // The cells are drawn pixel by pixel at the clip's size, then scaled to the canvas.
    const layer = document.createElement("canvas")
    layer.width = AW
    layer.height = AH
    const lctx = layer.getContext("2d")!
    const image = lctx.createImageData(AW, AH)
    const px = image.data
    // Each pixel's screen cell and its place in the cell's shape (fixed: the grid doesn't move).
    const pixCell = new Int32Array(AW * AH).fill(-1)
    const pixShape = new Uint8Array(AW * AH)
    for (let y = 0; y < AH; y++)
      for (let x = 0; x < AW; x++) {
        const sx = x + AX
        const sy = y + AY
        const k = Math.floor(sx / grid.dx)
        const i = Math.round((sy + 0.5 - grid.y0) / grid.dy)
        const b = Math.round((sy + 0.5 - (grid.y0 + grid.dy * i)) * 2) + 10
        if (k < K0 || k > K1 || i < I0 || i > I1 || b < 0 || b > 20) continue
        pixCell[y * AW + x] = (i - I0) * NK + (k - K0)
        pixShape[y * AW + x] = b * 7 + (sx - grid.dx * k)
      }
    // Each screen cell's colour this frame, its bloom, and which shape it takes.
    const cellRgb = new Float32Array(NK * NI * 3)
    const cellBloom = new Float32Array(NK * NI * 3)
    const cellScan = new Uint8Array(NK * NI)
    const tmp = new Float32Array(4)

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
      // Where the ring first reaches the body (the nearest point of its column).
      const bx = body.x + shift.x
      const by = Math.min(body.bottom + shift.y, Math.max(body.top + shift.y, p.y))
      const hit = Math.hypot(p.x - bx, p.y - by)
      const cross = Math.abs(p.x - bx) > wave.body.near ? Math.sign(p.x - bx) : 0
      // The flaps wait until a circle from the click would have left the furthest cell of
      // the outline (fitted on the clip: flap 5 deepest at f685); the wave is dropped once
      // its wake has left the wing, on whichever side runs longest.
      const corners = [[198, 358], [893, 348], [210, 823], [893, 824], [540, 824], [540, 340]]
      const far = Math.max(...corners.map(([x, y]) => Math.hypot(x - p.x, y - p.y)))
      const last = cross ? Math.max(hit + 360, ...corners.filter(([x]) => Math.sign(x - bx) === cross).map(([x, y]) => Math.hypot(x - p.x, y - p.y))) : far
      waves.push({ ...p, born: t, quiet: t + ageAt(far), end: t + ageAt(Math.max(far, last) + wave.recover), cross, hitAge: ageAt(hit), hitY: by - shift.y })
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
      const pd = pointer ? Math.hypot(pointer.x - body.x, pointer.y - body.y) : 0
      const pull = drift.a + drift.b * pd
      const aim = pointer ? { x: (pointer.x - body.x) * pull, y: (pointer.y - body.y) * pull } : { x: 0, y: 0 }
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
        const [px0, py0] = points[p.i]
        const at = project(px0, py0)
        return { ...at, i: p.i, a: (t - p.born) * 60, left: px0 < body.x }
      })

      const sp = cells.sparkle
      const spRun = (t * sp.speed) / sp.period
      const flick = t * 60

      // Every screen cell: the wing it shows now, then the waves, pings and sparkles on it.
      cellRgb.fill(0)
      cellBloom.fill(0)
      for (let i = I0; i <= I1; i++) {
        const y = grid.y0 + grid.dy * i
        for (let kk = K0; kk <= K1; kk++) {
          const n = (i - I0) * NK + (kk - K0)
          const x = grid.x0 + grid.dx * kk
          const us = x - bx
          // Back onto the wing at rest: the point of the wing this screen cell shows.
          const u = us / widthAt(us < 0, y)
          const wy = y - oy + lift(u, y)
          const kf = (body.x + u - grid.x0) / grid.dx
          const jf = (wy - grid.y0) / grid.dy
          sample(kf, jf, tmp)
          const cover = tmp[3]
          const bodyCell = Math.abs(us) <= wave.body.half && wy > body.top - 6 && wy < body.bottom + 4
          const scanSide = us < -wave.body.half && !bodyCell
          // A gap in the scan inside its outline (some light in a wave).
          let gapIn = false
          if (scanSide && cover < 0.5) {
            const wr = Math.round(jf) - firstRow
            const wk = Math.round(kf)
            const span = scanSpan[wr]
            gapIn = !!span && wk >= span[0] && wk <= span[1] && hasAt(153 - wk, Math.round(jf)) > 0 && hash(kk, i, 37) < wave.gaps.share
          }
          if (cover < 0.02 && !gapIn && !pingNow.length) continue
          const h = hash(kk, i, 11)

          // The waves over this cell: how lit (and in what colour), and how dimmed.
          let hot = 0
          let hotCol: Rgb = ink.scan
          let dim = 1
          let bodyFlare = 0
          if (cover > 0.02 || gapIn)
            for (const wv of waves) {
              const age = t - wv.born
              const r = radius(age)
              const pal = scanSide ? wave.scan : wave.rendered
              // The far side of a wave that crossed the body runs from it as a nearly straight front.
              const farSide = wv.cross !== 0 && !bodyCell && Math.sign(us) !== wv.cross
              const hitR = radius(wv.hitAge)
              const d = farSide ? r - hitR - Math.hypot(us, (y - oy - wv.hitY) * wave.body.flat) : r - Math.hypot(x - wv.x, y - wv.y)
              if (bodyCell && wv.cross !== 0) {
                // The body flares as the ring reaches it, then drops below rest and recovers.
                const tb = age - wv.hitAge
                const B = wave.body
                bodyFlare = Math.max(bodyFlare, smooth(-B.rise, B.peak, tb) * (1 - smooth(B.hold, B.fall, tb)))
                if (tb > B.hold) dim = Math.min(dim, tb < B.dimUntil ? 1 - (1 - B.dim) * smooth(B.hold, B.fall, tb) : 1 - (1 - B.dim) * (1 - smooth(B.dimUntil, B.recover, tb)))
                continue
              }
              if (d < -2 || d > pal.recover) continue
              const soft = (scanSide ? 0.6 + 0.3 * h + 0.1 * hash(kk, i, Math.floor(flick / 3), 31) : 1) * (0.55 + 0.45 * smooth(0, 0.1, age))
              let a = 0
              let col: Rgb = pal.colours.core
              if (d < pal.front) {
                a = clamp01((d + 4) / 10)
                col = pal.colours.front
              } else if (d < pal.core + Math.max(0, 60 - age * 400)) {
                // (just after the press the core fills the whole disc, softly)
                a = d > pal.core && age < 0.15 ? 0.75 : 1
                // On the scan the pink only shows near the start; then the band runs teal.
                // (counted from when the front reaches the scan half: a click on the rendered half
                // shows pink on the scan only as the wave crosses the body)
                if (scanSide) {
                  const reach = wv.cross > 0 ? wv.hitAge : wv.x > bx ? ageAt(wv.x - bx) : 0
                  // (a click on the scan keeps its pink ~0.45 s; one from the rendered half only briefly)
                  const pinkUntil = reach > 0 ? [reach + 0.15, reach + 0.3] : [0.38, 0.58]
                  col = hash(kk, i, 33) < 1 - smooth(pinkUntil[0], pinkUntil[1], age) ? pal.colours.core : wave.scan.colours.late
                  // and a pink-white line runs just inside the front all the way across
                  if (d < pal.front + wave.scan.line) col = wave.scan.colours.line
                }
                // On the rendered half it's a mix of lavender and deeper violet-pink cells.
                else if (h > 0.4) col = wave.rendered.colours.pink
                else if (h < 0.15) col = wave.rendered.colours.white
                // further out it becomes a broad pale lavender flash
                if (!scanSide) col = mix(col, wave.rendered.colours.late, smooth(0.3, 0.6, age))
                // and pink-white for its first ~0.3 s, white-hot round the click
                if (age < 0.25 && !farSide) col = mix(wave.flash, col, smooth(0.06, 0.25, age))
                if (age < 0.12 && r - d < 30) col = wave.rendered.colours.white
              } else if (d < pal.back) {
                // the back fades out softly (on the scan, a long teal tail)
                a = scanSide ? (1 - smooth(pal.core, pal.back, d)) * 0.9 : 1 - 0.6 * ((d - pal.core) / (pal.back - pal.core))
                // On the rendered half a broken cyan arc rides just inside the core.
                col = !scanSide && d < pal.core + 8 && h > 0.35 ? wave.rendered.colours.inner : pal.colours.back
              } else if (d < pal.wake) {
                dim = Math.min(dim, pal.dim)
              } else {
                const rec = (d - pal.wake) / (pal.recover - pal.wake)
                dim = Math.min(dim, pal.dim + (1 - pal.dim) * rec)
              }
              // (past the body, the band runs weaker)
              a *= soft * pal.strength * (gapIn && cover < 0.5 ? wave.gaps.strength : 1) * (farSide ? pal.far : 1)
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
              if (off < 4.5 && (p.left || cover > 0.3)) {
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
          if (cover < 0.02 && hot <= 0.02) continue

          // The cell's own colour: the wing's, lightened as it folds.
          let base: Rgb = cover > 0.02 ? [tmp[0] / cover, tmp[1] / cover, tmp[2] / cover] : [0, 0, 0]
          let alpha = Math.min(1, cover)
          let scanShape = scanSide
          if (scanSide) {
            // Sparkles: mint dashes running out from the body along lanes, lighting the
            // scan's own cells hard as they pass.
            if (cover > 0.5 && hot < 0.5) {
              const wx = body.x + u
              const dxs = wx - sp.centre.x
              const dys = wy - sp.centre.y
              const rr = Math.hypot(dxs, dys)
              const lane = Math.floor((Math.atan2(dys, dxs) * 200) / sp.lane)
              const pos = rr / sp.period - spRun + hash(lane, 51)
              const seg = Math.floor(pos)
              const start = hash(lane, seg, 52) * 260
              const end = start + sp.span[0] + (sp.span[1] - sp.span[0]) * hash(lane, seg, 53)
              const on = (pos - seg) * sp.period < sp.dash && hash(lane, seg, 54) < sp.chance * (1 + fold) && rr > start && rr < end
              if (on) {
                base = ink.sparkle[Math.floor(hash(lane, seg, 55) * 4)]
                scanShape = false
              }
            }
            // In the fold the scan fills in: its gaps light as dim cells.
            if (cover < 0.5 && fold > 0.05 && hash(kk, i, 32) < fold * 0.4) {
              base = ink.scan.map((v) => v * (0.9 + 0.6 * fold))
              alpha = 1
            }
          } else if (cover > 0.02) {
            const navy = !bodyCell && cover > 0.97 && luma(base) < 60
            if (navy) base = mix(base, ink.navyLit, fold * clamp01((60 - luma(base)) / 30))
            else {
              // The forewing pales most as it turns to the light; the hindwing keeps its colours.
              // Scattered cells flash near-white, a few at the forewing's tip go mint.
              const fore = clamp01((610 - wy) / 170)
              const glint = hash(Math.round(kf), Math.round(jf), 61) > 0.6 ? 1 : 0
              base = mix(base, ink.lit, glow * flap.light * (0.5 + 0.5 * glint) * (0.5 + 0.5 * fore))
              if (glint && glow > 0.3) base = mix(base, [255, 250, 255], (glow - 0.3) * 0.6 * (0.5 + 0.5 * fore))
              if (h < 0.05 && fore > 0.6 && kf > 115) base = mix(base, ink.sparkle[3], glow)
              base = base.map((v) => v * (1 + 0.2 * glow))
            }
          }
          // The body flaring as a wave crosses it: its own colours, brighter and paler.
          // (its dim side columns light up too: in the clip the whole column runs near white)
          if (bodyFlare > 0) base = base.map((v, q) => v * (1 + 0.4 * bodyFlare) + wave.body.flash[q] * wave.body.gain * 0.55 * bodyFlare)
          const lit = hot > 0.02 ? hot : 0
          const keep = alpha * dim * (1 - lit)
          const boost = (scanSide ? cells.hot.scan : cells.hot.rendered) * lit
          const bloom = (scanSide ? cells.bloom.scan : cells.bloom.rendered) * lit
          for (let q = 0; q < 3; q++) {
            cellRgb[n * 3 + q] = base[q] * keep + hotCol[q] * boost
            cellBloom[n * 3 + q] = hotCol[q] * bloom
          }
          cellScan[n] = scanShape && lit < 0.3 ? 1 : 0
        }
      }

      // Pixel by pixel: each pixel is its cell's colour times the cell's shape.
      for (let p = 0, o = 0; p < pixCell.length; p++, o += 4) {
        const n = pixCell[p]
        if (n < 0) {
          px[o + 3] = 0
          continue
        }
        const sh = pixShape[p]
        const w = cellScan[n] ? shapeScan[sh] : shapeRendered[sh]
        const wb = shapeBloom[sh]
        const n3 = n * 3
        px[o] = cellRgb[n3] * w + cellBloom[n3] * wb
        px[o + 1] = cellRgb[n3 + 1] * w + cellBloom[n3 + 1] * wb
        px[o + 2] = cellRgb[n3 + 2] * w + cellBloom[n3 + 2] * wb
        px[o + 3] = 255
      }
      lctx.putImageData(image, 0, 0)
      ctx.save()
      ctx.globalCompositeOperation = "lighter"
      ctx.drawImage(layer, AX, AY)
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

      const font = (pxs: number, spacing: number) => {
        ctx.font = `250 ${pxs}px "Fly Mono", ui-monospace, monospace`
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
