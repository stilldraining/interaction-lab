// Colour sampler: reads the average colour of small patches in one video frame.
//
//   node scripts/sample-colours.mjs <video> <time> <name>:<x>:<y> [<name>:<x>:<y> ...] [--size 7]
//
// Each point is averaged over a size×size patch (7×7 by default) to beat compression noise,
// and printed as hex. Coordinates are video pixels. Sample flat areas: an edge or a glyph
// in the patch mixes colours. Colours are decoded as a browser shows them (video-colour.mjs).

import { execFileSync } from "node:child_process"
import ffmpeg from "ffmpeg-static"

import { browserRgb } from "./video-colour.mjs"

const args = process.argv.slice(2)
const sizeAt = args.indexOf("--size")
const size = sizeAt >= 0 ? Number(args[sizeAt + 1]) : 7
const rest = sizeAt >= 0 ? args.filter((_, i) => i !== sizeAt && i !== sizeAt + 1) : args
const [video, time, ...points] = rest
if (!video || !time || !points.length) {
  console.error("Usage: node scripts/sample-colours.mjs <video> <time> <name>:<x>:<y> ... [--size 7]")
  process.exit(1)
}

let width
try {
  execFileSync(ffmpeg, ["-hide_banner", "-i", video], { stdio: "pipe" })
} catch (e) {
  width = Number(String(e.stderr).match(/Video:.*?(\d{2,5})x\d{2,5}/)?.[1])
}

const buf = execFileSync(ffmpeg, ["-v", "error", "-ss", time, "-i", video, "-frames:v", "1", "-vf", browserRgb(video), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 28 })
const half = Math.floor(size / 2)
const hex = (v) => Math.round(v).toString(16).padStart(2, "0")

for (const point of points) {
  const [name, x, y] = point.split(":")
  let r = 0, g = 0, b = 0, n = 0
  for (let dy = -half; dy <= half; dy++) {
    for (let dx = -half; dx <= half; dx++) {
      const i = ((Number(y) + dy) * width + (Number(x) + dx)) * 3
      r += buf[i]; g += buf[i + 1]; b += buf[i + 2]; n++
    }
  }
  console.log(`${time}\t${name}\t#${hex(r / n)}${hex(g / n)}${hex(b / n)}`)
}
