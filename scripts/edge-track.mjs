// Edge tracker: follows an element's left and right edges along one pixel row, frame by frame.
//
//   node scripts/edge-track.mjs <video> --row <y> [--x0 <x>] [--width <w>] [--from <s>] [--to <s>] [--fps 60]
//   node scripts/edge-track.mjs <video> --col <x> [--y0 <y>] [--height <h>] ...   (top and bottom edges instead)
//
// For each frame it reads one line of grey pixels and reports the strongest rising edge
// (dark → light, reading left to right or top to bottom) and the strongest falling edge,
// the distance between them, and the line's mean brightness (useful for timing a theme
// change). Use it where analyse.mjs can't isolate an element by colour, for example a knob
// that's lighter than its track in one theme and darker in the other. Pick a line clear of
// icons and text. Times are absolute (the --from offset is added back).

import { execFileSync } from "node:child_process"
import ffmpeg from "ffmpeg-static"

const args = process.argv.slice(2)
const option = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const video = args.find((arg, i) => !arg.startsWith("--") && !args[i - 1]?.startsWith("--"))
const vertical = args.includes("--col")
if (!video || !(args.includes("--row") || vertical)) {
  console.error("Usage: node scripts/edge-track.mjs <video> (--row <y> | --col <x>) [--from <s>] [--to <s>] [--fps 60]")
  process.exit(1)
}

function videoSize() {
  try {
    execFileSync(ffmpeg, ["-hide_banner", "-i", video], { stdio: "pipe" })
  } catch (e) {
    const m = String(e.stderr).match(/Video:.*?(\d{2,5})x(\d{2,5})/)
    if (m) return [Number(m[1]), Number(m[2])]
  }
  throw new Error("Couldn't read the video's size")
}

const [videoW, videoH] = videoSize()
const line = Number(option(vertical ? "--col" : "--row"))
const start = Number(option(vertical ? "--y0" : "--x0", 0))
const length = Number(option(vertical ? "--height" : "--width", 0)) || (vertical ? videoH : videoW) - start
const from = option("--from", "0")
const to = option("--to")
const fps = Number(option("--fps", 60))

const crop = vertical ? `crop=1:${length}:${line}:${start}` : `crop=${length}:1:${start}:${line}`
const input = ["-v", "error", "-ss", from, ...(to ? ["-to", to] : []), "-i", video]
const buf = execFileSync(ffmpeg, [...input, "-vf", `fps=${fps},${crop},format=gray`, "-f", "rawvideo", "-"], { maxBuffer: 1 << 28 })
const frames = buf.length / length

console.log(["time", vertical ? "top" : "left", "strength", vertical ? "bottom" : "right", "strength", "size", "mean"].join("\t"))
for (let f = 0; f < frames; f++) {
  const px = buf.subarray(f * length, f * length + length)
  let rise = [0, 0]
  let fall = [0, 0]
  for (let i = 6; i < length - 6; i++) {
    // Compare three pixels either side, skipping the two nearest, so soft edges still register.
    const g = px[i + 5] + px[i + 4] + px[i + 3] - (px[i - 3] + px[i - 4] + px[i - 5])
    if (g > rise[1]) rise = [i, g]
    if (g < fall[1]) fall = [i, g]
  }
  const mean = Math.round(px.reduce((a, b) => a + b, 0) / length)
  const t = (Number(from) + f / fps).toFixed(3)
  console.log([t, rise[0] + start, rise[1], fall[0] + start, fall[1], fall[0] - rise[0], mean].join("\t"))
}
