// Builds a motion reference from an X post (or a local video/GIF/image).
//
//   npm run reference -- <post-url | tweet-id | path/to/file> [--name <folder>] [--threshold 4] [--novelty 150]
//   npm run reference -- --complete --name <folder> [--media N|N,M|all]
//
// For each image, GIF or video it writes reference/<name>/:
//   source/            the original media, untouched
//   overview.png       the whole clip at 4fps (the map)
//   MOTION.md          the rough timeline: each state and how long the movement to the next lasts
//   post.json          where it came from (post URL, author, text)
// For several media, each video's overview.png sits in media-N/.
//
// Since 2026-12-03 every grab is light: it no longer makes states/ (a frame per detected
// state) or transitions/ (low-rate sheets between them). A piece's thread gets every frame
// with npm run frames:ref and looks at them through npm run frames:sheets instead.
// --light is still accepted (it changes nothing). --complete now gets a folder's media
// ready for a piece: it runs the frame tool (npm run frames:ref) on its videos, writing
// frames/media-N/ (pass --media N for only the chosen pieces' videos). Older folders keep
// their states/ and transitions/; nothing reads them.
//
// Media lookup follows ../video-grabber: the public FxTwitter API, falling back to
// vxtwitter, and downloads only from X's CDN (*.twimg.com). Only public posts work.

import { execFileSync, spawnSync } from "node:child_process"
import { copyFile, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import ffmpeg from "ffmpeg-static"

import { browserRgb } from "./video-colour.mjs"

const USER_AGENT = "Mozilla/5.0 (compatible; ReferenceGrabber/1.0; +https://localhost)"
const MAX_BYTES = 300 * 1024 * 1024
const ANALYSIS_SIZE = 192 // frames are shrunk to 192x192 greyscale to measure change
const PIXEL_NOISE = 6 // a pixel counts as changed if it moves more than this (of 255), above compression noise

const args = process.argv.slice(2)
const option = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined)
const VALUE_FLAGS = new Set(["--name", "--threshold", "--novelty", "--media"])
const input = args.find((arg, i) => !arg.startsWith("--") && !VALUE_FLAGS.has(args[i - 1]))
// A frame is moving when more than this many analysis pixels change. Small UI motion
// only touches a few hundred pixels, so an average over the whole frame would hide it.
const threshold = Number(option("--threshold") ?? 4)
// A calm moment becomes a new state when this many analysis pixels differ from the last state.
const novelty = Number(option("--novelty") ?? 150)
// Every grab is light now (see the header): --light is accepted and changes nothing.
// --complete runs the frame tool on a grabbed folder's videos.
const complete = args.includes("--complete")

if (!input && !(complete && option("--name"))) {
  console.error("Usage: npm run reference -- <post-url | tweet-id | file> [--name <folder>] [--threshold 4] [--novelty 150]\n       npm run reference -- --complete --name <folder> [--media N|all]")
  process.exit(1)
}

// ---------- Resolving an X post (mirrors video-grabber/lib/twitter.ts) ----------

function parseTweetId(value) {
  const trimmed = value.trim()
  if (/^\d{5,25}$/.test(trimmed)) return trimmed
  return trimmed.match(/status(?:es)?\/(\d+)/i)?.[1] ?? null
}

async function getJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT, Accept: "application/json" } })
  if (res.status === 401 || res.status === 403) return { error: "private" }
  if (res.status === 404) return { error: "not found" }
  if (!res.ok) return { error: `unavailable (${res.status})` }
  try {
    return { data: await res.json() }
  } catch {
    return { error: "unavailable (bad response)" }
  }
}

async function tryFxTwitter(id) {
  const { data, error } = await getJson(`https://api.fxtwitter.com/status/${id}`)
  if (error) return { error }
  if (data.code === 401) return { error: "private" }
  const tweet = data.tweet
  if (!tweet) return { error: "not found" }
  const media = [
    ...(tweet.media?.photos ?? []).map((m) => ({ type: "photo", url: m.url })),
    ...(tweet.media?.videos ?? []).map((m) => ({
      type: m.type === "gif" || /\/tweet_video\//.test(m.url) ? "gif" : "video",
      url: m.url,
    })),
  ].filter((m) => m.url)
  return {
    post: {
      url: tweet.url ?? `https://x.com/i/status/${id}`,
      author: tweet.author?.screen_name ?? "",
      text: tweet.text ?? "",
      source: "fxtwitter",
      media,
    },
  }
}

