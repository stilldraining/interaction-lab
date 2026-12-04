// Replays the clip's pointer path on the butterfly, frame by frame, on a frozen clock
// that starts with the piece (piece frame n = clip frame n).
import { createRequire } from "node:module"
import { mkdirSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const { chromium } = req("playwright")
const [file, out, from = "1", to = "720"] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
// [frame, x, y] keyframes (null = no pointer), presses as [down, up].
const keys = [[96, 1074, 603], [114, 951, 587], [121, 948, 584], [172, 783, 448], [182, 783, 448], [243, 350, 455], [275, 321, 631],
  [292, 321, 631], [349, 519, 558], [373, 526, 543], [391, 526, 543], [448, 783, 690], [467, 790, 697], [487, 790, 697],
  [538, 856, 513], [545, 856, 513], [603, 1078, 408]]
const presses = [[284, 292], [382, 391], [479, 487]]
const at = (n) => {
  if (n < 96 || n > 603) return null
  for (let i = 1; i < keys.length; i++) if (n <= keys[i][0]) {
    const [f0, x0, y0] = keys[i - 1], [f1, x1, y1] = keys[i]
    let k = (n - f0) / (f1 - f0); k = k * k * (3 - 2 * k)
    return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]
  }
  return null
}
const browser = await chromium.launch({ channel: "msedge" })
const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } })
await page.clock.install({ time: 1e12 })
await page.clock.pauseAt(1e12 + 10)
await page.goto(pathToFileURL(path.resolve(file)).href)
await page.evaluate(() => document.fonts.ready)
let inside = false
for (let n = 1; n <= +to; n++) {
  const p = at(n)
  if (p) { await page.mouse.move(p[0], p[1]); inside = true }
  else if (inside) { await page.evaluate(() => document.querySelector("canvas").dispatchEvent(new PointerEvent("pointerleave"))); inside = false }
  for (const [d, u] of presses) { if (n === d) await page.mouse.down(); if (n === u) await page.mouse.up() }
  await page.clock.runFor(1000 / 60)
  if (n >= +from) await page.screenshot({ path: path.join(out, `f${String(n).padStart(3, "0")}.png`), clip: { x: 0, y: 0, width: 1080, height: 1080 } })
}
await browser.close()
console.log("captured", from, "to", to, "->", out)
