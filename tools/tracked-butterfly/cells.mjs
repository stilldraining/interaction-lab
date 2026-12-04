// The butterfly's cells, sampled from the clip at rest, and the shape of one cell.
// Writes components/tracked-butterfly/wing-cells.ts.
//
//   node tools/tracked-butterfly/cells.mjs <the clip's 60 fps frames dir> (run from the main folder,
//   where reference/ lives; the frames are reference/x-navedux-2119808000768741439/f60)
//
// The grid (round 3, measured): columns at x = 7k + 3.5, rows at y = 351.41 + 9.3986 i (all 51
// row centres fitted on f2 and f70, ±0.4 px). Every cell gets its core's colour: the mean of its
// 2 × 5 middle pixels, leaving out the HUD's grey pixels. The rendered half and the body come
// from f2; the scan from the median of f1–f8, so the mint sparkles (lit 1–6 frames) drop out.
// Cells under a ping running on f1–f2 take their neighbours' colour. The cell's shape (its glow
// around the core, by pixel) is averaged over the wing's interior and stored per half.

import { framePath } from "./frame-path.mjs"
import { createRequire } from "node:module"
import { writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, "..", "..")
const sharp = createRequire(path.join(root, "package.json"))("sharp")

const dir = process.argv[2]
if (!dir) {
  console.error("Usage: node tools/tracked-butterfly/cells.mjs <frames dir with f001.png …>")
  process.exit(1)
}
const Y0 = 351.41
const DY = 9.3986
const K0 = 22 // columns 22 … 131 (x 157.5 … 920.5)
const K1 = 131
const I0 = -2 // rows −2 … 53 (y 332.6 … 849.5)
const I1 = 53
const BODY = [75, 78] // the body's columns (528.5 … 549.5)
const pings = [
  { x: 375, y: 628, r: 34 },
  { x: 812, y: 683, r: 30 },
  { x: 373, y: 504, r: 30 },
]

const load = async (n) => {
  const { data, info } = await sharp(framePath(dir, n)).raw().toBuffer({ resolveWithObject: true })
  return (x, y) => {
    const i = (y * info.width + x) * info.channels
    return [data[i], data[i + 1], data[i + 2]]
  }
}
// The HUD's pixels: grey lines, squares and text, and the hub box's teal outline.
const grey = (c) => (Math.max(...c) - Math.min(...c) < 22 && Math.max(...c) > 45) || (c[1] > 150 && c[1] > c[2] + 10 && c[0] < 150)
// The label tabs have an opaque black fill, so the cells under them are hidden: they take
// their neighbours' colour (LOCK on the body, the two hindwing tabs).
const tabs = [
  [575, 512, 625, 533],
  [582, 582, 690, 602],
  [292, 582, 398, 602],
]
// The core's colour: its two columns, the 5 rows nearest the row's centre.
const core = (px, k, i) => {
  const cy = Y0 + DY * i
  const got = []
  for (let y = Math.round(cy - 3); y <= Math.round(cy + 3); y++) {
    if (Math.abs(y + 0.5 - cy) > 2.5) continue
    for (const x of [7 * k + 3, 7 * k + 4]) {
      const c = px(x, y)
      if (!grey(c)) got.push(c)
    }
  }
  if (got.length < 4) return null
  return [0, 1, 2].map((q) => got.reduce((s, c) => s + c[q], 0) / got.length)
}