async function tryVxTwitter(id) {
  const { data, error } = await getJson(`https://api.vxtwitter.com/Twitter/status/${id}`)
  if (error) return { error }
  const media = (data.media_extended ?? [])
    .filter((m) => m.url)
    .map((m) => ({
      type: m.type === "image" ? "photo" : m.type === "gif" || /\/tweet_video\//.test(m.url) ? "gif" : "video",
      url: m.url,
    }))
  return {
    post: {
      url: data.tweetURL ?? `https://x.com/i/status/${id}`,
      author: data.user_screen_name ?? "",
      text: data.text ?? "",
      source: "vxtwitter",
      media,
    },
  }
}

function isAllowedMediaUrl(raw) {
  try {
    const url = new URL(raw)
    return url.protocol === "https:" && url.hostname.endsWith(".twimg.com")
  } catch {
    return false
  }
}

function extensionFor(item) {
  const url = new URL(item.url)
  const format = url.searchParams.get("format")
  if (format) return format.replace(/[^a-z0-9]/gi, "").toLowerCase()
  return url.pathname.match(/\.([a-z0-9]+)$/i)?.[1].toLowerCase() ?? (item.type === "photo" ? "jpg" : "mp4")
}

async function download(item, file) {
  if (!isAllowedMediaUrl(item.url)) throw new Error(`Refusing to download from ${item.url}: not X's media CDN.`)
  const res = await fetch(item.url, { headers: { "User-Agent": USER_AGENT, Referer: "https://twitter.com/" } })
  if (!res.ok) throw new Error(`Download failed (${res.status}) for ${item.url}`)
  const length = Number(res.headers.get("content-length") ?? 0)
  if (length > MAX_BYTES) throw new Error(`Refusing ${item.url}: ${Math.round(length / 1e6)}MB is over the limit.`)
  const bytes = Buffer.from(await res.arrayBuffer())
  if (bytes.length > MAX_BYTES) throw new Error(`Refusing ${item.url}: over the size limit.`)
  await writeFile(file, bytes)
}

// ---------- Analysing a clip ----------

const ff = (ffArgs, options = {}) =>
  execFileSync(ffmpeg, ["-y", "-hide_banner", "-loglevel", "error", ...ffArgs], { maxBuffer: 1024 ** 3, ...options })

function probe(file) {
  let info = ""
  try {
    execFileSync(ffmpeg, ["-hide_banner", "-i", file], { stdio: ["ignore", "ignore", "pipe"] })
  } catch (error) {
    info = String(error.stderr) // ffmpeg -i with no output exits non-zero; the info is on stderr
  }
  const duration = info.match(/Duration: (\d+):(\d+):([\d.]+)/)
  const video = info.match(/Video:.*?(\d{2,5})x(\d{2,5})/)
  const fps = info.match(/([\d.]+) fps/)
  // A rotated video (a display matrix, as phones write) is shown, and decoded, upright.
  const rotation = Number(info.match(/displaymatrix: rotation of (-?[\d.]+) degrees/)?.[1] ?? info.match(/\brotate\s*:\s*(-?\d+)/)?.[1] ?? 0)
  const turned = Math.round(Math.abs(rotation) / 90) % 2 === 1
  return {
    seconds: duration ? Number(duration[1]) * 3600 + Number(duration[2]) * 60 + Number(duration[3]) : 0,
    width: video ? Number(video[turned ? 2 : 1]) : 0,
    height: video ? Number(video[turned ? 1 : 2]) : 0,
    fps: fps ? Number(fps[1]) : 30,
  }
}

const seconds = (s) => `${s.toFixed(2)}s`
const ms = (s) => `${Math.round(s * 1000)}ms`

