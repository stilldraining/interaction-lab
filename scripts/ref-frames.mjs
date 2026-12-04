// Reference frames: every frame of a reference video, full size, as PNG, resampled to a
// steady clock at the clip's REAL frame rate (worked out from the video's own frame
// timings), with a record of how they were made.
//
//   npm run frames:ref -- <reference folder> [--media N|N,M|all] [--from s] [--to s] [--fps n] [--replace]
//   npm run frames:ref -- reference/<folder>/source/media-N.mp4 [--from s] [--to s] [--fps n]
//
// Writes reference/<folder>/frames/media-N/f0001.png … plus frames.json. The whole clip
// by default; --from/--to keep the whole-clip numbering, so frame n is always the moment
// (n − 1) / rate s, in every folder and every later step. Names are padded to at least
// 4 digits (more for very long clips) so they sort in order as text too. The folder is
// emptied of old frames first: it's made only by this tool, and can be remade exactly.
// One exception: a --from/--to run refuses a folder that holds the whole clip (it would
// replace every frame with the range) and changes nothing. Use the window form for a
// range in its own folder, or add --replace to swap the whole clip for the range.
// A folder whose post has several videos needs --media (only the chosen pieces' videos).
//
// Rotated videos (phone and camera files with a rotation in their display matrix) are
// written upright, as players show them; frames.json's width and height are the frames'
// own (read from the first PNG written).
//
// Colours are decoded as a browser shows them (BT.709, limited range, unless the video is
// tagged otherwise; video-colour.mjs), recorded in frames.json as `colour`. Frames made
// before 2026-12-04 have no `colour` and are slightly off (BT.601): remake them.
//
// The rate: the most common gap between the video's frame timestamps, snapped to a
// standard rate (24, 25, 30, 50, 60 …). X's clips are often variable frame rate: the
// toast stack is 60 fps with frames dropped and jittered, averaging 54. Resampling at
// 60 keeps all but the dropped frames (where the frame before is repeated, and listed
// in frames.json as a repeat); resampling at the 54 average lost 11% of real frames.
// The exact rate is the mean of every gap within 1.5 ms of the most common one, so
// containers that store whole-millisecond times (MKV, WebM: 16 and 17 ms gaps at 60 fps)
// still come out at 60. --fps forces a rate. The record also notes whether the picture itself only changes
// every 2nd or 3rd frame (an app animating slower than the recorder), and whether the
// clip has a sound track and how loud it is (frames don't capture sound).
//
// The older window form still works as before, for briefs that cite it:
//   npm run frames:ref -- <video> <out dir> --from <s> --to <s> [--fps n] [--crop w:h:x:y]
// writes f001.png … into <out dir>, frame 1 being the first frame at or after --from
// (window numbering, recorded in frames.json). The only change: without --fps it uses
// the detected rate instead of the old fixed 54. An <out dir> without --from writes the
// whole clip there with whole-clip numbering.
//
// Never scaled: the frames are the master copy. Make scaled or cropped views from them
// with npm run frames:sheets.

import { execFileSync, spawnSync } from "node:child_process"
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs"
import path from "node:path"

import ffmpeg from "ffmpeg-static"

import { listFrames, readRecord } from "./frame-files.mjs"
import { browserRgb, describeColour } from "./video-colour.mjs"

const args = process.argv.slice(2)
const VALUE_FLAGS = new Set(["--from", "--to", "--fps", "--crop", "--media"])
const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const positional = args.filter((a, i) => !a.startsWith("--") && !VALUE_FLAGS.has(args[i - 1]))
const usage = `Usage: npm run frames:ref -- <reference folder | video> [--media N|all] [--from s] [--to s] [--fps n] [--replace]
       npm run frames:ref -- <video> <out dir> --from <s> --to <s> [--fps n] [--crop w:h:x:y]   (window form)`
if (!positional[0]) {
  console.error(usage)
  process.exit(1)
}