const frames = await Promise.all([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(load))
const rest = frames[1]
const rows = []
for (let i = I0; i <= I1; i++) {
  const row = []
  for (let k = K0; k <= K1; k++) {
    const x = 7 * k + 3.5
    const y = Y0 + DY * i
    const body = k >= BODY[0] && k <= BODY[1]
    let c
    if (x > 525 || body) c = core(rest, k, i)
    else {
      // (the frame where it's third dimmest: a sparkle lights a cell for 1–6 of these 11 frames)
      const all = frames.map((px) => core(px, k, i)).filter(Boolean).sort((a, b) => a[1] - b[1])
      c = all.length ? all[Math.min(2, all.length - 1)] : null
    }
    let v = 0
    if (c) {
      const [r, g, b] = c
      if (body) v = Math.max(r, g, b) > 30 && y > 495 && y < 700 ? 1 : 0
      else if (x > 525) v = b >= 16 && b > g + 4 ? 1 : 0
      else v = g >= 13 && g > r + 3 ? 1 : 0
    }
    const ping = pings.some((p) => Math.hypot(x - p.x, y - p.y) < p.r)
    const tab = tabs.some(([a, b, c2, d]) => x > a - 2 && x < c2 + 2 && y > b - 4 && y < d + 4)
    row.push({ k, i, x, y, c: v ? c : null, fill: (ping && v) || tab, body })
  }
  rows.push(row)
}
const cell = (k, i) => rows[i - I0]?.[k - K0]
// The antennae cross the grid above the body: lone cells there aren't wing.
for (const row of rows)
  for (const q of row)
    if (q.c && q.y < 505 && q.x > 470 && q.x < 610 && !q.body) {
      const n = [cell(q.k - 1, q.i), cell(q.k + 1, q.i), cell(q.k, q.i + 1)].filter((o) => o?.c).length
      if (n < 2) q.c = null
    }
// Fill cells under the pings and tabs. The scan is patchy (a fifth of its cells missing), so a
// hidden scan cell copies the cell two rows away in its column, holes and all; a rendered one
// takes its sampled neighbours' mean.
for (const row of rows)
  for (const q of row) {
    if (!q.fill || q.x > 525) continue
    const o = [cell(q.k, q.i + 2), cell(q.k, q.i - 2), cell(q.k, q.i + 3), cell(q.k, q.i - 3)].find((v) => v && !v.fill)
    q.c = o?.c ? [...o.c] : null
    q.fill = false
  }
for (let pass = 0; pass < 8; pass++)
  for (const row of rows)
    for (const q of row) {
      if (!q.fill) continue
      const got = []
      for (let a = -2; a <= 2; a++)
        for (let b = -2; b <= 2; b++) {
          const o = cell(q.k + b, q.i + a)
          if (o?.c && !o.fill && o.x > 525 === q.x > 525) got.push(o.c)
        }
      if (got.length >= 3) {
        q.c = [0, 1, 2].map((ch) => got.reduce((s, v) => s + v[ch], 0) / got.length)
        q.fill = false
      }
    }

// The cell's shape: each pixel against its own cell's core (by its max channel), by column
// offset (0–6) and by distance from the row's centre in half pixels (−10 … 10).
const shape = async (px, pick) => {
  const S = Array.from({ length: 21 }, () => Array(7).fill(0))
  const N = Array.from({ length: 21 }, () => Array(7).fill(0))
  for (let y = 330; y < 850; y++)
    for (let x = 155; x < 925; x++) {
      const k = Math.floor(x / 7)
      const i = Math.round((y + 0.5 - Y0) / DY)
      const q = cell(k, i)
      if (!q?.c || !pick(q)) continue
      const b = Math.round((y + 0.5 - (Y0 + DY * i)) * 2) + 10
      if (b < 0 || b > 20) continue
      const m = Math.max(...q.c)
      const v = Math.max(...px(x, y))
      S[b][x - 7 * k] += v / m
      N[b][x - 7 * k]++
    }
  return S.map((r, b) => r.map((s, d) => +(s / Math.max(1, N[b][d])).toFixed(3)))
}
// Interior cells only: all four neighbours lit, and bright enough to measure.
const interior = (q, min) => Math.max(...q.c) > min && [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => cell(q.k + a, q.i + b)?.c)
const rendered = await shape(rest, (q) => q.x > 560 && interior(q, 150))
const scan = await shape(frames[1], (q) => q.x < 520 && interior(q, 28) && Math.max(...q.c) < 70)

const hex = (c) => (c ? c.map((v) => Math.round(Math.min(255, v)).toString(16).padStart(2, "0")).join("") : "000000")
const out = path.join(root, "components", "tracked-butterfly", "wing-cells.ts")
writeFileSync(
  out,
  `// The butterfly's cells at rest, sampled from the clip on its own grid (columns at x = 7k + 3.5,
// rows at y = ${Y0} + ${DY}i, in the clip's 1080 px). Generated by tools/tracked-butterfly/cells.mjs;
// don't edit by hand.
//
// colour: one string per row (i = ${I0} … ${I1}), 6 hex digits per column (k = ${K0} … ${K1}): the
//   cell's core colour; 000000 where there's no cell. The rendered half and the body from the
//   clip's frame 2; the scan half from the median of frames 1–8 (without its sparkles).
// shape: the average cell, each pixel against its core, by distance from the row's centre in
//   half pixels (−5 … +5 px, 21 rows) and by column offset (x − 7k, 0 … 6).
export const firstRow = ${I0}
export const firstCol = ${K0}
export const rowY0 = ${Y0}
export const rowDy = ${DY}
export const colour = ${JSON.stringify(rows.map((r) => r.map((q) => hex(q.c)).join("")), null, 2)}
export const shape = {
  rendered: ${JSON.stringify(rendered)},
  scan: ${JSON.stringify(scan)},
}
`
)
const lit = rows.flat().filter((q) => q.c)
console.log(`cells.mjs → ${path.relative(root, out)}: ${lit.filter((q) => q.x > 525).length} rendered/body cells, ${lit.filter((q) => q.x <= 525).length} scan cells`)
console.log("rendered shape (centre row and ±4 px):", rendered[10].join(" "), "|", rendered[2].join(" "), "|", rendered[18].join(" "))
console.log("scan shape (centre row):", scan[10].join(" "))