// Finds the distinct states in a clip and the movements between them, from how much
// each frame differs from the one before.
function segment(file, fps) {
  const raw = ff([
    "-i", file,
    "-vf", `fps=${fps},scale=${ANALYSIS_SIZE}:${ANALYSIS_SIZE},format=gray`,
    "-f", "rawvideo", "-",
  ])
  const size = ANALYSIS_SIZE * ANALYSIS_SIZE
  const frames = Math.floor(raw.length / size)
  const diffs = [0]
  for (let f = 1; f < frames; f++) {
    let changed = 0
    for (let i = 0; i < size; i++) if (Math.abs(raw[f * size + i] - raw[(f - 1) * size + i]) > PIXEL_NOISE) changed++
    diffs.push(changed)
  }

  // Lightly smoothed so one noisy frame doesn't count as a pause.
  const smooth = diffs.map((_, f) => {
    const near = diffs.slice(Math.max(0, f - 1), f + 2)
    return near.reduce((sum, v) => sum + v, 0) / near.length
  })
  const changedBetween = (x, y) => {
    let changed = 0
    for (let i = 0; i < size; i++) if (Math.abs(raw[x * size + i] - raw[y * size + i]) > PIXEL_NOISE) changed++
    return changed
  }

  // UI recordings rarely hold perfectly still: carets blink, spinners spin, the pointer
  // drifts, and quick typing overlaps one animation with the next. So a candidate state
  // is the calmest frame in its neighbourhood...
  const radius = Math.max(1, Math.round(0.1 * fps))
  const candidates = []
  for (let f = 1; f < frames - 1; f++) {
    const near = smooth.slice(Math.max(0, f - radius), f + radius + 1)
    if (smooth[f] === Math.min(...near) && f - (candidates.at(-1) ?? -radius - 1) > radius) candidates.push(f)
  }
  candidates.push(frames - 1)

  // ...and it becomes a state only if it looks clearly different from the last state.
  // Small flickers (caret, spinner, pointer) change too few pixels to count.
  const states = [0]
  for (const f of candidates) if (changedBetween(f, states.at(-1)) > novelty) states.push(f)

  const transitions = states.slice(1).map((to, i) => {
    const from = states[i]
    const span = smooth.slice(from + 1, to + 1)
    const peak = Math.max(...span)
    // The movement itself: where motion rises well above the flicker level.
    const level = Math.max(threshold, peak * 0.25)
    const moving = span.flatMap((v, k) => (v > level ? [from + 1 + k] : []))
    return { from, to, moveStart: moving[0] ?? from + 1, moveEnd: moving.at(-1) ?? to }
  })

  return {
    peak: Math.max(...diffs),
    states: states.map((f) => ({ frame: f, still: smooth[f] <= threshold })),
    transitions,
  }
}

async function analyseClip(file, outDir, label) {
  const { seconds: length, width, height, fps: sourceFps } = probe(file)
  const fps = Math.min(Math.round(sourceFps) || 30, 60)
  const { states, transitions, peak } = segment(file, fps)
  await mkdir(outDir, { recursive: true })
  const at = (frame) => (frame + 0.5) / fps

  // The rough timeline only (the map). Frames and sheets come later, from frames:ref
  // and frames:sheets, when a piece is made.
  const rows = []
  for (const [i, state] of states.entries()) {
    rows.push(`| State ${i + 1} | ${seconds(at(state.frame))} | ${state.still ? "still" : "between moves"} |`)
    const t = transitions[i]
    if (!t) continue
    const moving = (t.moveEnd - t.moveStart + 1) / fps
    rows.push(`| ↳ Transition ${i + 1} | ${seconds(at(t.from))} → ${seconds(at(t.to))} | moving ~${ms(moving)} |`)
  }

  const tiles = Math.max(1, Math.round(length * 4))
  ff(["-i", file, "-vf", `fps=4,scale=240:-2,${browserRgb(file)},tile=6x${Math.ceil(tiles / 6)}:padding=4:color=white`, "-frames:v", "1", path.join(outDir, "overview.png")])

  return [
    `## ${label}`,
    "",
    `${width}×${height}, ${seconds(length)} at ${sourceFps}fps (analysed at ${fps}fps). ${states.length} states, ${transitions.length} transitions.`,
    "",
    "| Step | Time | Notes |",
    "|---|---|---|",
    ...rows,
    "",
    `"Moving" is how long the movement between two states visibly lasts, ignoring small flickers like a blinking caret, a spinner or the pointer. A new state needs more than ${novelty} of the ${ANALYSIS_SIZE}×${ANALYSIS_SIZE} analysis pixels to differ from the last one (\`--novelty\`); "still" means ${threshold} or fewer change per frame (\`--threshold\`). The busiest frame changed ${peak}. This is a rough map: for every frame use \`npm run frames:ref\`, and look at them with \`npm run frames:sheets\`.`,
  ].join("\n")
}

// ---------- Main ----------

let name = option("--name")

