// Cell timeline: for a dot or pixel grid, the state of every cell in every frame (base,
// white or yellow, from a 3 × 3 patch at the cell's centre), then the measurements the
// green dot terrain needed: permanent white and yellow cells, lit-cell events, twinkle
// run lengths and tick frames, and for each event a fit of onset frame against distance
// from an origin (a ring's speed and start), with the hold length by radius.
//
//   npm run measure:cells -- <frames dir> [--out timeline.bin] [--grid 80x100]
//        [--pitch 13.5] [--first 6.25,6.25] [--origin 486,567] [--event 60]
//
// --first is the first cell centre in pixel-index coordinates (a 13.5 px grid starting
// at the frame's edge: 6.25). --origin turns on the ring fit. --event is how many lit
// cells (beyond the permanent ones) make a frame part of an event.
// Writes the timeline as bytes (frames × cells; 0 base, 1 white, 2 yellow) to --out, so
// other scripts can reuse it. White: R > 175, G > 190, B > 160; yellow: R > 190,
// G > 150, B < 150 (tune in the source for other palettes).

import fs from "node:fs"
import path from "node:path"

import sharp from "sharp"

import { byFrameNumber } from "./frame-files.mjs"

const args = process.argv.slice(2)
const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const [dir] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!dir) {
  console.error("Usage: npm run measure:cells -- <frames dir> [--out file.bin] [--grid CxR] [--pitch px] [--first x,y] [--origin x,y] [--event n]")
  process.exit(1)
}
const [cols, rows] = opt("--grid", "80x100").split("x").map(Number)
const pitch = Number(opt("--pitch", 13.5))
const [fx, fy] = opt("--first", "6.25,6.25").split(",").map(Number)
const origin = opt("--origin") ? opt("--origin").split(",").map(Number) : null
const eventMin = Number(opt("--event", 60))
const out = opt("--out")
const N = cols * rows

// In frame-number order (text order puts f1000 between f100 and f101).
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort(byFrameNumber)
const F = files.length
const tl = Buffer.alloc(F * N)
for (let fi = 0; fi < F; fi++) {
  const { data, info } = await sharp(path.join(dir, files[fi])).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = Math.round(fx + c * pitch)
      const y = Math.round(fy + r * pitch)
      const s = [0, 0, 0]
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const i = ((y + dy) * info.width + x + dx) * 3
          s[0] += data[i] / 9
          s[1] += data[i + 1] / 9
          s[2] += data[i + 2] / 9
        }
      tl[fi * N + r * cols + c] = s[0] > 175 && s[1] > 190 && s[2] > 160 ? 1 : s[0] > 190 && s[1] > 150 && s[2] < 150 ? 2 : 0
    }
}
if (out) fs.writeFileSync(out, tl)
const st = (f, i) => tl[f * N + i]

// Quiet frames (few white cells) and the cells that are white or yellow through them.
const whites = Array.from({ length: F }, (_, f) => {
  let n = 0
  for (let i = 0; i < N; i++) if (st(f, i) === 1) n++
  return n
})
const floor = Math.min(...whites)
const quiet = whites.map((n, f) => (n < floor + eventMin ? f : -1)).filter((f) => f >= 0)
const perm = new Uint8Array(N)
for (let i = 0; i < N; i++) {
  let w = 0
  let y = 0
  for (const f of quiet) {
    if (st(f, i) === 1) w++
    if (st(f, i) === 2) y++
  }
  if (w > 0.9 * quiet.length) perm[i] = 1
  else if (y > 0.9 * quiet.length) perm[i] = 2
}
console.log(`${F} frames, ${quiet.length} quiet; permanent white ${perm.filter((p) => p === 1).length}, permanent yellow ${perm.filter((p) => p === 2).length}`)

// Events: runs of frames with more than --event lit cells beyond the permanent ones.
const lit = Array.from({ length: F }, (_, f) => {
  let n = 0
  for (let i = 0; i < N; i++) if (!perm[i] && st(f, i) === 1) n++
  return n
})
const events = []
lit.forEach((n, f) => {
  const on = n > eventMin
  if (on && (!events.length || events.at(-1).end !== undefined)) events.push({ start: f })
  if (!on && events.length && events.at(-1).end === undefined) events.at(-1).end = f - 1
})
for (const e of events) e.end ??= F - 1
console.log("events (frames, 1-based):", events.map((e) => `f${e.start + 1}–f${e.end + 1}, peak ${Math.max(...lit.slice(e.start, e.end + 1))}`).join("; ") || "none")

// Twinkles: white runs in quiet frames, and the frames where several start at once.
const runs = {}
const starts = {}
for (let i = 0; i < N; i++) {
  if (perm[i]) continue
  let run = 0
  for (let f = 0; f < F; f++) {
    const w = st(f, i) === 1 && whites[f] < floor + eventMin
    if (w) {
      if (!run) starts[f + 1] = (starts[f + 1] || 0) + 1
      run++
    } else if (run) {
      runs[run] = (runs[run] || 0) + 1
      run = 0
    }
  }
}
console.log("quiet white run lengths (frames: count):", Object.entries(runs).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `${k}: ${v}`).join(", "))
console.log("frames where 4+ start:", Object.entries(starts).filter(([, v]) => v > 3).slice(0, 16).map(([f, v]) => `f${f} (${v})`).join(" "))

// Per event: onset frame against distance from the origin, and hold length by radius.
if (origin) {
  for (const e of events) {
    const pts = []
    const holds = {}
    for (let i = 0; i < N; i++) {
      if (perm[i]) continue
      const c = i % cols
      const r = (i / cols) | 0
      const rad = Math.hypot(fx + c * pitch - origin[0], fy + r * pitch - origin[1])
      let on = -1
      let len = 0
      for (let f = Math.max(0, e.start - 12); f < Math.min(F, e.end + 3); f++) {
        if (st(f, i) === 1) {
          if (on < 0) on = f
          len++
        } else if (on >= 0 && len >= 6) break
        else if (on >= 0) {
          on = -1
          len = 0
        }
      }
      if (on < 0 || len < 6) continue
      pts.push([rad, on + 1])
      const bin = Math.floor(rad / 100) * 100
      ;(holds[bin] ??= []).push(len)
    }
    const fit = pts.filter(([r]) => r > 150 && r < 480)
    const mx = fit.reduce((s, p) => s + p[0], 0) / fit.length
    const my = fit.reduce((s, p) => s + p[1], 0) / fit.length
    const k = fit.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / fit.reduce((s, p) => s + (p[0] - mx) ** 2, 0)
    const at0 = my - k * mx
    const med = (a) => [...a].sort((x, y) => x - y)[a.length >> 1]
    console.log(
      `event f${e.start + 1}: onset = f${at0.toFixed(2)} + r / ${(1 / k).toFixed(2)} px per frame (radius 0 at ${((at0 - 1) / 60).toFixed(3)} s at 60 fps); ${pts.length} cells lit; median hold by 100 px: ` +
        Object.entries(holds).map(([b, h]) => `${b}: ${med(h)}`).join(", "),
    )
  }
}
