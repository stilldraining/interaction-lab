// Canvas frames: captures one element (a canvas by default) of a piece at an exact pixel
// size, on a frozen clock, stepped to exact frame times, from a chosen point in the
// piece's loop. For dot and pixel pieces whose frames must line up cell for cell with
// the clip's (npm run frames:ref).
//
//   npm run frames:canvas -- <url or file> <out dir> --frames 360 [--fps 60]
//        [--t0 0] [--loop 6] [--viewport 540x901] [--scale 2] [--selector canvas]
//
// --t0 is the loop time (s) the first frame shows: the piece's loop time is
// (performance.now() / 1000) % loop. Captures show the last rAF before each frame time,
// so one frame (--t0 0.0167 at 60 fps) lines them up with the clip.
// Pick a viewport that puts the element on whole pixels: a canvas centred at a
// half-pixel (a 900 px viewport put the green terrain's at top 112.5) comes out shifted
// by 2 px. The script warns when the element's box isn't on whole CSS pixels.
// Element.prototype.animate is removed, as in piece-frames.mjs, so Motion runs on the
// fake clock.

import { mkdirSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

import { chromium } from "playwright"

const args = process.argv.slice(2)
const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const [target, out] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!target || !out) {
  console.error("Usage: npm run frames:canvas -- <url or file> <out dir> --frames n [--fps 60] [--t0 s] [--loop s] [--viewport WxH] [--scale k] [--selector css]")
  process.exit(1)
}
const total = Number(opt("--frames", 60))
const fps = Number(opt("--fps", 60))
const t0 = Number(opt("--t0", 0))
const loop = Number(opt("--loop", 6))
const [vw, vh] = opt("--viewport", "540x901").split("x").map(Number)
const scale = Number(opt("--scale", 2))
const selector = opt("--selector", "canvas")
const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(path.resolve(target)).href

mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ channel: process.env.RECORD_BROWSER ?? "msedge" })
const page = await browser.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: scale })
await page.clock.install({ time: 0 })
await page.addInitScript(() => {
  delete Element.prototype.animate
})
await page.goto(url, { waitUntil: "networkidle" })
await page.clock.pauseAt(1000)
const el = page.locator(selector).first()
const box = await el.boundingBox()
// Element screenshots round the box to whole CSS px, so a box at a fractional CSS position
// comes out shifted (and a px taller).
const off = (v) => Math.abs(v - Math.round(v)) > 0.01
if (off(box.x) || off(box.y) || off(box.width) || off(box.height)) console.warn(`warning: ${selector} is at ${box.x}, ${box.y} (${box.width} × ${box.height}) css px, not on whole CSS pixels: its frames will be shifted. Pick another --viewport`)
console.log(`${selector}: ${Math.round(box.width * scale)} × ${Math.round(box.height * scale)} px`)

// Advance to the requested loop time, then step to exact frame times.
const pnow = await page.evaluate(() => performance.now())
const advance = ((((t0 - (pnow / 1000) % loop) % loop) + loop) % loop) + 1 / 2000
await page.clock.runFor(Math.round(advance * 1000))
const start = await page.evaluate(() => performance.now())
for (let i = 1; i <= total; i++) {
  const now = await page.evaluate(() => performance.now())
  const target = start + ((i - 1) * 1000) / fps
  if (target - now >= 1) await page.clock.runFor(Math.round(target - now))
  await el.screenshot({ path: path.join(out, `f${String(i).padStart(3, "0")}.png`) })
}
const end = await page.evaluate((l) => (performance.now() / 1000) % l, loop)
await browser.close()
console.log(`frames:canvas → ${out} (${total} frames at ${fps} fps; loop time at the last frame ≈ ${end.toFixed(3)} s)`)
