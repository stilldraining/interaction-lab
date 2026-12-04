// Turns a video (or an oversized GIF) into an animated GIF under a size cap, for
// showing a reference's motion on its Notion row. Browsing only: piece threads
// always measure from the original clip, never from this GIF.
//
//   npm run media:gif -- <video-or-gif> <out.gif> [--max-mb 10] [--secs 20] [--width 480] [--fps 12]
//
// Copied (2026-12-03) from the user's Video Grabber project (lib/gif.ts and
// lib/gif-fit.ts): a two-pass ffmpeg palette encode, then gifsicle lossy
// scaling passes, then a lower-fps ffmpeg re-encode, until it fits.
// Copied rather than linked, so a change in one project can't break the other.

import { spawn } from "node:child_process"
import { copyFile, mkdtemp, readFile, rm, stat } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"

import ffmpegPath from "ffmpeg-static"

import { browserRgb, videoColour } from "./video-colour.mjs"

const args = process.argv.slice(2)
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 ? Number(args[i + 1]) : fallback
}
const positional = args.filter((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1].startsWith("--")))
const [input, output] = positional
if (!input || !output) {
  console.error("Usage: npm run media:gif -- <video-or-gif> <out.gif> [--max-mb 10] [--secs 20] [--width 480] [--fps 12]")
  process.exit(1)
}
const MAX_BYTES = flag("max-mb", 10) * 1024 * 1024
const SECS = flag("secs", 20)
const WIDTH = flag("width", 480)
const FPS = flag("fps", 12)
const MIN_WIDTH = 160

function run(bin, argv, timeoutMs = 10 * 60_000) {
  return new Promise((resolve, reject) => {
    const proc = spawn(bin, argv, { stdio: ["ignore", "ignore", "pipe"] })
    let stderr = ""
    const timer = setTimeout(() => proc.kill("SIGKILL"), timeoutMs)
    proc.stderr.on("data", (c) => (stderr += c.toString()))
    proc.on("error", (e) => (clearTimeout(timer), reject(e)))
    proc.on("close", (code) => {
      clearTimeout(timer)
      code === 0 ? resolve() : reject(new Error(`${path.basename(bin)} exited ${code}: ${stderr.slice(-400)}`))
    })
  })
}

async function encode(dir, src, vf, tag) {
  const palette = path.join(dir, `${tag}-palette.png`)
  const out = path.join(dir, `${tag}.gif`)
  const trim = ["-t", String(SECS)]
  // A video's colours as a browser shows them (a GIF is already RGB and keeps its transparency).
  if (videoColour(src).yuv) vf = `${vf},${browserRgb(src)}`
  await run(ffmpegPath, ["-nostdin", "-y", ...trim, "-i", src, "-vf", `${vf},palettegen=stats_mode=diff`, palette])
  await run(ffmpegPath, ["-nostdin", "-y", ...trim, "-i", src, "-i", palette, "-lavfi", `${vf}[x];[x][1:v]paletteuse=dither=bayer`, out])
  return { path: out, size: (await stat(out)).size }
}

const gifWidth = (buf) => buf.readUInt16LE(6)
const even = (n) => Math.max(MIN_WIDTH, n - (n % 2))
const fitWidth = (fromW, fromBytes) =>
  Math.max(MIN_WIDTH, Math.min(fromW, Math.round(fromW * Math.sqrt(MAX_BYTES / fromBytes) * 0.94)))

async function main() {
  const dir = await mkdtemp(path.join(tmpdir(), "lab-gif-"))
  try {
    const head = await readFile(input)
    const isGif = head.subarray(0, 6).toString("ascii").startsWith("GIF8")
    let first = isGif
      ? { path: input, size: head.length }
      : await encode(dir, input, `fps=${FPS},scale=${WIDTH}:-2:flags=lanczos`, "first")
    let method = isGif ? "as-is" : "ffmpeg"

    if (first.size > MAX_BYTES) {
      const gifsicle = (await import("gifsicle")).default
      let width = fitWidth(Math.max(gifWidth(await readFile(first.path)), MIN_WIDTH), first.size)
      let last = first
      let n = 0
      for (const [lossy, colors] of [[55], [100], [140, 128]]) {
        const out = path.join(dir, `try-${n++}.gif`)
        const extra = ["--resize-method", "mix", "--resize-width", String(width), `--lossy=${lossy}`]
        if (colors) extra.push("--colors", String(colors))
        await run(gifsicle, ["--no-warnings", "--no-comments", "-O1", ...extra, "-o", out, first.path])
        last = { path: out, size: (await stat(out)).size }
        method = "gifsicle"
        if (last.size <= MAX_BYTES) break
        width = fitWidth(width, last.size)
      }
      if (last.size > MAX_BYTES) {
        for (const fps of [10, 8]) {
          last = await encode(dir, first.path, `fps=${fps},scale=${even(width)}:-2:flags=lanczos`, `ff-${fps}`)
          method = `ffmpeg-${fps}fps`
          if (last.size <= MAX_BYTES) break
        }
      }
      if (last.size > MAX_BYTES) throw new Error(`Could not fit under ${MAX_BYTES / 1048576} MB`)
      first = last
    }

    await copyFile(first.path, output)
    console.log(`${output}: ${(first.size / 1048576).toFixed(2)} MB (${method}, first ${SECS} s)`)
  } finally {
    await rm(dir, { recursive: true, force: true }).catch(() => {})
  }
}

main().catch((e) => {
  console.error(e.message)
  process.exit(1)
})