// --complete: the folder already exists. Get its videos ready for a piece: every frame,
// with the frame tool (npm run frames:ref). Nothing is downloaded, MOTION.md is kept.
if (complete) {
  name ??= input && path.basename(input)
  const root = path.resolve("reference", name)
  const saved = await readFile(path.join(root, "post.json"), "utf8").catch(() => null)
  if (!saved) {
    console.error(`reference/${name}/post.json not found. Either the folder name is wrong (it's the folder in reference/, e.g. --complete --name x-author-123), or the grab never finished: run it again first (npm run reference -- <link>), then --complete.`)
    process.exit(1)
  }
  // A post with only images has nothing to extract: say so and finish cleanly.
  const sourceFiles = await readdir(path.join(root, "source")).catch(() => [])
  if (!sourceFiles.some((f) => /^media-\d+\.(mp4|mov|m4v|webm|mkv|gif|avi)$/i.test(f))) {
    console.log(`reference/${name} has only images (${sourceFiles.join(", ") || "no media"}): nothing to do. Images need no frames: they're the material.`)
    process.exit(0)
  }
  const media = option("--media")
  const frameArgs = [fileURLToPath(new URL("./ref-frames.mjs", import.meta.url)), root, ...(media ? ["--media", media] : [])]
  const run = spawnSync(process.execPath, frameArgs, { stdio: "inherit" })
  process.exit(run.status ?? 1)
}

const isFile = await stat(input).then((s) => s.isFile()).catch(() => false)
let post

if (isFile) {
  const ext = path.extname(input).slice(1).toLowerCase()
  post = {
    url: null,
    author: "",
    text: "",
    source: "local file",
    media: [{ type: /^(png|jpe?g|webp)$/.test(ext) ? "photo" : ext === "gif" ? "gif" : "video", file: path.resolve(input) }],
  }
  name ??= path.basename(input, path.extname(input)).replace(/[^a-z0-9-]+/gi, "-").toLowerCase()
} else {
  const id = parseTweetId(input)
  if (!id) {
    console.error(`"${input}" isn't a file, an X post URL or a tweet ID.`)
    process.exit(1)
  }
  const fx = await tryFxTwitter(id)
  const result = fx.post ? fx : await tryVxTwitter(id)
  if (!result.post) {
    console.error(`Couldn't get the media for that post (${fx.error}; ${result.error}). Only public posts work. You can save the video and run this on the file instead.`)
    process.exit(1)
  }
  post = result.post
  if (post.media.length === 0) {
    console.error("That post has no image, GIF or video.")
    process.exit(1)
  }
  name ??= `x-${post.author || "post"}-${id}`.replace(/[^a-z0-9-]+/gi, "-").toLowerCase()
}

const root = path.resolve("reference", name)
const existing = await readdir(root).catch(() => [])
// A folder with MOTION.md is finished: refuse it. One without MOTION.md is a run that
// failed partway: carry on into it (files are overwritten), so a retry just works.
if (existing.includes("MOTION.md")) {
  console.error(`reference/${name} already exists (it's finished). Use it as it is; for every frame of its videos: npm run frames:ref -- ${name} (or --complete --name ${name}). Never delete its source/, post.json or MOTION.md.`)
  process.exit(1)
}
if (existing.length > 0) console.log(`reference/${name} was left unfinished by an earlier run: retrying into it.`)

// Downloads go in their own folder and are only ever read by ffmpeg.
const sourceDir = path.join(root, "source")
await mkdir(sourceDir, { recursive: true })

const sections = []
for (const [index, item] of post.media.entries()) {
  const label = `Media ${index + 1} (${item.type})`
  const file = path.join(sourceDir, `media-${index + 1}.${item.file ? path.extname(item.file).slice(1) : extensionFor(item)}`)
  if (item.file) await copyFile(item.file, file)
  else await download(item, file)
  console.log(`Saved ${path.relative(process.cwd(), file)}`)

  if (item.type === "photo") {
    sections.push(`## ${label}\n\nA still image: source/${path.basename(file)}`)
    continue
  }
  const outDir = post.media.length > 1 ? path.join(root, `media-${index + 1}`) : root
  sections.push(await analyseClip(file, outDir, label))
}

await writeFile(
  path.join(root, "post.json"),
  JSON.stringify({ ...post, media: post.media.map(({ type, url }) => ({ type, url })) }, null, 2) + "\n"
)
await writeMotion(root, name, post, sections)
console.log(`Wrote reference/${name}/MOTION.md (every frame, when a piece is made: npm run frames:ref -- ${name})`)

async function writeMotion(root, name, post, sections) {
await writeFile(
  path.join(root, "MOTION.md"),
  [
    `# Motion reference: ${name}`,
    "",
    post.url ? `From ${post.url}${post.author ? ` by @${post.author}` : ""} (via ${post.source}).` : "From a local file.",
    post.text ? `\n> ${post.text.replace(/\n+/g, " ")}` : "",
    "",
    "Reference material only: someone else's work. Keep it out of published pages.",
    "",
    ...sections,
    "",
  ].join("\n")
)
}
