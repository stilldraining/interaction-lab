// Pair frames: puts reference frames (top row) over piece frames (middle row) and
// their difference (bottom row), N frames across, for side-by-side review. Local
// only: reference media is never published.
//
//   npm run frames:pair -- <ref dir> <piece dir> <out.png> [--start 1] [--count 6]
//        [--crop w:h:x:y] [--width 350] [--no-diff]
//
// Frame --start on both sides is the same moment (the same numbers are read from both
// folders, whatever their padding: f001.png or f0001.png). Each tile is labelled with its
// frame number underneath. Since 2026-12-03 this is a thin wrapper over the sheets tool
// (scripts/frame-sheets.mjs), whose --piece mode makes the same kind of sheet for every
// saved view of a reference, paged and labelled with times: prefer that for checking.

import path from "node:path"

import { frameIndex, frameLabel } from "./frame-files.mjs"
import { pairRows, parseArea } from "./frame-sheets.mjs"

const { default: sharp } = await import("sharp")

const args = process.argv.slice(2)
const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const [ref, mine, out] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!ref || !mine || !out) {
  console.error("Usage: npm run frames:pair -- <ref dir> <piece dir> <out.png> [--start 1] [--count 6] [--crop w:h:x:y] [--width 350] [--no-diff]")
  process.exit(1)
}
const start = Number(opt("--start", 1))
const count = Number(opt("--count", 6))
const width = Number(opt("--width", 350))
const diff = !args.includes("--no-diff")
const refs = frameIndex(ref)
const pieces = frameIndex(mine)
const numbers = Array.from({ length: count }, (_, k) => start + k)
const missing = numbers.filter((n) => !refs.has(n) || !pieces.has(n))
if (missing.length) {
  console.error(`Missing frame ${missing.map((n) => frameLabel(n, 3)).join(", ")} in ${!refs.has(missing[0]) ? ref : mine}`)
  process.exit(1)
}
const first = await sharp(refs.get(start)).metadata()
const area = opt("--crop") ? parseArea(opt("--crop")) : [first.width, first.height, 0, 0]
const tileH = 2 * Math.round((width * area[1]) / area[0] / 2)
await pairRows({
  refFiles: numbers.map((n) => refs.get(n)),
  pieceFiles: numbers.map((n) => pieces.get(n)),
  labels: numbers.map((n) => [path.basename(refs.get(n), ".png"), path.basename(pieces.get(n), ".png")]),
  area,
  tileW: width,
  tileH,
  cols: count,
  diff,
  // Piece frames of another size are scaled to the clip's frame size before cropping, as
  // the old ffmpeg version did (it scaled each side to --width).
  frameSize: [first.width, first.height],
  out: path.resolve(out),
  maxH: Infinity,
})
console.log(`frames:pair → ${out}`)
