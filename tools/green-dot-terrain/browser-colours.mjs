// The clip's colours as a browser shows them. X clips carry no colour tag: browsers decode
// them as BT.709, while ffmpeg's frame extraction defaults to BT.601, so colours sampled from
// extracted frames are off (lighter and more vivid on this clip). This plays the clip in
// headless Edge, seeks to each time given, reads the video's pixels through a canvas, and
// prints the median centre colour per map code (clip-map.ts: . ground, upper case large
// dots, lower case small), plus, on ring frames, the ring's white (F large, f small) and
// yellow (Fy, fy).
//
//   node tools/green-dot-terrain/browser-colours.mjs [seconds ...]   (from the main folder)
//
// Round 3's palette came from 0.1–0.5 s and 5.0–5.9 s (quiet), and 1.05–4.3 s (rings).
import fs from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"

import { chromium } from "playwright"

const here = path.dirname(fileURLToPath(import.meta.url))
const piece = path.resolve(here, "../../components/green-dot-terrain")
// The reference media lives in the main folder only (found through git, so this runs from a worktree too).
const main = path.resolve(here, execFileSync("git", ["rev-parse", "--git-common-dir"], { cwd: here, encoding: "utf8" }).trim(), "..")
const video = fs.readFileSync(`${main}/reference/x-dakshpixelup-2122713964056637514/source/media-1.mp4`)
const rows = fs.readFileSync(path.join(piece, "clip-map.ts"), "utf8").split(/\r?\n/).filter((l) => /^  "/.test(l)).map((l) => l.trim().slice(1, 81))
const times = process.argv.slice(2).map(Number)
if (!times.length) times.push(0.3, 0.45, 5.0, 5.5)

const browser = await chromium.launch({ channel: process.env.RECORD_BROWSER ?? "msedge" })
const page = await browser.newPage()
await page.route("http://clip.test/**", (route) => {
  const u = route.request().url()
  if (u.endsWith(".mp4")) {
    const m = /bytes=(\d+)-(\d*)/.exec(route.request().headers().range || "")
    const st = m ? Number(m[1]) : 0, en = m && m[2] ? Number(m[2]) : video.length - 1
    return route.fulfill({ status: m ? 206 : 200, body: video.subarray(st, en + 1), headers: { "content-type": "video/mp4", "accept-ranges": "bytes", "content-range": `bytes ${st}-${en}/${video.length}`, "content-length": String(en - st + 1) } })
  }
  return route.fulfill({ status: 200, contentType: "text/html", body: `<video id=v src="/clip.mp4" muted playsinline preload=auto></video>` })
})
await page.goto("http://clip.test/")
await page.waitForFunction(() => document.getElementById("v").readyState >= 2, null, { timeout: 20000 })
const hex = (v) => "#" + v.map((x) => Math.round(x).toString(16).padStart(2, "0")).join("")
for (const t of times) {
  const px = await page.evaluate(async (t) => {
    const v = document.getElementById("v")
    await new Promise((res) => { v.onseeked = res; v.currentTime = t })
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    const c = document.createElement("canvas")
    c.width = v.videoWidth; c.height = v.videoHeight
    const g = c.getContext("2d", { colorSpace: "srgb" })
    g.drawImage(v, 0, 0)
    return Array.from(g.getImageData(0, 0, c.width, c.height).data)
  }, t)
  const W = 1080
  const acc = {}
  const fl = {}
  for (let r = 0; r < 100; r++) for (let c = 0; c < 80; c++) {
    const k = rows[r][c]; const x = Math.round(6.25 + c * 13.5), y = Math.round(6.25 + r * 13.5)
    const rad = k === "." || k === k.toUpperCase() ? 1 : 0
    const s = [0, 0, 0]; let n = 0
    for (let dy = -rad; dy <= rad; dy++) for (let dx = -rad; dx <= rad; dx++) { const i = ((y + dy) * W + x + dx) * 4; s[0] += px[i]; s[1] += px[i + 1]; s[2] += px[i + 2]; n++ }
    ;(acc[k] ??= []).push(s.map((v) => v / n))
    const m = s.map((v) => v / n); const big = k === "." ? null : k === k.toUpperCase() ? "F" : "f"
    if (big && !"Ww".includes(k) && m[0] > 175 && m[1] > 190 && m[2] > 160) (fl[big] ??= []).push(m)
    if (big && !"Yy".includes(k) && m[0] > 170 && m[1] > 140 && m[2] < 150) (fl[big + "y"] ??= []).push(m)
  }
  const med = (a, j) => { const s = a.map((v) => v[j]).sort((x, y) => x - y); return s[s.length >> 1] }
  console.log(`t=${t}`, Object.keys(acc).sort().map((k) => `${k} ${hex([0, 1, 2].map((j) => med(acc[k], j)))}`).join("  "), " | flash", Object.keys(fl).sort().map((k) => k + " " + fl[k].length + " " + hex([0, 1, 2].map((j) => med(fl[k], j)))).join("  "))
}
await browser.close()
