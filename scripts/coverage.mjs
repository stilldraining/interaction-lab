// Coverage timer: how much of each frame is "lit", frame by frame, and when events happen.
//
//   node scripts/coverage.mjs <video> [--fps 60] [--crop w:h:x:y] [--min 170] [--event 1.0] [--width 270]
//
// Resamples the clip to a steady rate (X clips are often variable frame rate), shrinks each
// frame to --width px wide, and counts the pixels whose R, G and B are all above --min (so
// "white-ish"; raise or lower --min for other colours). Prints one line per frame: time and
// percentage lit. Then lists every event: a run of frames above --event percent, with its
// start, end, peak and peak time.
//
// Use it to time recurring events (flashes, sweeps, bursts) by measuring, never from a
// low-frame-rate contact sheet: that gave the green dot terrain four flashes at the wrong
// times, where this found three identical ones at 0.72, 2.33 and 3.80 s.

import { execFileSync } from "node:child_process"
import ffmpeg from "ffmpeg-static"

import { browserRgb } from "./video-colour.mjs"

const args = process.argv.slice(2)
const option = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const video = args.find((arg, i) => !arg.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!video) {
  console.error("Usage: node scripts/coverage.mjs <video> [--fps 60] [--crop w:h:x:y] [--min 170] [--event 1.0] [--width 270]")
  process.exit(1)
}
const fps = Number(option("--fps", 60))
const crop = option("--crop")
const min = Number(option("--min", 170))
const eventAt = Number(option("--event", 1.0))
const width = Number(option("--width", 270))

// Probe the (cropped) aspect ratio to get the shrunk height.
let w = 0, h = 0
if (crop) {
  ;[w, h] = crop.split(":").map(Number)
} else {
  try {
    execFileSync(ffmpeg, ["-hide_banner", "-i", video], { stdio: "pipe" })
  } catch (e) {
    const m = String(e.stderr).match(/Video:.*?(\d{2,5})x(\d{2,5})/)
    ;[w, h] = [Number(m[1]), Number(m[2])]
  }
}
const height = Math.max(2, Math.round((width * h) / w / 2) * 2)

const filters = [`fps=${fps}`, ...(crop ? [`crop=${crop}`] : []), `scale=${width}:${height}`, browserRgb(video)]
const buf = execFileSync(ffmpeg, ["-v", "error", "-i", video, "-vf", filters.join(","), "-f", "rawvideo", "-"], { maxBuffer: 1 << 30 })
const size = width * height
const frames = buf.length / (size * 3)

const series = []
for (let f = 0; f < frames; f++) {
  let lit = 0
  for (let i = 0; i < size; i++) {
    const o = (f * size + i) * 3
    if (buf[o] > min && buf[o + 1] > min && buf[o + 2] > min) lit++
  }
  const t = f / fps
  const pct = (100 * lit) / size
  series.push([t, pct])
  console.log(`${t.toFixed(3)}\t${pct.toFixed(2)}`)
}

console.log(`\nEvents above ${eventAt}%:`)
let event = null
for (const [t, pct] of series) {
  if (pct > eventAt) {
    if (!event) event = { start: t, end: t, peak: pct, peakAt: t }
    event.end = t
    if (pct > event.peak) Object.assign(event, { peak: pct, peakAt: t })
  } else if (event && t - event.end > 1.5 / fps) {
    console.log(`  ${event.start.toFixed(3)} → ${event.end.toFixed(3)} s, peak ${event.peak.toFixed(2)}% at ${event.peakAt.toFixed(3)} s`)
    event = null
  }
}
if (event) console.log(`  ${event.start.toFixed(3)} → ${event.end.toFixed(3)} s, peak ${event.peak.toFixed(2)}% at ${event.peakAt.toFixed(3)} s`)
