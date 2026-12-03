// Stack edges: fits the top edge of each card in the task-toast stack, frame by
// frame, so the pile's spread and each sheet's tilt can be compared with the clip.
// Written by the round 3 blind look (2026-12-03) and kept here for reuse.
//
//   npm run measure:stack -- <frames dir> <first frame> <last frame> [step] [--fps n]
//
// Times are frame n at (n − 1) / rate s, the rate read from the folder's frames.json
// (npm run frames:ref); --fps overrides it; 54 only for a folder without one.
//
// Frames are PNGs named f001.png… at the clip's 1200 × 920 (npm run frames:ref, or
// npm run frames:piece with --viewport 720x552 --scale 1.6667). For each frame it
// reads a grey profile down 25 columns (x 360–840, y 120–275), finds the light
// edge lines, and fits a line to each layer. It prints:
//   F       the front card's top edge at x = 600, and its angle
//   S1, S2  the first and second sheets' top edge at x = 340 and x = 860, the
//           angle (positive = right side lower) and how many columns fitted
//   S3top   the top of the whole pile (where it first rises above the background)
// The thresholds suit the toast stack's greys (background 15, edges 20–33); another
// piece needs its own.

import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { frameIndex, readRecord } from "./frame-files.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const sharp = createRequire(path.join(root, "package.json"))("sharp")

const args = process.argv.slice(2)
const fpsAt = args.indexOf("--fps")
const [dir, f0, f1, step = "1"] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!dir || !f0 || !f1) {
  console.error("Usage: npm run measure:stack -- <frames dir> <first frame> <last frame> [step] [--fps n]")
  process.exit(1)
}
// The rate (and a window's start) from the frame tool's record; --fps wins; 54, the old
// default, only for folders without a record (and it says so).
const record = readRecord(dir)
const fps = fpsAt >= 0 ? Number(args[fpsAt + 1]) : record?.rate ?? 54
const start = record?.numbering === "window" ? record.windowStart ?? 0 : 0
if (fpsAt < 0 && !record?.rate) console.warn(`Note: ${dir} has no frames.json, so times assume 54 fps (the old default). Give --fps for the frames' real rate.`)

const columns = []
for (let x = 360; x <= 840; x += 20) columns.push(x)

// A least-squares line, refitted once without points more than 3 px off it.
function fit(points, retry = true) {
  const n = points.length
  if (n < 4) return null
  let sx = 0, sy = 0, sxx = 0, sxy = 0
  for (const [x, y] of points) { sx += x; sy += y; sxx += x * x; sxy += x * y }
  const b = (n * sxy - sx * sy) / (n * sxx - sx * sx)
  const a = (sy - b * sx) / n
  if (retry) {
    const keep = points.filter(([x, y]) => Math.abs(a + b * x - y) <= 3)
    if (keep.length < n && keep.length >= 4) return fit(keep, false)
  }
  return { a, b, n }
}
const deg = (f) => ((Math.atan(f.b) * 180) / Math.PI).toFixed(2)
const show = (f) => (f ? `${(f.a + f.b * 340).toFixed(1)}>${(f.a + f.b * 860).toFixed(1)} ${deg(f)}° n${f.n}` : "  --  ")

// Frames by the number in their name, so f001.png and f0001.png both work.
const index = frameIndex(dir)
for (let frame = Number(f0); frame <= Number(f1); frame += Number(step)) {
  const file = index.get(frame)
  if (!file) {
    console.error(`No frame ${frame} in ${dir}`)
    continue
  }
  const { data, info } = await sharp(file).removeAlpha().greyscale().raw().toBuffer({ resolveWithObject: true })
  const W = info.width
  const layers = { front: [], s1: [], s2: [], top: [] }
  for (const x of columns) {
    const y0 = 120
    const y1 = 275
    const profile = []
    for (let y = y0; y <= y1; y++) {
      let s = 0
      for (let dx = -3; dx <= 3; dx++) s += data[y * W + x + dx]
      profile.push(s / 7)
    }
    const smooth = profile.map((v, i) => (profile[Math.max(0, i - 1)] + v + profile[Math.min(profile.length - 1, i + 1)]) / 3)
    let top = null
    for (let i = 0; i < smooth.length; i++) if (smooth[i] >= 16.5) { top = i + y0; break }
    // Edge lines: local maxima standing 1.2 levels above both sides.
    const peaks = []
    for (let i = 2; i < smooth.length - 2; i++) {
      if (smooth[i] >= smooth[i - 1] && smooth[i] > smooth[i + 1]) {
        const before = Math.min(...smooth.slice(Math.max(0, i - 6), i))
        const after = Math.min(...smooth.slice(i + 1, i + 7))
        if (smooth[i] - before >= 1.2 && smooth[i] - after >= 1.2) peaks.push([i + y0, smooth[i]])
      }
    }
    const frontPeaks = peaks.filter((p) => p[1] >= 26.5 && p[0] >= 235)
    const front = frontPeaks.length ? frontPeaks[0][0] : null
    if (front) layers.front.push([x, front])
    const above = peaks.filter((p) => (front ? p[0] < front - 4 : true))
    const s1Peaks = above.filter((p) => p[1] >= 23)
    const s1 = s1Peaks.length ? s1Peaks[s1Peaks.length - 1][0] : null
    if (s1) layers.s1.push([x, s1])
    const s2Peaks = above.filter((p) => p[1] >= 20.5 && p[1] < 23.5 && (s1 ? p[0] < s1 - 5 : true))
    const s2 = s2Peaks.length ? s2Peaks[s2Peaks.length - 1][0] : null
    if (s2) layers.s2.push([x, s2])
    if (top) layers.top.push([x, top])
  }
  const f = fit(layers.front)
  console.log(
    frame,
    (start + (frame - 1) / fps).toFixed(3),
    "| F",
    f ? `${(f.a + f.b * 600).toFixed(1)} ${deg(f)}°` : "--",
    "| S1",
    show(fit(layers.s1)),
    "| S2",
    show(fit(layers.s2)),
    "| S3top",
    show(fit(layers.top))
  )
}