const STANDARD_RATES = [8, 10, 12, 15, 20, 23.976, 24, 25, 29.97, 30, 48, 50, 59.94, 60, 72, 90, 100, 119.88, 120, 144, 240]
const VIDEO = /\.(mp4|mov|m4v|webm|mkv|gif|avi)$/i

// ---------- What to extract ----------

const [input, outArg] = positional
const jobs = [] // { video, out, layout: "standard" | "dir" | "window", root?, media? }

if (existsSync(input) && statSync(input).isFile()) {
  const video = path.resolve(input)
  if (outArg) {
    jobs.push({ video, out: path.resolve(outArg), layout: args.includes("--from") ? "window" : "dir" })
  } else {
    const m = video.match(/^(.*)[\\/]source[\\/]media-(\d+)\.[a-z0-9]+$/i)
    if (!m) {
      console.error(`${input} isn't in a reference folder's source/ (reference/<folder>/source/media-N.mp4): give an <out dir> too.`)
      process.exit(1)
    }
    jobs.push({ video, out: path.join(m[1], "frames", `media-${m[2]}`), layout: "standard", root: m[1], media: Number(m[2]) })
  }
} else {
  const root = [input, path.join("reference", input)].map((p) => path.resolve(p)).find((p) => existsSync(path.join(p, "source")))
  if (!root) {
    console.error(`"${input}" isn't a video or a reference folder (one with source/ inside).\n${usage}`)
    process.exit(1)
  }
  const videos = readdirSync(path.join(root, "source"))
    .map((f) => ({ f, m: f.match(/^media-(\d+)\.([a-z0-9]+)$/i) }))
    .filter(({ f, m }) => m && VIDEO.test(f))
    .map(({ f, m }) => ({ video: path.join(root, "source", f), media: Number(m[1]) }))
    .sort((a, b) => a.media - b.media)
  if (videos.length === 0) {
    console.error(`reference/${path.basename(root)} has no videos in source/ (images need no frames: they're the material).`)
    process.exit(1)
  }
  const pick = opt("--media")
  let chosen
  if (pick === "all") chosen = videos
  else if (pick) chosen = pick.split(",").map(Number).map((n) => videos.find((v) => v.media === n) ?? fail(`No video media-${n} in ${root}/source.`))
  else if (videos.length === 1) chosen = videos
  else fail(`reference/${path.basename(root)} has ${videos.length} videos (${videos.map((v) => `media-${v.media}`).join(", ")}). Extract only the chosen pieces' videos: --media N (or N,M, or all).`)
  for (const v of chosen) jobs.push({ ...v, out: path.join(root, "frames", `media-${v.media}`), layout: "standard", root })
}

function fail(message) {
  console.error(message)
  process.exit(1)
}

// ---------- Reading the video ----------

