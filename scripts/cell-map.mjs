// Cell map: samples a dot grid's still layout from a clip's quiet frames, the median of
// each cell over many frames so twinkles and flashes drop out. Each cell gets a size
// (large or small, from its lit area) and a tone (from its centre's luma, or yellow from
// its red-minus-blue). The green dot terrain's map (clip-map.ts) was made this way.
//
//   npm run measure:cellmap -- <frames dir> --frames 2-40,100-136,286-360 [--step 2]
//        [--out map.json] [--grid 80x100] [--pitch 13.5] [--first 6.25,6.25]
//        [--tones D:95,M:150,L:215,W] [--empty 40] [--large 50] [--yellow 80]
//
// --frames: the quiet frames to use, by the number in their file names (f0373.png is 373;
// ranges allowed); --step takes every nth.
// --tones: luma cut-offs, low to high: "D:95" means luma below 95 is D; the last letter
// takes the rest. Upper case is a large dot, lower case a small one; "." is empty
// (centre luma below --empty). --large: lit pixels (of 13 × 13) above which a dot is large.
// Prints the counts of each code and writes {rows, counts} to --out (one string per row).

import fs from "node:fs"

import sharp from "sharp"

import { frameIndex } from "./frame-files.mjs"

const args = process.argv.slice(2)
const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const [dir] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!dir || !opt("--frames")) {
  console.error("Usage: npm run measure:cellmap -- <frames dir> --frames a-b,c-d [--step n] [--out map.json] [--grid CxR] [--pitch px] [--first x,y] [--tones D:95,M:150,L:215,W]")
  process.exit(1)
}
const [cols, rows] = opt("--grid", "80x100").split("x").map(Number)
const pitch = Number(opt("--pitch", 13.5))
const [fx, fy] = opt("--first", "6.25,6.25").split(",").map(Number)
const step = Number(opt("--step", 2))
const tones = opt("--tones", "D:95,M:150,L:215,W").split(",").map((t) => {
  const [k, v] = t.split(":")
  return [k, v === undefined ? Infinity : Number(v)]
})
const emptyBelow = Number(opt("--empty", 40))
const largeAbove = Number(opt("--large", 50))
const yellowAbove = Number(opt("--yellow", 80))
const frames = []
for (const part of opt("--frames").split(",")) {
  const [a, b = a] = part.split("-").map(Number)
  for (let f = a; f <= b; f += step) frames.push(f)
}
const N = cols * rows
const lum = (p) => 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2]
const med = (a) => [...a].sort((x, y) => x - y)[a.length >> 1]
// Looked up by the number in the name (f0601.png is frame 601), whatever the padding.
const index = frameIndex(dir)
const samples = Array.from({ length: N }, () => ({ l: [], rb: [], a: [] }))
let ground = null
for (const f of frames) {
  const file = index.get(f)
  if (!file) continue
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const px = (x, y) => {
    const i = (y * info.width + x) * 3
    return [data[i], data[i + 1], data[i + 2]]
  }
  // The ground's luma: the median of the gaps between dots (cell corners).
  if (ground === null) {
    const gaps = []
    for (let r = 0; r < rows - 1; r += 3) for (let c = 0; c < cols - 1; c += 3) gaps.push(lum(px(Math.round(fx + (c + 0.5) * pitch), Math.round(fy + (r + 0.5) * pitch))))
    ground = med(gaps)
  }
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = Math.round(fx + c * pitch)
      const y = Math.round(fy + r * pitch)
      const s = [0, 0, 0]
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const p = px(x + dx, y + dy)
          for (let k = 0; k < 3; k++) s[k] += p[k] / 9
        }
      const l = lum(s)
      let a = 0
      for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) if (lum(px(x + dx, y + dy)) - ground > (l - ground) * 0.5) a++
      const cell = samples[r * cols + c]
      cell.l.push(l)
      cell.rb.push(s[0] - s[2])
      cell.a.push(a)
    }
}
const codes = samples.map(({ l, rb, a }) => {
  const L = med(l)
  if (L < emptyBelow) return "."
  const tone = med(rb) > yellowAbove ? "Y" : tones.find(([, v]) => L < v)[0]
  return med(a) > largeAbove ? tone : tone.toLowerCase()
})
const counts = {}
for (const k of codes) counts[k] = (counts[k] || 0) + 1
console.log(`cellmap from ${frames.length} frames:`, Object.entries(counts).sort().map(([k, v]) => `${k} ${v}`).join(", "))
const lines = Array.from({ length: rows }, (_, r) => codes.slice(r * cols, (r + 1) * cols).join(""))
if (opt("--out")) fs.writeFileSync(opt("--out"), JSON.stringify({ rows: lines, counts }, null, 1))
