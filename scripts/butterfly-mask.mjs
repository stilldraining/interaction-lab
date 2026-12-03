// Butterfly mask: reads the tracked pixel butterfly's resting frame (a PNG at the
// clip's 1080 px, from npm run frames:ref) and writes which cells of the wing are lit,
// on the clip's own cell grid, as components/tracked-butterfly/wing-mask.ts.
//
//   npm run frames:ref -- reference/x-navedux-2119808000768741439/source/media-1.mp4 <dir> --from 0 --to 0.05 --fps 60
//   npm run butterfly:mask -- <dir>/f001.png [--y0 406.4] [--dy 9.45]
//
// Columns sit at x = 7k + 3.5. Rows: the first mask (round 2's draft) used
// y = 405 + 9.5j; fitting the cores' rows over the whole wing height on two frames
// gives a 9.45 px pitch with rows at y = 330.8 + 9.45j (j = 0 lands at 406.4), so
// those are the defaults now. Regenerate whenever the grid changes, and keep
// butterfly-config.ts's `grid` the same.

import { createRequire } from "node:module"
import { writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const sharp = createRequire(path.join(root, "package.json"))("sharp")

const args = process.argv.slice(2)
const opt = (flag, fallback) => (args.includes(flag) ? Number(args[args.indexOf(flag) + 1]) : fallback)
const frame = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!frame) {
  console.error("Usage: npm run butterfly:mask -- <resting frame png> [--y0 406.4] [--dy 9.45]")
  process.exit(1)
}
const y0 = opt("--y0", 406.4)
const dy = opt("--dy", 9.45)
const firstRow = -8
const rows = 54

const { data, info } = await sharp(frame).raw().toBuffer({ resolveWithObject: true })
const px = (x, y) => {
  const i = (Math.round(y) * info.width + Math.round(x)) * info.channels
  return [data[i], data[i + 1], data[i + 2]]
}

// Each rendered cell's core colour, sampled from the same frame: the brighter half
// of its 2 × 7 core, leaving out grey pixels (the HUD's lines and labels). Cells
// the HUD hides, and the ping that's running on (812, 683) in this frame, take
// their neighbours' colour.
const ping = { x: 812, y: 683, r: 30 }
const right = []
const colour = []
const scan = []
for (let j = firstRow; j < firstRow + rows; j++) {
  const cy = y0 + dy * j
  let r = ""
  let l = ""
  const cols = []
  // The rendered half: columns k = 76 (the body) to 131. 3 full, 2 mid, 1 faint
  // (the feathered rim, and the dark navy cells near the body).
  for (let k = 76; k <= 131; k++) {
    const cx = 7 * k + 3.5
    const mx = [0, 0, 0]
    const core = []
    for (let d = -3; d <= 3; d++)
      for (const dx of [-0.5, 0.5]) {
        const c = px(cx + dx, cy + d)
        core.push(c)
        for (let q = 0; q < 3; q++) mx[q] = Math.max(mx[q], c[q])
      }
    const m = Math.max(...mx)
    let lv = mx[2] - mx[1] > 30 && m > 70 ? (m > 200 ? 3 : m > 130 ? 2 : 1) : 0
    if (!lv) {
      let sum = 0
      let n = 0
      for (let d = -3; d <= 3; d++)
        for (let dx = -3; dx <= 3; dx++) {
          const c = px(cx + dx, cy + d)
          sum += c[2] - c[1] * 0.5
          n++
        }
      if (sum / n > 22) lv = 1
    }
    // The antennae cross the grid above the body: lone cells there aren't wing.
    if (lv && cy < 500 && k <= 88) {
      const near = (kk) => {
        const c = px(7 * kk + 3.5, cy)
        return c[2] - c[1] > 30 && c[2] > 70
      }
      if (!near(k - 1) && !near(k + 1)) lv = 0
    }
    let hex = ""
    if (lv && Math.hypot(cx - ping.x, cy - ping.y) > ping.r) {
      const ok = core.filter((c) => !(Math.max(...c) - Math.min(...c) < 40 && Math.max(...c) > 80))
      if (ok.length >= 6) {
        ok.sort((a, b) => b[0] + b[1] + b[2] - (a[0] + a[1] + a[2]))
        const top = ok.slice(0, Math.ceil(ok.length / 2))
        hex = [0, 1, 2].map((q) => Math.round(top.reduce((s, c) => s + c[q], 0) / top.length).toString(16).padStart(2, "0")).join("")
      }
    }
    r += String(lv)
    cols.push(lv ? hex || "?" : "")
  }
  // The scan half, mirrored about the body (column k on the right is 153 − k on the
  // left): 0 none, else 1–9 for the cell's green (the sparkles lit in this frame
  // count as an ordinary cell).
  for (let k = 78; k <= 131; k++) {
    const cx = 7 * (153 - k) + 3.5
    let best = [0, 0, 0]
    for (let d = -4; d <= 4; d++)
      for (let dx = -2; dx <= 2; dx++) {
        const c = px(cx + dx, cy + d)
        if (c[1] > best[1]) best = c
      }
    const on = best[1] - best[0] > 20 && best[1] > 40
    l += on ? String(best[1] > 110 ? 5 : Math.max(1, Math.min(9, Math.round((best[1] - 30) / 10)))) : "0"
  }
  right.push(r)
  colour.push(cols)
  scan.push(l)
}
// Fill the cells left blank with the mean of their sampled neighbours.
for (let pass = 0; pass < 6; pass++)
  for (let j = 0; j < rows; j++)
    for (let c = 0; c < colour[j].length; c++) {
      if (colour[j][c] !== "?") continue
      const got = []
      for (let a = -2; a <= 2; a++)
        for (let b = -2; b <= 2; b++) {
          const v = colour[j + a]?.[c + b]
          if (v && v !== "?") got.push([0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)))
        }
      if (got.length >= 3)
        colour[j][c] = [0, 1, 2].map((q) => Math.round(got.reduce((s, v) => s + v[q], 0) / got.length).toString(16).padStart(2, "0")).join("")
    }

const out = path.join(root, "components", "tracked-butterfly", "wing-mask.ts")
writeFileSync(
  out,
  `// The butterfly's cells at rest, measured from the clip's first frame on its own
// grid (columns at x = 7k + 3.5, rows at y = ${y0} + ${dy}j, in the clip's 1080 px).
// Generated by scripts/butterfly-mask.mjs (npm run butterfly:mask); don't edit by hand.
//
// right: the rendered half, columns k = 76 (the body) … 131, one digit per cell:
//   0 empty, 1 faint (the feathered rim and the dark navy cells by the body), 2 mid, 3 full.
// colour: each rendered cell's core colour, as 6 hex digits per cell ("" where empty).
// scan: the scan half, mirrored (the same columns counted out from the body),
//   0 where the clip's scan has no cell, else its green, 1 (dim) to 9.
export const firstRow = ${firstRow}
export const firstCol = 76
export const right = ${JSON.stringify(right, null, 2)}
export const colour = ${JSON.stringify(colour.map((row) => row.map((v) => v || "000000").join("")), null, 2)}
export const scan = ${JSON.stringify(scan, null, 2)}
`
)
console.log(`butterfly:mask → ${path.relative(root, out)} (${rows} rows, grid y = ${y0} + ${dy}j)`)