function probe(file) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-i", file], { encoding: "utf8" })
  const info = r.stderr
  const d = info.match(/Duration: (\d+):(\d+):([\d.]+)/)
  const v = info.match(/Stream #\d+:\d+.*?: Video: .*?(\d{2,5})x(\d{2,5})/)
  const tags = info.match(/Video: .*?([\d.]+) fps, ([\d.k]+) tbr/)
  // A display matrix (or an old rotate tag) turns the picture on output: ffmpeg writes
  // the frames upright, so a quarter turn swaps width and height.
  const rot = Number(info.match(/displaymatrix: rotation of (-?[\d.]+) degrees/)?.[1] ?? info.match(/\brotate\s*:\s*(-?\d+)/)?.[1] ?? 0)
  const turned = Math.round(Math.abs(rot) / 90) % 2 === 1
  const cw = v ? Number(v[1]) : 0
  const ch = v ? Number(v[2]) : 0
  return {
    seconds: d ? Number(d[1]) * 3600 + Number(d[2]) * 60 + Number(d[3]) : 0,
    width: turned ? ch : cw,
    height: turned ? cw : ch,
    rotation: rot,
    coded: [cw, ch],
    headerFps: tags ? Number(tags[1]) : null,
    tbr: tags ? tags[2] : null,
    audio: /Stream #\d+:\d+.*?: Audio:/.test(info),
    audioLine: info.match(/Stream #\d+:\d+.*?: Audio: ([^\n]*)/)?.[1]?.trim() ?? null,
  }
}

// Every video frame's presentation time, without decoding (packet timestamps).
function frameTimes(file) {
  const out = execFileSync(ffmpeg, ["-v", "error", "-i", file, "-map", "0:v:0", "-c", "copy", "-f", "framecrc", "-"], {
    encoding: "utf8",
    maxBuffer: 1 << 28,
  })
  const tb = out.match(/#tb 0: (\d+)\/(\d+)/)
  const unit = tb ? Number(tb[1]) / Number(tb[2]) : 1 / 1000
  const pts = out
    .split("\n")
    .filter((l) => /^\d+,/.test(l))
    .map((l) => Number(l.split(",")[2]))
    .filter(Number.isFinite)
    .sort((a, b) => a - b)
  return pts.map((p) => p * unit)
}

function detectRate(times) {
  const gaps = []
  for (let i = 1; i < times.length; i++) gaps.push(times[i] - times[i - 1])
  // Gaps bucketed to 0.1 ms; the most common is the recorder's real frame interval.
  const buckets = new Map()
  for (const g of gaps) {
    const k = Math.round(g * 10000) / 10
    const b = buckets.get(k) ?? { count: 0, sum: 0 }
    b.count++
    b.sum += g
    buckets.set(k, b)
  }
  const sorted = [...buckets.entries()].sort((a, b) => b[1].count - a[1].count)
  const mode = sorted[0]?.[1] ?? { count: 0, sum: 0 }
  const modeCount = mode.count
  // The exact interval: the mean of every gap within 1.5 ms of the most common bucket's
  // (whole-millisecond containers alternate 16 and 17 ms at 60 fps; one bucket alone
  // says 58.8 and snaps to 59.94).
  const centre = modeCount > 0 ? mode.sum / modeCount : 0
  const close = gaps.filter((g) => Math.abs(g - centre) <= 0.0015)
  const raw = close.length ? close.length / close.reduce((a, b) => a + b, 0) : 0
  const near = STANDARD_RATES.map((r) => [r, Math.abs(r - raw) / r]).sort((a, b) => a[1] - b[1])[0]
  const rate = near && near[1] < 0.03 ? near[0] : Math.round(raw)
  const span = times.length > 1 ? times.at(-1) - times[0] : 0
  return {
    rate,
    raw,
    average: span > 0 ? (times.length - 1) / span : 0,
    steady: gaps.length > 0 ? modeCount / gaps.length : 1,
    gaps: sorted.slice(0, 6).map(([ms, b]) => `${ms} ms ×${b.count}`),
  }
}

// Does the picture itself change every frame? Decodes every real frame (no resampling)
// at 96 px wide in grey, and in stretches where something is moving counts frames that
// are copies of the one before. 2 means the content updates every 2nd recorded frame.
function contentSteps(file) {
  const W = 96
  // The upright size (a rotated video is turned before scaling) and an explicit height,
  // so the raw buffer is read at exactly the size ffmpeg wrote.
  const { width, height } = probe(file)
  const H = Math.max(2, 2 * Math.round((W * height) / Math.max(1, width) / 2))
  const raw = execFileSync(ffmpeg, ["-v", "error", "-i", file, "-map", "0:v:0", "-fps_mode", "passthrough", "-vf", `scale=${W}:${H}:flags=area,format=gray`, "-f", "rawvideo", "-"], { maxBuffer: 1 << 30 })
  const size = W * H
  const n = Math.floor(raw.length / size)
  const changed = [0]
  for (let f = 1; f < n; f++) {
    let c = 0
    for (let i = 0; i < size; i++) if (Math.abs(raw[f * size + i] - raw[(f - 1) * size + i]) > 3) c++
    changed.push(c)
  }
  let moving = 0
  let copies = 0
  for (let f = 3; f < n - 3; f++) {
    // In motion: something changed just before this frame and just after it.
    if (Math.max(changed[f - 2], changed[f - 1]) < 8 || Math.max(changed[f + 1], changed[f + 2]) < 8) continue
    moving++
    if (changed[f] === 0) copies++
  }
  const ratio = moving > copies ? moving / (moving - copies) : 1
  return { movingFrames: moving, copies, ratio: Math.round(ratio * 100) / 100 }
}

function loudness(file) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-i", file, "-map", "0:a:0", "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" })
  const mean = r.stderr.match(/mean_volume: (-?[\d.]+) dB/)
  const max = r.stderr.match(/max_volume: (-?[\d.]+) dB/)
  return { meanDb: mean ? Number(mean[1]) : null, maxDb: max ? Number(max[1]) : null }
}

// ffmpeg's fps filter (round=near): each video frame lands in the output slot nearest its
// time; a slot with several keeps the last, a slot with none repeats the one before.
function resampleSlots(times, rate, count) {
  const t0 = times[0] ?? 0
  const arrivals = Array.from({ length: count }, () => [])
  for (const [i, t] of times.entries()) {
    const k = Math.round((t - t0) * rate)
    if (k >= 0 && k < count) arrivals[k].push(i)
  }
  const source = []
  let current = 0
  for (let k = 0; k < count; k++) {
    if (arrivals[k].length) current = arrivals[k].at(-1)
    source.push(current)
  }
  return { source, arrivals }
}

const sortedGap = (d) => (d.raw ? (1000 / d.raw).toFixed(2) : "?")
// A PNG's own size, from its header.
const pngSize = (file) => {
  const b = readFileSync(file).subarray(16, 24)
  return [b.readUInt32BE(0), b.readUInt32BE(4)]
}
const fileHash = (file) => createHash("md5").update(readFileSync(file)).digest("hex")

// JSON with arrays of plain values on one line.
const compactJson = (value) =>
  JSON.stringify(value, null, 2).replace(/\[\n\s+([^[\]{}]*?)\n\s+\]/g, (_, inner) => `[${inner.replace(/,\n\s+/g, ", ")}]`)

// ---------- Extracting ----------

for (const job of jobs) {
  const t0 = Date.now()
  const info = probe(job.video)
  const times = frameTimes(job.video)
  const detected = detectRate(times)
  const forced = opt("--fps")
  const rate = forced ? Number(forced) : detected.rate
  if (!rate) fail(`Couldn't work out a frame rate for ${job.video}; give one with --fps.`)
  const steps = contentSteps(job.video)

  const total = Math.max(1, Math.round(info.seconds * rate))
  const from = args.includes("--from") ? Number(opt("--from")) : null
  const to = args.includes("--to") ? Number(opt("--to")) : null
  const crop = opt("--crop")
  if (crop && job.layout === "standard") fail("--crop isn't for reference/<folder>/frames/: those stay full size. Crop in npm run frames:sheets, or give an <out dir>.")

  // A range must never silently replace a whole clip's frames.
  const before = existsSync(job.out) ? readRecord(job.out) : null
  const beforeFrames = existsSync(job.out) ? listFrames(job.out) : []
  const ranged = from != null || to != null
  const beforeWhole = Boolean(before && beforeFrames.length && before.numbering === "clip" && before.range == null && before.first === 1)
  const relOut = path.relative(process.cwd(), job.out)
  if (job.layout === "standard" && ranged && beforeWhole && !args.includes("--replace"))
    fail(
      `${relOut} holds the whole clip (${beforeFrames.length} frames at ${before.rate} fps). A --from/--to run would replace all of it with the range, so nothing was changed.\n` +
        `  The whole clip already has every frame of that range, with the same numbers. For the range on its own, use the window form (its own folder):\n` +
        `    npm run frames:ref -- ${path.relative(process.cwd(), job.video)} <out dir> --from ${from ?? 0}${to != null ? ` --to ${to}` : ""}\n` +
        `  or add --replace to swap the whole clip for the range on purpose.`
    )
  if (job.layout === "standard" && beforeFrames.length) {
    const held = beforeWhole ? "the whole clip" : before?.range ? `the range ${before.range.from ?? 0}–${before.range.to ?? "end"} s` : "frames"
    const sheets = job.root && existsSync(path.join(job.root, "sheets", `media-${job.media}`))
    console.log(`Replacing ${relOut}: it held ${held} (${beforeFrames.length} frames${before ? ` at ${before.rate} fps` : ""}).${sheets ? " Its sheets/ were made from those frames; frames:sheets checks them against the new frames and says what changed." : ""}`)
  }

  mkdirSync(job.out, { recursive: true })
  let first, last, pattern, pad
  if (job.layout === "window") {
    // As before: seek, resample, number from 1.
    const end = to ?? from + 1
    pad = 3
    pattern = "f%03d.png"
    const filters = [`fps=${rate}`, browserRgb(job.video), crop && `crop=${crop}`].filter(Boolean).join(",")
    execFileSync(ffmpeg, ["-v", "error", "-y", "-ss", String(from), "-t", String(end - from), "-i", job.video, "-map", "0:v:0", "-vf", filters, path.join(job.out, pattern)])
  } else {
    pad = Math.max(4, String(total + 2).length)
    pattern = `f%0${pad}d.png`
    if (job.layout === "standard") for (const { file } of listFrames(job.out)) rmSync(file)
    else if (listFrames(job.out).length) console.warn(`Note: ${job.out} already had frames; same-numbered ones are overwritten, others are left.`)
    first = from != null ? Math.ceil(from * rate - 1e-6) + 1 : 1
    const lastWanted = to != null ? Math.ceil(to * rate - 1e-6) : null
    const filters = [`fps=${rate}`, (from != null || to != null) && `trim=start_frame=${first - 1}${lastWanted ? `:end_frame=${lastWanted}` : ""},setpts=PTS-STARTPTS`, browserRgb(job.video), crop && `crop=${crop}`]
      .filter(Boolean)
      .join(",")
    execFileSync(ffmpeg, ["-v", "error", "-y", "-i", job.video, "-map", "0:v:0", "-vf", filters, "-start_number", String(first), path.join(job.out, pattern)])
  }

  const written = listFrames(job.out)
  first = written[0]?.n ?? 0
  last = written.at(-1)?.n ?? 0
  // The frames' real size: upright for a rotated video, the crop's for a cropped window.
  const [frameW, frameH] = written.length ? pngSize(written[0].file) : [info.width, info.height]
  // Frames whose picture is identical to the one before (a repeat, or a truly still picture).
  const identical = []
  let previous = null
  for (const { n, file } of written) {
    const h = fileHash(file)
    if (h === previous) identical.push(n)
    previous = h
  }
  // Repeats: frames where no new video frame arrived in time (the recorder dropped one), so
  // resampling showed the previous one again; and the video frames resampling skipped.
  // Worked out from the timestamps the way ffmpeg's fps filter places frames.
  let repeats = identical
  let dropped = null
  if (job.layout !== "window") {
    const slots = resampleSlots(times, rate, total + 4)
    repeats = written.filter(({ n }) => n > 1 && slots.source[n - 1] === slots.source[n - 2]).map(({ n }) => n)
    const used = new Set(written.map(({ n }) => slots.source[n - 1]))
    const inRange = new Set(written.flatMap(({ n }) => slots.arrivals[n - 1]))
    dropped = [...inRange].filter((i) => !used.has(i)).length
  }
  const bytes = written.reduce((sum, { file }) => sum + statSync(file).size, 0)
  const sound = info.audio ? loudness(job.video) : null
  const audible = sound && sound.maxDb != null && sound.maxDb > -50

  const record = {
    tool: "npm run frames:ref",
    made: new Date().toISOString(),
    source: path.relative(process.cwd(), job.video).replaceAll("\\", "/"),
    media: job.media ?? null,
    width: frameW,
    height: frameH,
    rotation: info.rotation ? `the video carries a ${info.rotation}° display rotation; frames are written upright (coded ${info.coded.join("×")})` : null,
    crop: crop ?? null,
    colour: describeColour(job.video),
    range: job.layout !== "window" && ranged ? { from, to } : null,
    seconds: info.seconds,
    rate,
    rateHow: forced
      ? `forced with --fps ${forced} (detected ${detected.rate})`
      : `the most common gap between the video's frame timestamps is ${sortedGap(detected)} ms (${detected.raw.toFixed(2)} fps; ${Math.round(detected.steady * 100)}% of gaps), snapped to ${detected.rate}. Average over the clip: ${detected.average.toFixed(2)} fps; the file's header says ${info.headerFps} fps, ${info.tbr} tbr`,
    timingGaps: detected.gaps,
    sourceFrames: times.length,
    numbering: job.layout === "window" ? "window" : "clip",
    frameTime: job.layout === "window" ? `frame n is ${from} + (n − 1) / ${rate} s into the clip` : `frame n is (n − 1) / ${rate} s into the clip`,
    windowStart: job.layout === "window" ? from : null,
    pattern,
    first,
    last,
    frames: written.length,
    realFramesKept: written.length - repeats.length,
    realFramesSkipped: dropped,
    repeats: repeats.length,
    repeatFrames: repeats,
    repeatsAre: job.layout === "window" ? "frames identical to the one before" : "frames that show the previous video frame again because the recorder dropped one (from the timestamps)",
    identicalToPrevious: identical.length,
    identicalFrames: identical,
    contentSteps: {
      ...steps,
      note:
        steps.ratio >= 1.6
          ? `while things move, the picture only changes every ~${Math.round(steps.ratio)} recorded frames: the content animates at about ${(detected.rate / Math.round(steps.ratio)).toFixed(0)} fps inside a ${detected.rate} fps recording. The frames keep the recording's rate; time motion in steps of ${Math.round(steps.ratio)} frames`
          : "the picture changes on every recorded frame while things move (only exact copies count, so compression noise on repeated pictures can hide a slower content rate)",
    },
    audio: info.audio
      ? { track: true, stream: info.audioLine, ...sound, sound: audible ? "audible" : "silent (track present, nothing above −50 dB)" }
      : { track: false },
    megabytes: Math.round(bytes / 1e5) / 10,
  }
  writeFileSync(path.join(job.out, "frames.json"), compactJson(record) + "\n")

  const rel = path.relative(process.cwd(), job.out)
  const inRepo = !path.relative(process.cwd(), job.out).startsWith("..")
  const ignored = !inRepo || spawnSync("git", ["check-ignore", "-q", path.join(job.out, "frames.json")]).status === 0
  console.log(
    `frames:ref → ${rel}: ${written.length} frames (f${String(first).padStart(pad, "0")}–f${String(last).padStart(pad, "0")}) at ${rate} fps, ${frameW}×${frameH}${info.rotation ? ` (upright: the video is turned ${info.rotation}°)` : ""}, ${record.megabytes} MB, ${((Date.now() - t0) / 1000).toFixed(1)} s\n` +
      `  rate: ${forced ? `forced ${forced}` : `${detected.rate} from frame timings`} (average ${detected.average.toFixed(2)}); ${times.length} real frames in the video, ${record.realFramesKept} kept${dropped != null ? `, ${dropped} skipped` : ""}, ${repeats.length} repeats where the recorder dropped a frame; ${identical.length} frames identical to the one before\n` +
      `  colour: ${record.colour}\n` +
      `  content: ${record.contentSteps.note}\n` +
      `  sound: ${info.audio ? `${record.audio.sound}, mean ${sound.meanDb} dB, peak ${sound.maxDb} dB` : "no audio track"}` +
      (ignored ? "" : `\n  Warning: ${rel} isn't ignored by git. Reference frames must stay out of git (other people's media).`)
  )
}
