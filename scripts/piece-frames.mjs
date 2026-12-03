// Piece frames: drives a piece in a real browser on a frozen clock and saves one
// PNG per frame, at a reference's frame rate and pixel scale, so they pair with
// npm run frames:ref frame for frame.
//
//   npm run frames:piece -- <url or file> <out dir> --frames <n> [--fps 54]
//        [--viewport 720x552] [--scale 1.6667] [--steps '<json>'] [--ref <clip frames dir>]
//
// --ref reference/<folder>/frames/media-N takes the rate from the clip's frames.json (the
// clip's real rate), so frame n here is the same moment as frame n there. --fps wins
// over it; without either the old default, 54, stays, with a warning.
//
// --scale is the device pixel ratio: a piece laid out at video px × 0.6 uses 1/0.6.
// --steps is a list run before and during capture, e.g.
//   '[{"move":"button:has-text(\"Done\")"},{"down":true},{"capture":2},{"up":true}]'
// Step kinds: move (a selector, pointer to its centre), at ([x, y] in CSS px),
// down, up, click (a selector), wait (ms, not captured), capture (n frames).
// Frames not used by "capture" steps are captured at the end, up to --frames.
//
// Motion hands opacity and filter to the browser's own animation clock, which a
// frozen clock doesn't advance, so Element.prototype.animate is removed: Motion
// then runs everything on its own frame loop, on the fake clock.

import { mkdirSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

import { readRecord } from "./frame-files.mjs"

import { chromium } from "playwright"

const args = process.argv.slice(2)
const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const [target, out] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!target || !out) {
  console.error("Usage: npm run frames:piece -- <url or file> <out dir> --frames <n> [--fps 54] [--viewport WxH] [--scale n] [--steps json] [--ref clip frames dir]")
  process.exit(1)
}
const total = Number(opt("--frames", 30))
const refRate = opt("--ref") ? readRecord(opt("--ref"))?.rate : undefined
if (opt("--ref") && !refRate) console.warn(`No frames.json in ${opt("--ref")}: using --fps or 54.`)
if (!opt("--ref") && !opt("--fps"))
  console.warn("Note: no --ref or --fps, so frames are stepped at 54 fps (the old default). Clips from npm run frames:ref are at their real rate (often 60 or 30): pass --ref reference/<folder>/frames/media-N so frame n here is the same moment as frame n there.")
const fps = Number(opt("--fps", refRate ?? 54))
const [vw, vh] = opt("--viewport", "1200x920").split("x").map(Number)
const scale = Number(opt("--scale", 1))
const steps = JSON.parse(opt("--steps", "[]"))
const frameMs = 1000 / fps
const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(path.resolve(target)).href

mkdirSync(out, { recursive: true })
// RECORD_ANGLE=vulkan renders on the GPU through Vulkan. Headless Edge otherwise uses
// Direct3D 11, where a heavy shader can take minutes to compile, so it never records.
const angle = process.env.RECORD_ANGLE
const browser = await chromium.launch({
  channel: process.env.RECORD_BROWSER ?? "msedge",
  args: angle ? [`--use-angle=${angle}`, "--enable-gpu", "--ignore-gpu-blocklist"] : [],
})
const page = await browser.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: scale })
await page.clock.install()
// PIECE_FROM_MOUNT=1 pauses the clock before the page loads, so frame n sits at a fixed
// time from mount and a clip's opening frames can be compared. Default: settle 800 ms first.
const fromMount = process.env.PIECE_FROM_MOUNT === "1"
if (fromMount) await page.clock.pauseAt(Date.now() + 1000)
await page.addInitScript(() => {
  delete Element.prototype.animate
})
await page.goto(url, { waitUntil: "networkidle" })
await page.addStyleTag({ content: "nextjs-portal { display: none }" })
await page.evaluate(() => document.fonts.ready)
if (!fromMount) {
  const now = await page.evaluate(() => Date.now())
  await page.clock.pauseAt(now + 50)
  await page.clock.runFor(800)
}

// Step the clock in whole milliseconds against a running total. runFor(16.667) is
// rounded up to 17 ms by Playwright, which ran every 60 fps capture ~2% fast
// (found by the deployment deck thread, 2026-12-03).
let clockTarget = 0
let clockMs = 0
const advance = async (ms) => {
  clockTarget += ms
  const next = Math.round(clockTarget)
  if (next > clockMs) await page.clock.runFor(next - clockMs)
  clockMs = next
}

let n = 0
const shot = async () => {
  await advance(frameMs)
  await page.screenshot({ path: path.join(out, `f${String(++n).padStart(3, "0")}.png`) })
}
const centre = async (selector) => {
  const box = await page.locator(selector).first().boundingBox()
  return [box.x + box.width / 2, box.y + box.height / 2]
}
for (const step of steps) {
  if (step.move) await page.mouse.move(...(await centre(step.move)), { steps: 4 })
  if (step.at) await page.mouse.move(step.at[0], step.at[1], { steps: 4 })
  if (step.down) await page.mouse.down()
  if (step.up) await page.mouse.up()
  if (step.click) await page.locator(step.click).first().click()
  if (step.wait) await advance(step.wait)
  for (let i = 0; i < (step.capture ?? 0); i++) await shot()
}
while (n < total) await shot()
await browser.close()
console.log(`frames:piece → ${out} (${n} frames at ${fps} fps)`)
